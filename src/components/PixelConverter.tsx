'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  PIXVAEL_EVENTS,
  trackEvent,
  type AnalyticsParams,
  type PixvaelEventName,
} from '@/lib/analytics';
import { cropFingerprint, cropRect, DEFAULT_CROP, type CropState } from '@/lib/crop';
import { PALETTES, getPalette } from '@/lib/palettes';
import {
  MINECRAFT_CANONICAL_BLOCKS,
  MINECRAFT_PALETTE,
  MINECRAFT_VERSIONS,
  filterMinecraftBlocks,
  formatMinecraftStacks,
  isMinecraftVersionId,
  type MinecraftBlock,
  type MinecraftMaterial,
  type MinecraftVersionId,
} from '@/lib/minecraft-blocks';
import {
  blockIdsFromMinecraftImage,
  drawMinecraftGrid,
  drawMinecraftProgress,
  drawSectionFocus,
  materialsFromBlockIds,
  minecraftImageFromBlockIds,
  rgbValue,
  type MinecraftCell,
  type MinecraftGrid,
} from '@/lib/minecraft-canvas';
import {
  downloadBlueprintPng,
  downloadCanvasPng,
  downloadLitematic,
  downloadMaterialsCsv,
  downloadMcstructure,
  downloadProjectFile,
  downloadSchematic,
  downloadZoneBlueprintPng,
} from '@/lib/exporters';
import {
  buildMinecraftSchematic,
  type SchematicOrientation,
} from '@/lib/schematic';
import { buildLitematic } from '@/lib/litematic';
import { buildMcstructure } from '@/lib/mcstructure';
import {
  javaMapPaletteColors,
  JAVA_MAP_BLOCKS,
  mapDisplayColor,
  mapImageFromBlockIds,
  mapExportBlockIds,
  mapGeometry,
} from '@/lib/minecraft-map-art';
import {
  parseProject,
  projectRestoreState,
  serializeProject,
  type PixvaelProject,
} from '@/lib/project-file';
import type {
  PixelizeWorkerRequest,
  PixelizeWorkerResponse,
} from '@/lib/pixelize-worker-types';
import { parseGridWidthParam } from '@/lib/url-params';
import {
  rememberImageForMinecraftMode,
  SESSION_IMAGE_ID_KEY,
  SESSION_IMAGE_KEY,
} from '@/lib/session-image';

const MAX_DIM = 1280; // 最大处理边长,防止大图爆内存
const MINECRAFT_PROGRESS_PREFIX = 'pixvael:minecraft-progress';
const MINECRAFT_EDITS_PREFIX = 'pixvael:minecraft-edits';
const MINECRAFT_GRID_MIN = 16;
const MINECRAFT_GRID_MAX = 128;
const MINECRAFT_GRID_STEP = 8;
const CONVERTER_WIDTHS = [24, 32, 48, 64] as const;
const MINECRAFT_WIDTH_PRESETS = [24, 32, 48, 64, 96, 128] as const;
const CONVERTER_SAMPLES = [
  { id: 'minecraft', label: 'Minecraft scene', src: '/hero-minecraft.jpg', thumb: '/hero-minecraft.webp' },
  { id: 'hero', label: 'Game hero', src: '/hero-character.jpg', thumb: '/hero-character.webp' },
  { id: 'cat', label: 'Cat', src: '/hero-cat.jpg', thumb: '/hero-cat.webp' },
  { id: 'portrait', label: 'Portrait', src: '/hero-portrait-v2.jpg', thumb: '/hero-portrait-v2-640.avif' },
] as const;

type Props = {
  defaultPixelSize?: number;
  defaultPaletteId?: string;
  mode?: 'pixel' | 'minecraft';
  minecraftTool?: 'planner' | 'maker' | 'converter' | 'generator' | 'map-art';
  inputId?: string;
  // 带参跳转:URL ?width= 传入的初始网格宽度(16-128)。合法值直接采用,否则回落默认 48。
  defaultMinecraftGridWidth?: number;
};

type ConverterPreview = {
  width: number;
  height: number;
  totalBlocks: number;
  materialCount: number;
  imageUrl: string;
};

function imageFromMinecraftBlockIds(
  source: ImageData,
  blockIds: string[],
  mapArt: boolean,
) {
  return mapArt ? mapImageFromBlockIds(source, blockIds) : minecraftImageFromBlockIds(source, blockIds);
}

function blockColor(block: MinecraftBlock, mapArt: boolean) {
  return mapArt ? mapDisplayColor(block.id) : block.color;
}

function palettePreviewColors(paletteId: string) {
  const palette = getPalette(paletteId);

  if (palette.colors.length > 0) {
    return palette.colors.slice(0, 8).map(rgbValue);
  }

  return [
    '#45d9ff',
    '#b8ff3d',
    '#ffd166',
    '#ff5c7a',
    '#8f7cff',
    '#f6f1df',
  ];
}

function minecraftStateKey(input: {
  prefix: string;
  sourceId: string;
  mode: 'pixel' | 'minecraft';
  minecraftTool: Props['minecraftTool'];
  edition: 'java' | 'bedrock';
  blockVersion: MinecraftVersionId;
  survivalOnly?: boolean;
  gridWidth: number;
  gridHeight: number;
  crop: CropState;
  dither: boolean;
}) {
  return [
    input.prefix,
    input.sourceId,
    input.mode,
    input.minecraftTool,
    input.edition,
    input.blockVersion,
    ...(input.survivalOnly ? ['survival'] : []),
    `${input.gridWidth}x${input.gridHeight}`,
    cropFingerprint(input.crop),
    input.dither ? 'dither' : 'flat',
  ].join(':');
}

export function PixelConverter({
  defaultPixelSize = 8,
  defaultPaletteId = 'full',
  mode = 'pixel',
  minecraftTool = 'planner',
  inputId = 'pixvael-image-input',
  defaultMinecraftGridWidth,
}: Props) {
  const isMinecraftMode = mode === 'minecraft';
  const [restoredMinecraftMode, setRestoredMinecraftMode] = useState<'pixel_art' | 'map_art' | null>(null);
  const isMinecraftMaker = isMinecraftMode && minecraftTool === 'maker';
  const isMinecraftConverter = isMinecraftMode && minecraftTool === 'converter';
  // generator 页是完整闭环:编辑面板与 maker 同源,加上 .schematic/工程导出
  const isMinecraftGenerator = isMinecraftMode && minecraftTool === 'generator';
  const isMinecraftMapArt = isMinecraftMode && (restoredMinecraftMode === 'map_art' || (restoredMinecraftMode === null && minecraftTool === 'map-art'));
  const supportsBlockEditor = isMinecraftMaker || isMinecraftGenerator || isMinecraftMapArt;
  const sourceCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tokenRef = useRef(0); // 加载乱序保护
  const fullCanvasRef = useRef<HTMLCanvasElement | null>(null); // 完整输出(下载用)
  const minecraftPreviewBaseRef = useRef<HTMLCanvasElement | null>(null);
  const minecraftResultRef = useRef<ImageData | null>(null);
  const renderTokenRef = useRef(0);
  const renderedSourceRef = useRef('');
  const progressStartedRef = useRef('');
  const resumedBuildRef = useRef('');
  const makerEditedRef = useRef('');
  const mapMaterialsViewedRef = useRef('');

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [pixelSize, setPixelSize] = useState(defaultPixelSize);
  const [paletteId, setPaletteId] = useState(defaultPaletteId);
  const [dither, setDither] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [targetBlocksAcross, setTargetBlocksAcross] = useState(() => {
    const width = defaultMinecraftGridWidth;
    return width !== undefined &&
      Number.isInteger(width) &&
      width >= MINECRAFT_GRID_MIN &&
      width <= MINECRAFT_GRID_MAX
      ? width
      : 48;
  });

  // 带参直达:客户端读取 URL ?width= 覆盖初始网格宽度(如 /minecraft-pixel-art?width=32)。
  // 放在客户端读取而非页面层 searchParams,让 4 个 minecraft 页保持静态预渲染(SEO)。
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const width = parseGridWidthParam(params.get('width') ?? undefined);
    if (width !== undefined) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- mount 后仅一次的外部值同步,非级联渲染
      setTargetBlocksAcross(width);
    }
  }, []);
  const [showGrid, setShowGrid] = useState(true);
  const [minecraftGrid, setMinecraftGrid] = useState<MinecraftGrid | null>(null);
  const [minecraftMaterials, setMinecraftMaterials] = useState<MinecraftMaterial[]>([]);
  const [isRestoredImage, setIsRestoredImage] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [sourceId, setSourceId] = useState('');
  const [hoveredCell, setHoveredCell] = useState<MinecraftCell | null>(null);
  const [hoveredBlock, setHoveredBlock] = useState<MinecraftBlock | null>(null);
  const [completedCells, setCompletedCells] = useState<Set<number>>(new Set());
  const [sectionSize, setSectionSize] = useState<8 | 16>(8);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [minecraftCellBlockIds, setMinecraftCellBlockIds] = useState<string[]>([]);
  const [originalMinecraftCellBlockIds, setOriginalMinecraftCellBlockIds] = useState<string[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState(
    isMinecraftMapArt ? 'white-wool' : 'white-concrete',
  );
  useEffect(() => {
    if (!isMinecraftMode) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore a mode-dependent selection after project mode changes
    setSelectedBlockId((current) => {
      const valid = isMinecraftMapArt
        ? JAVA_MAP_BLOCKS.some((block) => block.id === current) || current === 'air'
        : MINECRAFT_CANONICAL_BLOCKS.some((block) => block.id === current);
      return valid ? current : isMinecraftMapArt ? 'white-wool' : 'white-concrete';
    });
  }, [isMinecraftMapArt, isMinecraftMode]);
  const [makerTool, setMakerTool] = useState<'paint' | 'pick' | 'restore' | 'build'>('paint');
  const [editHistory, setEditHistory] = useState<string[][]>([]);
  const [editHistoryIndex, setEditHistoryIndex] = useState(-1);
  const [converterPreviews, setConverterPreviews] = useState<ConverterPreview[]>([]);
  // 方块版本筛选(latest=全部 52 块;1.9/1.12/1.17 逐级收紧可用方块)与生存易收集开关
  const [blockVersion, setBlockVersion] = useState<MinecraftVersionId>('latest');
  const [survivalOnly, setSurvivalOnly] = useState(false);
  const [schematicOrientation, setSchematicOrientation] =
    useState<SchematicOrientation>('vertical');
  const [edition, setEdition] = useState<'java' | 'bedrock'>('java');
  const [exportFormat, setExportFormat] = useState<'schematic' | 'litematic' | 'mcstructure' | 'png'>(
    isMinecraftMapArt ? 'litematic' : 'schematic',
  );
  const [crop, setCrop] = useState<CropState>(DEFAULT_CROP);
  // 打开工程文件后暂存,worker 渲染完成时把网格/编辑/进度一次性恢复进去
  const pendingProjectRef = useRef<PixvaelProject | null>(null);
  const projectInputRef = useRef<HTMLInputElement>(null);
  // useMemo 稳定数组引用,避免 render 回调身份变化导致防抖重渲染
  const versionBlocks = useMemo(
    () => filterMinecraftBlocks(blockVersion, { survivalOnly }),
    [blockVersion, survivalOnly],
  );

  const trackPixelEvent = useCallback(
    (eventName: PixvaelEventName, params: AnalyticsParams = {}) =>
      trackEvent(eventName, {
        product_mode: mode,
        minecraft_tool: isMinecraftMode ? minecraftTool : undefined,
        ...params,
      }),
    [isMinecraftMode, minecraftTool, mode],
  );

  useEffect(() => {
    if (!isMinecraftMapArt) return;
    trackPixelEvent(PIXVAEL_EVENTS.minecraftModeSelected, {
      mode: 'map_art',
      edition,
      mapGrid: '1x1',
      width: 128,
      height: 128,
    });
    trackPixelEvent(PIXVAEL_EVENTS.minecraftMapSizeSelected, {
      mode: 'map_art',
      edition,
      mapGrid: '1x1',
      width: 128,
      height: 128,
    });
  }, [edition, isMinecraftMapArt, trackPixelEvent]);

  const render = useCallback(() => {
    if (!image || !sourceCanvasRef.current || !previewCanvasRef.current) return;

    // 等比缩放到 MAX_DIM,限制内存
    const nw = image.naturalWidth;
    const nh = image.naturalHeight;
    const scale = Math.min(1, MAX_DIM / Math.max(nw, nh));
    const w = Math.max(1, Math.round(nw * scale));
    const h = Math.max(1, Math.round(nh * scale));

    const srcCanvas = sourceCanvasRef.current;
    srcCanvas.width = w;
    srcCanvas.height = h;
    const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
    if (!srcCtx) return;
    srcCtx.drawImage(image, 0, 0, w, h);
    let workerSource: ImageData;
    let workerPixelSize = pixelSize;
    let workerPaletteId = paletteId;
    let workerDither = dither;
    let outputWidth = w;
    let outputHeight = h;

    if (isMinecraftMode) {
      const gridColumns = isMinecraftMapArt ? 128 : targetBlocksAcross;
      const gridRows = isMinecraftMapArt
        ? 128
        : Math.max(
            1,
            Math.round((image.naturalHeight / image.naturalWidth) * gridColumns),
          );
      const gridCanvas = document.createElement('canvas');
      gridCanvas.width = gridColumns;
      gridCanvas.height = gridRows;
      const gridCtx = gridCanvas.getContext('2d', { willReadFrequently: true });
      if (!gridCtx) return;
      gridCtx.imageSmoothingEnabled = true;
      gridCtx.imageSmoothingQuality = 'high';
      if (isMinecraftMapArt) {
        const squareCrop = cropRect(image.naturalWidth, image.naturalHeight, {
          ...crop,
          aspect: 'square',
        });
        gridCtx.drawImage(
          image,
          squareCrop.x,
          squareCrop.y,
          squareCrop.width,
          squareCrop.height,
          0,
          0,
          gridColumns,
          gridRows,
        );
      } else {
        gridCtx.drawImage(image, 0, 0, gridColumns, gridRows);
      }
      workerSource = gridCtx.getImageData(0, 0, gridColumns, gridRows);
      workerPixelSize = 1;
      workerPaletteId = MINECRAFT_PALETTE.id;
      workerDither = false;

      const exportScale = Math.max(
        1,
        Math.min(16, Math.floor(2048 / gridColumns)),
      );
      outputWidth = gridColumns * exportScale;
      outputHeight = gridRows * exportScale;
    } else {
      workerSource = srcCtx.getImageData(0, 0, w, h);
    }

    const renderToken = ++renderTokenRef.current;
    const worker = new Worker(
      new URL('../workers/pixelize.worker.ts', import.meta.url),
      { type: 'module', name: 'pixvael-pixelizer' },
    );
    const request: PixelizeWorkerRequest = {
      source: workerSource,
      pixelSize: workerPixelSize,
      paletteId: workerPaletteId,
      dither: workerDither,
      includeMinecraftMaterials: isMinecraftMode,
      mode: isMinecraftMapArt ? 'map_art' : isMinecraftMode ? 'pixel_art' : undefined,
      // 版本筛选后的显式调色板:worker 不再查全局注册表
      paletteColors: isMinecraftMode
        ? isMinecraftMapArt
          ? javaMapPaletteColors()
          : versionBlocks.map((block) => block.color)
        : undefined,
    };

    worker.onmessage = (event: MessageEvent<PixelizeWorkerResponse>) => {
      if (renderToken !== renderTokenRef.current) {
        worker.terminate();
        return;
      }
      const { result: initialResultData, materials: initialMaterials, blockIds: workerBlockIds } = event.data;
      if (
        isMinecraftMapArt &&
        (!workerBlockIds || workerBlockIds.length !== initialResultData.width * initialResultData.height)
      ) {
        setError('Map Art worker returned no valid block identities.');
        setIsRendering(false);
        worker.terminate();
        return;
      }
      let resultData = initialResultData;
      let materials = initialMaterials;
      const generatedBlockIds = isMinecraftMode
        ? isMinecraftMapArt
          ? workerBlockIds!
          : blockIdsFromMinecraftImage(resultData)
        : [];
      let originalBlockIds = generatedBlockIds;
      let activeBlockIds = generatedBlockIds;
      if (supportsBlockEditor) {
        const editsKey = minecraftStateKey({
          prefix: MINECRAFT_EDITS_PREFIX,
          sourceId,
          mode,
          minecraftTool,
          edition,
          blockVersion,
          survivalOnly,
          gridWidth: resultData.width,
          gridHeight: resultData.height,
          crop,
          dither,
        });
        try {
          const storedEdits = localStorage.getItem(editsKey);
          if (storedEdits) {
            const parsedEdits: unknown = JSON.parse(storedEdits);
            const knownBlockIds = new Set(
              (isMinecraftMapArt ? [...JAVA_MAP_BLOCKS, MINECRAFT_CANONICAL_BLOCKS.find((block) => block.id === 'air')!] : MINECRAFT_CANONICAL_BLOCKS).map(
                (block) => block.id,
              ),
            );
            const isValidBlockList = (value: unknown): value is string[] =>
              Array.isArray(value) &&
              value.length === generatedBlockIds.length &&
              value.every(
                (blockId): blockId is string =>
                  typeof blockId === 'string' && knownBlockIds.has(blockId),
              );
            if (isValidBlockList(parsedEdits)) {
              activeBlockIds = parsedEdits;
              resultData = imageFromMinecraftBlockIds(resultData, activeBlockIds, isMinecraftMapArt);
              materials = materialsFromBlockIds(activeBlockIds);
            } else if (
              parsedEdits &&
              typeof parsedEdits === 'object' &&
              'original' in parsedEdits &&
              'edited' in parsedEdits &&
              isValidBlockList(parsedEdits.original) &&
              isValidBlockList(parsedEdits.edited)
            ) {
              originalBlockIds = parsedEdits.original;
              activeBlockIds = parsedEdits.edited;
              resultData = imageFromMinecraftBlockIds(resultData, activeBlockIds, isMinecraftMapArt);
              materials = materialsFromBlockIds(activeBlockIds);
            }
          }
        } catch {
          localStorage.removeItem(editsKey);
        }
      }
      // 打开的工程文件优先生效(网格与当前渲染一致才应用,防御错配)
      const pendingProject = pendingProjectRef.current;
      if (
        isMinecraftMode &&
        pendingProject &&
        pendingProject.gridWidth === resultData.width &&
        pendingProject.gridHeight === resultData.height
      ) {
        originalBlockIds = generatedBlockIds;
        activeBlockIds = pendingProject.blockIds;
        resultData = imageFromMinecraftBlockIds(resultData, activeBlockIds, isMinecraftMapArt);
        materials = materialsFromBlockIds(activeBlockIds);
      }
      if (isMinecraftMapArt) {
        materials = materialsFromBlockIds(
          mapExportBlockIds(activeBlockIds, resultData.width),
        );
      }
      const tmp = document.createElement('canvas');
      tmp.width = resultData.width;
      tmp.height = resultData.height;
      tmp.getContext('2d')?.putImageData(resultData, 0, 0);

      const full = document.createElement('canvas');
      full.width = outputWidth;
      full.height = outputHeight;
      const fullCtx = full.getContext('2d');
      const previewCanvas = previewCanvasRef.current;
      const previewCtx = previewCanvas?.getContext('2d');
      if (!fullCtx || !previewCanvas || !previewCtx) {
        worker.terminate();
        setIsRendering(false);
        return;
      }
      fullCtx.imageSmoothingEnabled = false;
      fullCtx.drawImage(tmp, 0, 0, outputWidth, outputHeight);
      fullCanvasRef.current = full;

      const minecraftPreviewScale = Math.max(
        4,
        Math.min(20, Math.floor(640 / resultData.width)),
      );
      const displayW = isMinecraftMode
        ? resultData.width * minecraftPreviewScale
        : Math.min(w, 640);
      const displayH = isMinecraftMode
        ? resultData.height * minecraftPreviewScale
        : Math.round(resultData.height * (displayW / resultData.width));
      previewCanvas.width = displayW;
      previewCanvas.height = displayH;
      previewCtx.imageSmoothingEnabled = false;
      previewCtx.drawImage(tmp, 0, 0, displayW, displayH);
      if (isMinecraftMode) {
        const nextGrid = { columns: resultData.width, rows: resultData.height };
        const previewBase = document.createElement('canvas');
        previewBase.width = displayW;
        previewBase.height = displayH;
        const previewBaseCtx = previewBase.getContext('2d');
        if (previewBaseCtx) {
          previewBaseCtx.imageSmoothingEnabled = false;
          previewBaseCtx.drawImage(tmp, 0, 0, displayW, displayH);
          minecraftPreviewBaseRef.current = previewBase;
        }
        minecraftResultRef.current = resultData;
        const progressKey = minecraftStateKey({
          prefix: MINECRAFT_PROGRESS_PREFIX,
          sourceId,
          mode,
          minecraftTool,
          edition,
          blockVersion,
          survivalOnly,
          gridWidth: nextGrid.columns,
          gridHeight: nextGrid.rows,
          crop,
          dither,
        });
        let restoredCells = new Set<number>();
        try {
          const storedProgress = localStorage.getItem(progressKey);
          if (storedProgress) {
            const parsedProgress: unknown = JSON.parse(storedProgress);
            if (Array.isArray(parsedProgress)) {
              restoredCells = new Set(
                parsedProgress.filter(
                  (index): index is number =>
                    Number.isInteger(index) && index >= 0 && index < resultData.width * resultData.height,
                ),
              );
            }
          }
        } catch {
          localStorage.removeItem(progressKey);
        }
        // 工程文件自带的完成进度覆盖本地记录
        const projectProgress = pendingProjectRef.current;
        if (
          projectProgress &&
          projectProgress.gridWidth === nextGrid.columns &&
          projectProgress.gridHeight === nextGrid.rows
        ) {
          restoredCells = new Set(projectProgress.completedCells);
          pendingProjectRef.current = null;
        }
        if (restoredCells.size > 0) {
          progressStartedRef.current = progressKey;
          if (resumedBuildRef.current !== progressKey) {
            resumedBuildRef.current = progressKey;
            trackPixelEvent(PIXVAEL_EVENTS.buildResumed, {
              completed_blocks: restoredCells.size,
              grid_columns: nextGrid.columns,
              grid_rows: nextGrid.rows,
              restore_source: isRestoredImage ? 'session' : 'local_project',
            });
          }
        }
        setMinecraftGrid(nextGrid);
        setMinecraftMaterials(materials);
        setMinecraftCellBlockIds(activeBlockIds);
        setOriginalMinecraftCellBlockIds(originalBlockIds);
        setEditHistory([activeBlockIds]);
        setEditHistoryIndex(0);
        setCompletedCells(restoredCells);
        setHoveredCell(null);
        setHoveredBlock(null);
        setActiveSectionIndex(0);
        if (isMinecraftMapArt) {
          trackPixelEvent(PIXVAEL_EVENTS.minecraftMapConversionCompleted, {
            mode: 'map_art',
            edition,
            mapGrid: '1x1',
            width: nextGrid.columns,
            height: nextGrid.rows,
            blockCount: 128 * 128,
            paletteSize: materials.length,
          });
        }
      }
      const renderKey = `${sourceId}:${mode}:${minecraftTool}`;
      if (sourceId && renderedSourceRef.current !== renderKey) {
        renderedSourceRef.current = renderKey;
        trackPixelEvent(PIXVAEL_EVENTS.gridReady, {
          source_width: image.naturalWidth,
          source_height: image.naturalHeight,
          grid_columns: resultData.width,
          grid_rows: resultData.height,
        });
      }
      setError(null);
      setIsRendering(false);
      worker.terminate();
    };
    worker.onerror = () => {
      worker.terminate();
      setError('Could not render the image in the background worker.');
      setIsRendering(false);
    };
    worker.postMessage(request, [workerSource.data.buffer]);

    return () => worker.terminate();
  }, [
    image,
    pixelSize,
    paletteId,
    dither,
    isMinecraftMode,
    supportsBlockEditor,
    isRestoredImage,
    minecraftTool,
    mode,
    targetBlocksAcross,
    sourceId,
    trackPixelEvent,
    versionBlocks,
    blockVersion,
    survivalOnly,
    crop,
    edition,
    isMinecraftMapArt,
  ]);

  useEffect(() => {
    if (!image) return;

    let stopWorker: void | (() => void);
    const timeout = window.setTimeout(() => {
      setIsRendering(true);
      stopWorker = render();
    }, 80);

    return () => {
      window.clearTimeout(timeout);
      stopWorker?.();
    };
  }, [image, render]);

  useEffect(() => {
    if (!isMinecraftConverter || !image) return;
    let cancelled = false;
    const workers: Worker[] = [];
    const previews: ConverterPreview[] = [];
    const timeout = window.setTimeout(() => {
      for (const width of CONVERTER_WIDTHS) {
        const height = Math.max(
          1,
          Math.round((image.naturalHeight / image.naturalWidth) * width),
        );
        const sourceCanvas = document.createElement('canvas');
        sourceCanvas.width = width;
        sourceCanvas.height = height;
        const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });
        if (!sourceCtx) continue;
        sourceCtx.imageSmoothingEnabled = true;
        sourceCtx.imageSmoothingQuality = 'high';
        sourceCtx.drawImage(image, 0, 0, width, height);
        const source = sourceCtx.getImageData(0, 0, width, height);
        const worker = new Worker(
          new URL('../workers/pixelize.worker.ts', import.meta.url),
          { type: 'module', name: `pixvael-compare-${width}` },
        );
        workers.push(worker);
        worker.onmessage = (event: MessageEvent<PixelizeWorkerResponse>) => {
          if (cancelled) {
            worker.terminate();
            return;
          }
          const resultCanvas = document.createElement('canvas');
          resultCanvas.width = event.data.result.width;
          resultCanvas.height = event.data.result.height;
          resultCanvas
            .getContext('2d')
            ?.putImageData(event.data.result, 0, 0);
          previews.push({
            width: event.data.result.width,
            height: event.data.result.height,
            totalBlocks: event.data.result.width * event.data.result.height,
            materialCount: event.data.materials.length,
            imageUrl: resultCanvas.toDataURL('image/png'),
          });
          worker.terminate();
          if (previews.length === CONVERTER_WIDTHS.length) {
            setConverterPreviews(
              [...previews].sort((a, b) => a.width - b.width),
            );
          }
        };
        worker.onerror = () => {
          worker.terminate();
          if (!cancelled) {
            setError('Could not generate all comparison variants.');
          }
        };
        const request: PixelizeWorkerRequest = {
          source,
          pixelSize: 1,
          paletteId: MINECRAFT_PALETTE.id,
          dither: false,
          includeMinecraftMaterials: true,
        };
        worker.postMessage(request, [source.data.buffer]);
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      workers.forEach((worker) => worker.terminate());
    };
  }, [image, isMinecraftConverter]);

  useEffect(() => {
    if (!isMinecraftMode || !minecraftGrid) return;
    const previewCanvas = previewCanvasRef.current;
    const previewBase = minecraftPreviewBaseRef.current;
    const previewCtx = previewCanvas?.getContext('2d');
    if (!previewCanvas || !previewBase || !previewCtx) return;

    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.drawImage(previewBase, 0, 0);
    if (showGrid) {
      drawMinecraftGrid(
        previewCtx,
        previewCanvas.width,
        previewCanvas.height,
        minecraftGrid.columns,
        minecraftGrid.rows,
      );
    }
    drawMinecraftProgress(
      previewCtx,
      previewCanvas.width,
      previewCanvas.height,
      minecraftGrid,
      completedCells,
      hoveredCell,
    );
    drawSectionFocus(
      previewCtx,
      previewCanvas.width,
      previewCanvas.height,
      minecraftGrid,
      sectionSize,
      activeSectionIndex,
    );
  }, [
    activeSectionIndex,
    completedCells,
    hoveredCell,
    isMinecraftMode,
    minecraftCellBlockIds,
    minecraftGrid,
    sectionSize,
    showGrid,
  ]);

  useEffect(() => {
    if (!isMinecraftMode || !minecraftGrid || !sourceId) return;
    const progressKey = minecraftStateKey({
      prefix: MINECRAFT_PROGRESS_PREFIX,
      sourceId,
      mode,
      minecraftTool,
      edition,
      blockVersion,
      survivalOnly,
      gridWidth: minecraftGrid.columns,
      gridHeight: minecraftGrid.rows,
      crop,
      dither,
    });
    localStorage.setItem(progressKey, JSON.stringify(Array.from(completedCells)));
  }, [blockVersion, completedCells, crop, dither, edition, isMinecraftMode, minecraftGrid, mode, minecraftTool, sourceId, survivalOnly]);

  useEffect(() => {
    if (!isMinecraftMode || image || pendingProjectRef.current) return;
    const rememberedImage = sessionStorage.getItem(SESSION_IMAGE_KEY);
    if (!rememberedImage) return;

    const token = ++tokenRef.current;
    const restoredImage = new Image();
    restoredImage.onload = () => {
      if (token !== tokenRef.current) return;
      setSourceId(
        sessionStorage.getItem(SESSION_IMAGE_ID_KEY) ??
          `${restoredImage.naturalWidth}x${restoredImage.naturalHeight}`,
      );
      setImage(restoredImage);
      setIsRestoredImage(true);
    };
    restoredImage.onerror = () => {
      if (token !== tokenRef.current) return;
      sessionStorage.removeItem(SESSION_IMAGE_KEY);
      setError('The previous session image could not be restored.');
    };
    restoredImage.src = rememberedImage;
  }, [image, isMinecraftMode]);

  const handleFile = useCallback((file: File, inputMethod: 'file_or_drop' | 'chrome_extension' = 'file_or_drop') => {
    setRestoredMinecraftMode(null);
    setError(null);
    setIsRestoredImage(false);
    setConverterPreviews([]);
    if (isMinecraftMapArt) setCrop(DEFAULT_CROP);
    pendingProjectRef.current = null; // 新上传作废未应用的工程恢复
    if (!file.type.startsWith('image/')) {
      setError('Please drop an image file (JPG, PNG, or WebP).');
      return;
    }
    renderedSourceRef.current = '';
    progressStartedRef.current = '';
    resumedBuildRef.current = '';
    makerEditedRef.current = '';
    trackPixelEvent(PIXVAEL_EVENTS.uploadStarted, {
      file_type: file.type.slice('image/'.length) || 'unknown',
      file_size_kb: Math.max(1, Math.round(file.size / 1024)),
      input_method: inputMethod,
    });
    if (isMinecraftMapArt) {
      trackPixelEvent(PIXVAEL_EVENTS.minecraftMapArtStarted, {
        mode: 'map_art',
        edition,
        mapGrid: '1x1',
        width: 128,
        height: 128,
      });
    }
    const token = ++tokenRef.current;
    const url = URL.createObjectURL(file);
    const nextSourceId = `${file.name}:${file.size}:${file.lastModified}`;
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (token !== tokenRef.current) return; // 忽略过期加载
      const normalizedSource = rememberImageForMinecraftMode(img, nextSourceId);
      setSourceId(nextSourceId);
      setCompletedCells(new Set());
      setHoveredCell(null);
      setHoveredBlock(null);
      if (!isMinecraftMode) {
        setImage(img);
        return;
      }
      if (!normalizedSource) {
        setImage(img);
        return;
      }
      const normalizedImage = new Image();
      normalizedImage.onload = () => {
        if (token !== tokenRef.current) return;
        setImage(normalizedImage);
      };
      normalizedImage.onerror = () => {
        if (token !== tokenRef.current) return;
        setImage(img);
      };
      normalizedImage.src = normalizedSource;
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      if (token !== tokenRef.current) return;
      setError('Could not load that image. It may be corrupted or too large.');
    };
    img.src = url;
  }, [edition, isMinecraftMapArt, isMinecraftMode, trackPixelEvent]);

  const handleSample = useCallback((sample: (typeof CONVERTER_SAMPLES)[number]) => {
    setRestoredMinecraftMode(null);
    setError(null);
    setIsRestoredImage(false);
    setConverterPreviews([]);
    if (isMinecraftMapArt) setCrop(DEFAULT_CROP);
    pendingProjectRef.current = null;
    renderedSourceRef.current = '';
    progressStartedRef.current = '';
    resumedBuildRef.current = '';
    makerEditedRef.current = '';
    const token = ++tokenRef.current;
    const nextSourceId = `sample:${sample.id}`;
    const img = new Image();
    img.onload = () => {
      if (token !== tokenRef.current) return;
      const normalizedSource = rememberImageForMinecraftMode(img, nextSourceId);
      setSourceId(nextSourceId);
      setCompletedCells(new Set());
      setHoveredCell(null);
      setHoveredBlock(null);
      if (!isMinecraftMode || !normalizedSource) {
        setImage(img);
        return;
      }
      const normalizedImage = new Image();
      normalizedImage.onload = () => {
        if (token !== tokenRef.current) return;
        setImage(normalizedImage);
      };
      normalizedImage.onerror = () => {
        if (token !== tokenRef.current) return;
        setImage(img);
      };
      normalizedImage.src = normalizedSource;
    };
    img.onerror = () => {
      if (token !== tokenRef.current) return;
      setError(`Could not load the ${sample.label.toLowerCase()} sample image.`);
    };
    img.src = sample.src;
  }, [isMinecraftMapArt, isMinecraftMode]);

  // Chrome 插件导入:插件抓取右键图片后向页面 postMessage,这里转成 File 复用 handleFile。
  // 契约(与 extension/background.js 对应):插件轮询 documentElement 上的
  // data-pixvael-import-ready 标记,就绪后发 { source: 'pixvael-extension', dataUrl }。
  useEffect(() => {
    const importFromExtension = (event: MessageEvent) => {
      const data = event.data as { source?: unknown; dataUrl?: unknown } | null;
      if (
        !data ||
        data.source !== 'pixvael-extension' ||
        typeof data.dataUrl !== 'string' ||
        !data.dataUrl.startsWith('data:image/')
      ) {
        return;
      }
      const dataUrl = data.dataUrl;
      void (async () => {
        try {
          const blob = await (await fetch(dataUrl)).blob();
          const type = blob.type || 'image/png';
          const name = `chrome-extension-import.${type.split('/')[1] ?? 'png'}`;
          handleFile(new File([blob], name, { type }), 'chrome_extension');
        } catch {
          setError('The image from the extension could not be loaded.');
        }
      })();
    };
    window.addEventListener('message', importFromExtension);
    document.documentElement.dataset.pixvaelImportReady = 'true';
    return () => {
      window.removeEventListener('message', importFromExtension);
      delete document.documentElement.dataset.pixvaelImportReady;
    };
  }, [handleFile]);

  const cellFromPointer = useCallback(
    (event: React.MouseEvent<HTMLCanvasElement>) => {
      if (!minecraftGrid || !previewCanvasRef.current) return null;
      const bounds = previewCanvasRef.current.getBoundingClientRect();
      const column = Math.min(
        minecraftGrid.columns - 1,
        Math.max(0, Math.floor(((event.clientX - bounds.left) / bounds.width) * minecraftGrid.columns)),
      );
      const row = Math.min(
        minecraftGrid.rows - 1,
        Math.max(0, Math.floor(((event.clientY - bounds.top) / bounds.height) * minecraftGrid.rows)),
      );
      return { column, row, index: row * minecraftGrid.columns + column };
    },
    [minecraftGrid],
  );

  const toggleCompletedCell = useCallback((cell: MinecraftCell | null) => {
    if (!cell) return;
    setCompletedCells((currentCells) => {
      const nextCells = new Set(currentCells);
      if (nextCells.has(cell.index)) nextCells.delete(cell.index);
      else nextCells.add(cell.index);
      const progressKey = minecraftGrid
        ? minecraftStateKey({
            prefix: MINECRAFT_PROGRESS_PREFIX,
            sourceId,
            mode,
            minecraftTool,
            edition,
            blockVersion,
            survivalOnly,
            gridWidth: minecraftGrid.columns,
            gridHeight: minecraftGrid.rows,
            crop,
            dither,
          })
        : '';
      if (
        currentCells.size === 0 &&
        nextCells.size > 0 &&
        progressKey &&
        progressStartedRef.current !== progressKey
      ) {
        progressStartedRef.current = progressKey;
        trackPixelEvent(PIXVAEL_EVENTS.progressStarted, {
          progress_source: 'cell',
          grid_columns: minecraftGrid?.columns,
          grid_rows: minecraftGrid?.rows,
        });
      }
      return nextCells;
    });
  }, [blockVersion, crop, dither, edition, minecraftGrid, minecraftTool, mode, sourceId, survivalOnly, trackPixelEvent]);

  const selectMinecraftCell = useCallback(
    (cell: MinecraftCell | null) => {
      const result = minecraftResultRef.current;
      setHoveredCell(cell);
      if (!cell || !result) {
        setHoveredBlock(null);
        return;
      }
      const activeBlockId = minecraftCellBlockIds[cell.index];
      setHoveredBlock(
        MINECRAFT_CANONICAL_BLOCKS.find((block) => block.id === activeBlockId) ?? null,
      );
    },
    [minecraftCellBlockIds],
  );

  const inspectMinecraftCell = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      selectMinecraftCell(cellFromPointer(event));
    },
    [cellFromPointer, selectMinecraftCell],
  );

  const navigateMinecraftGrid = useCallback(
    (event: React.KeyboardEvent<HTMLCanvasElement>) => {
      if (!minecraftGrid) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCompletedCell(hoveredCell ?? { column: 0, row: 0, index: 0 });
        if (!hoveredCell) {
          selectMinecraftCell({ column: 0, row: 0, index: 0 });
        }
        return;
      }
      const movement = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      }[event.key];
      if (!movement) return;
      event.preventDefault();
      const current = hoveredCell ?? { column: 0, row: 0, index: 0 };
      const column = Math.min(
        minecraftGrid.columns - 1,
        Math.max(0, current.column + movement[0]),
      );
      const row = Math.min(
        minecraftGrid.rows - 1,
        Math.max(0, current.row + movement[1]),
      );
      selectMinecraftCell({
        column,
        row,
        index: row * minecraftGrid.columns + column,
      });
    },
    [hoveredCell, minecraftGrid, selectMinecraftCell, toggleCompletedCell],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDownload = useCallback(() => {
    const canvas = fullCanvasRef.current;
    if (!canvas) return;
    downloadCanvasPng(canvas, 'pixvael-pixel-art.png');
    trackPixelEvent(PIXVAEL_EVENTS.imageDownloaded, {
      export_type: 'png',
      grid_columns: minecraftGrid?.columns,
      grid_rows: minecraftGrid?.rows,
      pixel_size: isMinecraftMode ? undefined : pixelSize,
      palette: isMinecraftMode ? 'minecraft-blocks' : paletteId,
    });
  }, [
    isMinecraftMode,
    minecraftGrid,
    paletteId,
    pixelSize,
    trackPixelEvent,
  ]);

  const handleMaterialsDownload = useCallback(() => {
    if (!minecraftGrid || minecraftMaterials.length === 0) return;
    downloadMaterialsCsv(
      minecraftMaterials,
      minecraftGrid,
      'pixvael-minecraft-materials.csv',
    );
    trackPixelEvent(PIXVAEL_EVENTS.materialsExported, {
      export_type: 'csv',
      grid_columns: minecraftGrid.columns,
      grid_rows: minecraftGrid.rows,
      material_types: minecraftMaterials.length,
      total_blocks: minecraftMaterials.reduce(
        (sum, material) => sum + material.count,
        0,
      ),
    });
    if (isMinecraftMapArt) {
      trackPixelEvent(PIXVAEL_EVENTS.minecraftMapMaterialsViewed, {
        mode: 'map_art',
        edition,
        mapGrid: '1x1',
        width: minecraftGrid.columns,
        height: minecraftGrid.rows,
        blockCount: minecraftMaterials.reduce((sum, material) => sum + material.count, 0),
        paletteSize: minecraftMaterials.length,
      });
    }
  }, [edition, isMinecraftMapArt, minecraftGrid, minecraftMaterials, trackPixelEvent]);

  const handleBlueprintDownload = useCallback(() => {
    const result = minecraftResultRef.current;
    if (!minecraftGrid || !result) return;
    downloadBlueprintPng(
      result,
      minecraftGrid,
      sectionSize,
      'pixvael-minecraft-blueprint.png',
    );
    trackPixelEvent(PIXVAEL_EVENTS.blueprintExported, {
      export_type: 'full_blueprint_png',
      grid_columns: minecraftGrid.columns,
      grid_rows: minecraftGrid.rows,
      section_size: sectionSize,
    });
  }, [minecraftGrid, sectionSize, trackPixelEvent]);

  const handleSchematicDownload = useCallback(() => {
    if (!minecraftGrid) return;
    try {
      const exportGrid = isMinecraftMapArt
        ? { columns: 128, rows: 128, blockIds: mapExportBlockIds(minecraftCellBlockIds, 128), orientation: 'flat' as const }
        : { columns: minecraftGrid.columns, rows: minecraftGrid.rows, blockIds: minecraftCellBlockIds, orientation: schematicOrientation };
      const schematic = buildMinecraftSchematic({
        ...exportGrid,
      });
      downloadSchematic(schematic, isMinecraftMapArt ? 'pixvael-map-art.schematic' : 'pixvael-pixel-art.schematic');
      trackPixelEvent(PIXVAEL_EVENTS.schematicExported, {
        export_type: 'schematic',
        grid_columns: exportGrid.columns,
        grid_rows: exportGrid.rows,
        orientation: exportGrid.orientation,
        palette_version: blockVersion,
        total_blocks: exportGrid.blockIds.length,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? `Schematic export failed: ${error.message}`
          : 'Schematic export failed.',
      );
    }
  }, [
    blockVersion,
    minecraftCellBlockIds,
    minecraftGrid,
    isMinecraftMapArt,
    schematicOrientation,
    trackPixelEvent,
  ]);

  const handleLitematicDownload = useCallback(() => {
    if (!minecraftGrid) return;
    try {
      const blockIds = isMinecraftMapArt
        ? mapExportBlockIds(minecraftCellBlockIds, 128)
        : minecraftCellBlockIds;
      const width = isMinecraftMapArt ? 128 : minecraftGrid.columns;
      const rows = isMinecraftMapArt ? 128 : minecraftGrid.rows;
      const litematicBlockIds = isMinecraftMapArt
        ? Array.from({ length: 128 }, (_, z) =>
            Array.from({ length: 128 }, (_, x) => blockIds[z * 128 + x]),
          ).flat()
        : blockIds;
      if (isMinecraftMapArt) {
        trackPixelEvent(PIXVAEL_EVENTS.minecraftMapExportStarted, {
          mode: 'map_art',
          export_type: 'litematic',
          grid_columns: 128,
          grid_rows: 128,
        });
      }
      const litematic = buildLitematic({
        columns: width,
        rows,
        blockIds: litematicBlockIds,
        orientation: isMinecraftMapArt ? 'flat' : schematicOrientation,
        dimensions: isMinecraftMapArt ? { width: 128, height: 1, length: 128 } : undefined,
        minecraftDataVersion: 3465,
        name: isMinecraftMapArt ? 'Pixvael Minecraft Map Art' : 'Pixvael Minecraft Pixel Art',
      });
      downloadLitematic(litematic, isMinecraftMapArt ? 'pixvael-map-art.litematic' : 'pixvael-pixel-art.litematic');
      trackPixelEvent(PIXVAEL_EVENTS.minecraftExportLitematic, {
        mode: isMinecraftMapArt ? 'map_art' : 'pixel_art', edition,
        grid_columns: width, grid_rows: rows, block_count: litematicBlockIds.length,
      });
    } catch (error) {
      setError(error instanceof Error ? `Litematic export failed: ${error.message}` : 'Litematic export failed.');
    }
  }, [edition, isMinecraftMapArt, minecraftCellBlockIds, minecraftGrid, schematicOrientation, trackPixelEvent]);

  const handleMcstructureDownload = useCallback(() => {
    if (!minecraftGrid || isMinecraftMapArt) return;
    try {
      const mcstructure = buildMcstructure({
        columns: minecraftGrid.columns,
        rows: minecraftGrid.rows,
        blockIds: minecraftCellBlockIds,
        depth: 1,
        orientation: schematicOrientation,
      });
      downloadMcstructure(mcstructure, 'pixvael-pixel-art.mcstructure');
      trackPixelEvent(PIXVAEL_EVENTS.minecraftExportMcstructure, {
        mode: 'pixel_art', edition: 'bedrock',
        grid_columns: minecraftGrid.columns, grid_rows: minecraftGrid.rows,
        block_count: minecraftCellBlockIds.length,
      });
    } catch (error) {
      setError(error instanceof Error ? `mcstructure export failed: ${error.message}` : 'mcstructure export failed.');
    }
  }, [isMinecraftMapArt, minecraftCellBlockIds, minecraftGrid, schematicOrientation, trackPixelEvent]);

  const handleProjectSave = useCallback(() => {
    if (!minecraftGrid || !image) return;
    // 复用跨工具 handoff 的 1024px dataURL 作为内嵌源图
    const sourceImage = rememberImageForMinecraftMode(image, sourceId);
    if (!sourceImage) {
      setError('Could not encode the source image for the project file.');
      return;
    }
    try {
      const json = serializeProject({
        gridWidth: minecraftGrid.columns,
        gridHeight: minecraftGrid.rows,
        blockVersion,
        blockIds: minecraftCellBlockIds,
        completedCells,
        sourceImage,
        mode: isMinecraftMapArt ? 'map_art' : 'pixel_art',
        edition,
        mapGrid: isMinecraftMapArt ? '1x1' : undefined,
        crop: isMinecraftMapArt ? { ...crop, aspect: 'square' } : undefined,
        orientation: isMinecraftMapArt ? 'flat' : schematicOrientation,
        exportFormat,
        dither,
      });
      downloadProjectFile(json, 'pixvael-project.json');
      trackPixelEvent(PIXVAEL_EVENTS.projectSaved, {
        grid_columns: minecraftGrid.columns,
        grid_rows: minecraftGrid.rows,
        completed_blocks: completedCells.size,
        palette_version: blockVersion,
        mode: isMinecraftMapArt ? 'map_art' : 'pixel_art',
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? `Project save failed: ${error.message}`
          : 'Project save failed.',
      );
    }
  }, [
    blockVersion,
    completedCells,
    crop,
    dither,
    edition,
    exportFormat,
    image,
    isMinecraftMapArt,
    minecraftCellBlockIds,
    minecraftGrid,
    sourceId,
    schematicOrientation,
    trackPixelEvent,
  ]);

  const handleProjectOpen = useCallback(
    async (file: File) => {
      try {
        const project = parseProject(await file.text());
        pendingProjectRef.current = project;
        renderedSourceRef.current = '';
        setImage(null);
        setMinecraftGrid(null);
        setMinecraftMaterials([]);
        setMinecraftCellBlockIds([]);
        setOriginalMinecraftCellBlockIds([]);
        setCompletedCells(new Set());
        setHoveredCell(null);
        setHoveredBlock(null);
        setEditHistory([]);
        setEditHistoryIndex(-1);
        setBlockVersion(
          isMinecraftVersionId(project.blockVersion) ? project.blockVersion : 'latest',
        );
        const restoredState = projectRestoreState(project);
        setRestoredMinecraftMode(restoredState.mode);
        if (restoredState.crop) setCrop(restoredState.crop);
        setSchematicOrientation(restoredState.orientation);
        setDither(restoredState.dither);
        setEdition(restoredState.edition);
        setExportFormat(restoredState.exportFormat);
        setTargetBlocksAcross(project.gridWidth);
        setConverterPreviews([]);
        const token = ++tokenRef.current;
        const restoredImage = new Image();
        restoredImage.onload = () => {
          if (token !== tokenRef.current) return;
          const projectSourceId = `project:${project.savedAt}`;
          rememberImageForMinecraftMode(restoredImage, projectSourceId);
          setSourceId(projectSourceId);
          setImage(restoredImage);
          setIsRestoredImage(true);
          trackPixelEvent(PIXVAEL_EVENTS.projectOpened, {
            grid_columns: project.gridWidth,
            grid_rows: project.gridHeight,
            completed_blocks: project.completedCells.length,
            palette_version: project.blockVersion,
          });
        };
        restoredImage.onerror = () => {
          if (token !== tokenRef.current) return;
          pendingProjectRef.current = null;
          setError('Could not read the image embedded in the project file.');
        };
        restoredImage.src = project.sourceImage;
      } catch (error) {
        pendingProjectRef.current = null;
        setError(
          error instanceof Error
            ? error.message
            : 'Could not open that project file.',
        );
      }
    },
    [trackPixelEvent],
  );

  const currentPalette = isMinecraftMode
    ? MINECRAFT_PALETTE
    : getPalette(paletteId);
  const currentPalettePreview = isMinecraftMode
    ? (isMinecraftMapArt ? javaMapPaletteColors() : versionBlocks.map((block) => block.color))
        .slice(0, 8)
        .map(rgbValue)
    : palettePreviewColors(paletteId);
  const minecraftEditorBlocks = isMinecraftMapArt
    ? [...versionBlocks.filter((block) => JAVA_MAP_BLOCKS.some((candidate) => candidate.id === block.id)), MINECRAFT_CANONICAL_BLOCKS.find((block) => block.id === 'air')!]
    : versionBlocks;
  const imageSize = image
    ? `${image.naturalWidth} x ${image.naturalHeight}`
    : 'waiting for image';
  const minecraftBlockTotal = minecraftMaterials.reduce(
    (sum, material) => sum + material.count,
    0,
  );
  const minecraftEstimatedStacks = minecraftMaterials.reduce(
    (sum, material) => sum + Math.ceil(material.count / 64),
    0,
  );
  const mapStats = isMinecraftMapArt ? mapGeometry({ columns: 1, rows: 1 }) : null;

  useEffect(() => {
    if (!isMinecraftMapArt || !minecraftGrid || minecraftMaterials.length === 0) return;
    const key = `${sourceId}:${cropFingerprint(crop)}:${minecraftMaterials.length}`;
    if (mapMaterialsViewedRef.current === key) return;
    mapMaterialsViewedRef.current = key;
    trackPixelEvent(PIXVAEL_EVENTS.minecraftMapMaterialsViewed, {
      mode: 'map_art',
      edition,
      mapGrid: '1x1',
      width: minecraftGrid.columns,
      height: minecraftGrid.rows,
      blockCount: minecraftBlockTotal,
      paletteSize: minecraftMaterials.length,
    });
  }, [crop, edition, isMinecraftMapArt, minecraftBlockTotal, minecraftGrid, minecraftMaterials.length, sourceId, trackPixelEvent]);
  const sectionColumnCount = minecraftGrid
    ? Math.ceil(minecraftGrid.columns / sectionSize)
    : 0;
  const sectionRowCount = minecraftGrid
    ? Math.ceil(minecraftGrid.rows / sectionSize)
    : 0;
  const sectionCount = sectionColumnCount * sectionRowCount;
  const activeSectionColumn = activeSectionIndex % Math.max(1, sectionColumnCount);
  const activeSectionRow = Math.floor(activeSectionIndex / Math.max(1, sectionColumnCount));
  const sectionStartColumn = activeSectionColumn * sectionSize;
  const sectionStartRow = activeSectionRow * sectionSize;
  const sectionEndColumn = minecraftGrid
    ? Math.min(sectionStartColumn + sectionSize, minecraftGrid.columns)
    : 0;
  const sectionEndRow = minecraftGrid
    ? Math.min(sectionStartRow + sectionSize, minecraftGrid.rows)
    : 0;
  const activeSectionCells: Array<{
    cell: MinecraftCell;
    block: MinecraftBlock;
  }> = [];
  if (minecraftGrid) {
    for (let row = sectionStartRow; row < sectionEndRow; row++) {
      for (let column = sectionStartColumn; column < sectionEndColumn; column++) {
        const index = row * minecraftGrid.columns + column;
        const block =
          MINECRAFT_CANONICAL_BLOCKS.find(
            (candidate) => candidate.id === minecraftCellBlockIds[index],
          ) ?? MINECRAFT_CANONICAL_BLOCKS[0];
        activeSectionCells.push({
          cell: { column, row, index },
          block,
        });
      }
    }
  }
  const activeSectionCompleted = activeSectionCells.filter(({ cell }) =>
    completedCells.has(cell.index),
  ).length;
  const activeSectionIsComplete =
    activeSectionCells.length > 0 &&
    activeSectionCompleted === activeSectionCells.length;
  const activeSectionMaterials = materialsFromBlockIds(
    activeSectionCells.map(({ block }) => block.id),
  ).map((material) => ({ block: material, count: material.count }));
  const editedCellCount = minecraftCellBlockIds.reduce(
    (count, blockId, index) =>
      count + (blockId !== originalMinecraftCellBlockIds[index] ? 1 : 0),
    0,
  );

  function applyMinecraftCellIds(nextBlockIds: string[]) {
    const currentResult = minecraftResultRef.current;
    const previewBase = minecraftPreviewBaseRef.current;
    const fullCanvas = fullCanvasRef.current;
    if (!currentResult || !previewBase || !fullCanvas) return;
    const nextData = new Uint8ClampedArray(currentResult.data);
    nextBlockIds.forEach((blockId, index) => {
      const block =
        MINECRAFT_CANONICAL_BLOCKS.find((candidate) => candidate.id === blockId) ??
        MINECRAFT_CANONICAL_BLOCKS[0];
      const offset = index * 4;
      const color = blockColor(block, isMinecraftMapArt);
      nextData[offset] = color.r;
      nextData[offset + 1] = color.g;
      nextData[offset + 2] = color.b;
      nextData[offset + 3] = block.id === 'air' ? 0 : 255;
    });
    const nextResult = new ImageData(
      nextData,
      currentResult.width,
      currentResult.height,
    );
    minecraftResultRef.current = nextResult;
    const tinyCanvas = document.createElement('canvas');
    tinyCanvas.width = nextResult.width;
    tinyCanvas.height = nextResult.height;
    tinyCanvas.getContext('2d')?.putImageData(nextResult, 0, 0);
    const previewBaseCtx = previewBase.getContext('2d');
    const fullCtx = fullCanvas.getContext('2d');
    if (previewBaseCtx) {
      previewBaseCtx.imageSmoothingEnabled = false;
      previewBaseCtx.clearRect(0, 0, previewBase.width, previewBase.height);
      previewBaseCtx.drawImage(
        tinyCanvas,
        0,
        0,
        previewBase.width,
        previewBase.height,
      );
    }
    if (fullCtx) {
      fullCtx.imageSmoothingEnabled = false;
      fullCtx.clearRect(0, 0, fullCanvas.width, fullCanvas.height);
      fullCtx.drawImage(tinyCanvas, 0, 0, fullCanvas.width, fullCanvas.height);
    }
    setMinecraftMaterials(
      materialsFromBlockIds(
        isMinecraftMapArt ? mapExportBlockIds(nextBlockIds, minecraftGrid?.columns ?? 128) : nextBlockIds,
      ),
    );
    setMinecraftCellBlockIds(nextBlockIds);
  }

  function persistMinecraftEdits(blockIds: string[]) {
    if (!minecraftGrid || !sourceId) return;
    const editsKey = minecraftStateKey({
      prefix: MINECRAFT_EDITS_PREFIX,
      sourceId,
      mode,
      minecraftTool,
      edition,
      blockVersion,
      survivalOnly,
      gridWidth: minecraftGrid.columns,
      gridHeight: minecraftGrid.rows,
      crop,
      dither,
    });
    try {
      localStorage.setItem(
        editsKey,
        JSON.stringify({
          original: originalMinecraftCellBlockIds,
          edited: blockIds,
        }),
      );
    } catch (storageError) {
      if (
        storageError instanceof DOMException &&
        storageError.name === 'QuotaExceededError'
      ) {
        setError('Browser storage is full. Edits will remain until this tab closes.');
        return;
      }
      throw storageError;
    }
  }

  function commitMinecraftEdit(nextBlockIds: string[]) {
    const nextHistory = [
      ...editHistory.slice(0, editHistoryIndex + 1),
      nextBlockIds,
    ].slice(-50);
    setEditHistory(nextHistory);
    setEditHistoryIndex(nextHistory.length - 1);
    applyMinecraftCellIds(nextBlockIds);
    persistMinecraftEdits(nextBlockIds);
    const editKey = minecraftGrid
      ? minecraftStateKey({
          prefix: 'edited',
          sourceId,
          mode,
          minecraftTool,
          edition,
          blockVersion,
          survivalOnly,
          gridWidth: minecraftGrid.columns,
          gridHeight: minecraftGrid.rows,
          crop,
          dither,
        })
      : '';
    if (editKey && makerEditedRef.current !== editKey) {
      makerEditedRef.current = editKey;
      trackPixelEvent(PIXVAEL_EVENTS.makerEdited, {
        edited_cells: nextBlockIds.reduce(
          (count, blockId, index) =>
            count +
            (blockId !== originalMinecraftCellBlockIds[index] ? 1 : 0),
          0,
        ),
        edit_tool: makerTool,
      });
    }
  }

  function undoMinecraftEdit() {
    if (editHistoryIndex <= 0) return;
    const nextIndex = editHistoryIndex - 1;
    const previousBlockIds = editHistory[nextIndex];
    setEditHistoryIndex(nextIndex);
    applyMinecraftCellIds(previousBlockIds);
    persistMinecraftEdits(previousBlockIds);
  }

  function redoMinecraftEdit() {
    if (editHistoryIndex >= editHistory.length - 1) return;
    const nextIndex = editHistoryIndex + 1;
    const nextBlockIds = editHistory[nextIndex];
    setEditHistoryIndex(nextIndex);
    applyMinecraftCellIds(nextBlockIds);
    persistMinecraftEdits(nextBlockIds);
  }

  function resetMinecraftEdits() {
    if (originalMinecraftCellBlockIds.length === 0) return;
    commitMinecraftEdit([...originalMinecraftCellBlockIds]);
  }

  function editMakerCell(cell: MinecraftCell) {
    if (makerTool === 'build') {
      toggleCompletedCell(cell);
      return;
    }
    if (makerTool === 'pick') {
      setSelectedBlockId(minecraftCellBlockIds[cell.index]);
      setMakerTool('paint');
      return;
    }
    const nextBlockId =
      makerTool === 'restore'
        ? originalMinecraftCellBlockIds[cell.index]
        : selectedBlockId;
    if (!nextBlockId || nextBlockId === minecraftCellBlockIds[cell.index]) return;
    const nextBlockIds = [...minecraftCellBlockIds];
    nextBlockIds[cell.index] = nextBlockId;
    commitMinecraftEdit(nextBlockIds);
  }

  function toggleActiveSection() {
    setCompletedCells((currentCells) => {
      const nextCells = new Set(currentCells);
      for (const { cell } of activeSectionCells) {
        if (activeSectionIsComplete) nextCells.delete(cell.index);
        else nextCells.add(cell.index);
      }
      const progressKey = minecraftGrid
        ? minecraftStateKey({
            prefix: MINECRAFT_PROGRESS_PREFIX,
            sourceId,
            mode,
            minecraftTool,
            edition,
            blockVersion,
            survivalOnly,
            gridWidth: minecraftGrid.columns,
            gridHeight: minecraftGrid.rows,
            crop,
            dither,
          })
        : '';
      if (
        currentCells.size === 0 &&
        nextCells.size > 0 &&
        progressKey &&
        progressStartedRef.current !== progressKey
      ) {
        progressStartedRef.current = progressKey;
        trackPixelEvent(PIXVAEL_EVENTS.progressStarted, {
          progress_source: 'section',
          grid_columns: minecraftGrid?.columns,
          grid_rows: minecraftGrid?.rows,
          section_size: sectionSize,
        });
      }
      return nextCells;
    });
  }

  function goToNextIncompleteSection() {
    if (!minecraftGrid || sectionCount === 0) return;
    for (let step = 1; step <= sectionCount; step++) {
      const candidateIndex = (activeSectionIndex + step) % sectionCount;
      const candidateColumn = candidateIndex % sectionColumnCount;
      const candidateRow = Math.floor(candidateIndex / sectionColumnCount);
      let isComplete = true;
      for (
        let row = candidateRow * sectionSize;
        row < Math.min((candidateRow + 1) * sectionSize, minecraftGrid.rows);
        row++
      ) {
        for (
          let column = candidateColumn * sectionSize;
          column < Math.min((candidateColumn + 1) * sectionSize, minecraftGrid.columns);
          column++
        ) {
          if (!completedCells.has(row * minecraftGrid.columns + column)) {
            isComplete = false;
            break;
          }
        }
        if (!isComplete) break;
      }
      if (!isComplete) {
        setActiveSectionIndex(candidateIndex);
        return;
      }
    }
  }

  function downloadActiveSectionBlueprint() {
    if (!minecraftGrid || activeSectionCells.length === 0) return;
    downloadZoneBlueprintPng(
      {
        cells: activeSectionCells,
        mode: isMinecraftMapArt ? 'map_art' : 'pixel_art',
        startColumn: sectionStartColumn,
        startRow: sectionStartRow,
        endColumn: sectionEndColumn,
        endRow: sectionEndRow,
        activeSectionIndex,
      },
      `pixvael-zone-${activeSectionIndex + 1}.png`,
    );
    trackPixelEvent(PIXVAEL_EVENTS.blueprintExported, {
      export_type: 'zone_blueprint_png',
      grid_columns: minecraftGrid.columns,
      grid_rows: minecraftGrid.rows,
      section_size: sectionSize,
      zone_number: activeSectionIndex + 1,
    });
  }

  return (
    <div className="rounded-2xl border border-st-line bg-st-surface w-full" id="tool">
      <canvas ref={sourceCanvasRef} className="hidden" />

      <div className="flex flex-col gap-3 border-b border-st-line bg-st-sunken p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {isMinecraftMapArt
              ? '/ minecraft map art generator'
              : isMinecraftGenerator
              ? '/ minecraft pixel art generator'
              : isMinecraftMaker
              ? '/ minecraft block editor'
              : isMinecraftConverter
                ? '/ minecraft conversion lab'
                : isMinecraftMode
                  ? '/ minecraft build planner'
                  : '/ open tool'}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-st-ink">
            {isMinecraftMapArt
              ? 'Create a 128 × 128 Java map art plan with native exports.'
              : isMinecraftGenerator
              ? 'Generate from an image, edit any block, export a .schematic to paste in game.'
              : isMinecraftMaker
                ? 'Generate a base, repaint blocks, and export the finished blueprint.'
                : isMinecraftConverter
                  ? 'Compare four build sizes, then open the next tool with the winning plan.'
                  : isMinecraftMode
                    ? 'Set the build grid, count blocks, and keep the section plan moving.'
                    : 'Drop an image, tune the blocks, export PNG.'}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs sm:text-right">
          <span className="rounded-full border border-st-line bg-st-surface px-3 py-1.5 text-sm text-st-ink-2">local canvas</span>
          <span className="rounded-full border border-st-line bg-st-surface px-3 py-1.5 text-sm text-st-ink-2">no upload</span>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="m-4 border border-st-danger bg-st-danger-tint p-3 font-mono text-sm text-st-ink"
        >
          {error}
        </p>
      )}

      {!image ? (
        <div className="m-4">
          <div
            className={
              isMinecraftMode && !isMinecraftMapArt
                ? 'grid gap-4 lg:grid-cols-[minmax(0,1fr)_270px]'
                : ''
            }
          >
            <button
              type="button"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`st-well flex min-h-[320px] w-full cursor-pointer flex-col items-center justify-center border-2 border-dashed p-6 text-center transition-colors sm:p-8 ${
                isDragging
                  ? 'border-st-accent bg-st-accent-tint'
                  : 'border-st-line-strong hover:border-st-accent'
              }`}
            >
              <span
                className="mb-6 grid size-20 grid-cols-4 gap-1"
                aria-hidden="true"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i === 5 || i === 6 || i === 9 || i === 10
                        ? 'bg-st-accent'
                        : i % 3 === 0
                          ? 'bg-amber-500'
                          : 'bg-st-sunken'
                    }
                  />
                ))}
              </span>
              <span className="font-pixel text-lg leading-relaxed text-st-ink sm:text-2xl">
                {isMinecraftMapArt ? 'Choose an image for map art' : isMinecraftMode ? 'Choose a build image' : 'Upload image'}
              </span>
              <span className="mt-3 max-w-md text-sm leading-6 text-st-ink-2 sm:text-base">
                {isMinecraftMode
                  ? isMinecraftMapArt
                    ? 'Drop a clear JPG, PNG, or WebP. Pixvael crops it to a square 128 × 128 Java map canvas locally.'
                    : 'Drop a clear JPG, PNG, or WebP. Pixvael will map it to Minecraft blocks and build a material list locally.'
                  : 'Drop a JPG, PNG, or WebP here. The conversion runs in your browser, so the source image stays on your machine.'}
              </span>
              <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover mt-6 text-sm">Choose file</span>
            </button>

            {isMinecraftMode && !isMinecraftMapArt && (
              <div
                aria-label="Build settings"
                className="flex flex-col justify-between gap-4 border border-st-line bg-st-sunken p-4"
              >
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <label htmlFor="preupload-mc-width" className="uppercase text-st-ink">
                        Build width
                      </label>
                      <span className="text-st-accent-text">
                        {targetBlocksAcross} blocks
                      </span>
                    </div>
                    <input
                      id="preupload-mc-width"
                      type="range"
                      min={MINECRAFT_GRID_MIN}
                      max={MINECRAFT_GRID_MAX}
                      step={MINECRAFT_GRID_STEP}
                      value={targetBlocksAcross}
                      onChange={(event) => setTargetBlocksAcross(Number(event.target.value))}
                      className="st-range mt-2 w-full"
                    />
                    <div className="mt-2 grid grid-cols-3 gap-1.5 font-mono text-xs">
                      {MINECRAFT_WIDTH_PRESETS.map((width) => (
                        <button
                          key={width}
                          type="button"
                          aria-pressed={targetBlocksAcross === width}
                          onClick={() => setTargetBlocksAcross(width)}
                          className={`min-h-8 cursor-pointer border px-2 transition-colors ${
                            targetBlocksAcross === width
                              ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                              : 'border-st-line-strong bg-st-sunken text-st-ink-2 hover:border-st-accent hover:text-st-ink'
                          }`}
                        >
                          {width}w
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="uppercase text-st-ink">Block palette</span>
                      <span className="text-st-accent-text">
                        {versionBlocks.length} blocks
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-2">
                      <select
                        value={edition}
                        onChange={(event) => setEdition(event.target.value as 'java' | 'bedrock')}
                        aria-label="Minecraft edition"
                        className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none w-full px-2.5 py-1.5 text-xs"
                      >
                        <option value="java">Java Edition</option>
                        <option value="bedrock">Bedrock Edition</option>
                      </select>
                      <select
                        value={blockVersion}
                        onChange={(event) => {
                          if (isMinecraftVersionId(event.target.value)) {
                            setBlockVersion(event.target.value);
                          }
                        }}
                        aria-label="Filter blocks by Minecraft version"
                        className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none w-full px-2.5 py-1.5 text-xs"
                      >
                        {MINECRAFT_VERSIONS.map((version) => (
                          <option key={version.id} value={version.id}>
                            {version.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 border border-st-line bg-st-sunken p-2.5 text-xs">
                    <input
                      type="checkbox"
                      checked={survivalOnly}
                      onChange={(event) => setSurvivalOnly(event.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[var(--st-accent)]"
                    />
                    <span className="leading-5 text-st-ink-2">
                      <span className="block font-mono text-st-ink">
                        Survival blocks only
                      </span>
                      Wool, oak planks, stone &amp; sandstone ({survivalOnly ? versionBlocks.length : 19} easy-to-farm blocks).
                    </span>
                  </label>
                </div>

                <p className="border-t border-st-line pt-3 font-mono text-[11px] leading-5 text-st-ink-2">
                  Includes block-by-block editor, survival stacks &amp; native .litematic / .mcstructure / .schematic export.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 border border-st-line bg-st-sunken p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="uppercase text-st-accent-text">
                Try a template — click to load instantly
              </span>
              <span className="text-st-ink-2">
                No file needed · runs locally
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {CONVERTER_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSample(sample)}
                  className="group cursor-pointer overflow-hidden border border-st-line-strong bg-st-sunken text-left transition-colors hover:border-st-accent"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- 静态本地示例图 */}
                  <img
                    src={sample.thumb}
                    alt=""
                    aria-hidden="true"
                    width={160}
                    height={80}
                    decoding="async"
                    className="h-20 w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  <span className="block truncate px-2.5 py-2 font-mono text-xs text-st-ink group-hover:text-st-accent-text">
                    {sample.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`grid gap-4 p-4 ${
            isMinecraftMode
              ? ''
              : 'lg:grid-cols-[minmax(0,1fr)_340px]'
          }`}
        >
          <div className="rounded-2xl border border-st-line bg-st-surface overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-st-line bg-st-sunken px-4 py-3">
              <p className="font-mono text-xs uppercase text-st-ink-2">
                preview / {imageSize}
                {isRestoredImage ? ' / session restored' : ''}
              </p>
              <p
                className="font-mono text-xs text-st-accent-text"
                aria-live="polite"
              >
                {isRendering
                  ? 'rendering...'
                  : isMinecraftMode && minecraftGrid
                  ? `${minecraftGrid.columns} x ${minecraftGrid.rows} blocks`
                  : `${pixelSize}px blocks`}
              </p>
            </div>
            <div className="st-well flex min-h-[360px] flex-col items-center justify-center gap-3 p-3 sm:p-5">
              <canvas
                ref={previewCanvasRef}
                className={`block h-auto max-w-full border border-st-line-strong bg-st-sunken shadow-[0_0_0_1px_rgba(23,23,26,0.08)] ${
                  isMinecraftMode ? 'cursor-crosshair touch-none' : ''
                }`}
                style={{ imageRendering: 'pixelated' }}
                role={isMinecraftMode ? 'grid' : undefined}
                tabIndex={isMinecraftMode ? 0 : undefined}
                aria-label={
                  isMinecraftMode
                    ? 'Interactive Minecraft build grid. Use arrow keys to move and Enter or Space to mark a block complete.'
                    : undefined
                }
                aria-rowcount={isMinecraftMode ? minecraftGrid?.rows : undefined}
                aria-colcount={isMinecraftMode ? minecraftGrid?.columns : undefined}
                aria-describedby={isMinecraftMode ? 'minecraft-grid-status' : undefined}
                onPointerMove={
                  isMinecraftMode ? inspectMinecraftCell : undefined
                }
                onPointerLeave={
                  isMinecraftMode
                    ? () => {
                        setHoveredCell(null);
                        setHoveredBlock(null);
                      }
                    : undefined
                }
                onClick={
                  isMinecraftMode
                    ? (event) => toggleCompletedCell(cellFromPointer(event))
                    : undefined
                }
                onKeyDown={
                  isMinecraftMode ? navigateMinecraftGrid : undefined
                }
              />
              {isMinecraftMode && minecraftGrid && (
                <div className="grid w-full gap-2 border rounded-xl border-st-line bg-st-sunken p-3 font-mono text-xs sm:grid-cols-[1fr_auto] sm:items-center">
                  <p
                    id="minecraft-grid-status"
                    className="text-st-ink"
                    aria-live="polite"
                  >
                    {hoveredCell && hoveredBlock ? (
                      <>
                        <span className="text-st-accent-text">
                          X {hoveredCell.column + 1} / Y {hoveredCell.row + 1}
                        </span>{' '}
                        · {hoveredBlock.name} ·{' '}
                        {completedCells.has(hoveredCell.index) ? 'complete' : 'not built'}
                      </>
                    ) : (
                      'Hover, tap, or use arrow keys to inspect. Click, Enter, or Space marks a block complete.'
                    )}
                  </p>
                  <p className="text-st-ink-2">
                    {completedCells.size.toLocaleString()} /{' '}
                    {(minecraftGrid.columns * minecraftGrid.rows).toLocaleString()} complete
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="rounded-2xl border border-st-line bg-st-surface flex flex-col gap-5 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">controls</p>
              <p className="mt-2 text-sm leading-6 text-st-ink-2">
                {isMinecraftMapArt
                  ? 'Crop the square framing, inspect the Java map palette, then export the 128 × 128 flat footprint.'
                  : isMinecraftGenerator
                  ? 'Set the width and block version, repaint any cell that misses, then export the .schematic, blueprint, and material list.'
                  : isMinecraftMaker
                  ? 'Choose the canvas width, then repaint the cells that do not match the build you want.'
                  : isMinecraftConverter
                    ? 'Compare four generated sizes below, then open the maker if a result needs cleanup or the planner if it is ready.'
                  : isMinecraftMode
                  ? 'Choose the build width. Height, block colors, and material counts update automatically, and you can jump to the other Minecraft tools when needed.'
                  : 'Push the block size for chunkier art, then limit the palette for a stronger retro read.'}
              </p>
            </div>

            {isMinecraftMode ? (
              <>
                {isMinecraftMapArt ? (
                  <div className="border border-st-line bg-st-sunken p-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-sm text-st-ink">
                      <span>Map size</span>
                      <span className="text-st-accent-text">1 × 1</span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-st-ink-2">
                      Fixed 128 × 128 Java map canvas. Larger layouts are coming later.
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-1">
                      {(['2×1', '2×2', '3×3', '4×4'] as const).map((size) => (
                        <button
                          key={size}
                          type="button"
                          disabled
                          className="min-h-9 border border-st-line-strong px-1 font-mono text-[0.65rem] text-st-ink-2 opacity-50"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    <label className="mt-4 block">
                      <span className="flex items-center justify-between gap-3 font-mono text-xs text-st-ink">
                        <span>Crop zoom</span>
                        <span className="text-st-accent-text">{crop.zoom.toFixed(1)}×</span>
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={8}
                        step={0.1}
                        value={crop.zoom}
                        onChange={(event) => setCrop((current) => ({ ...current, zoom: Number(event.target.value) }))}
                        className="st-range mt-2 w-full"
                      />
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <label className="font-mono text-xs text-st-ink-2">
                        X offset
                        <input
                          type="range"
                          min={-1}
                          max={1}
                          step={0.05}
                          value={crop.offsetX}
                          onChange={(event) => setCrop((current) => ({ ...current, offsetX: Number(event.target.value) }))}
                          className="st-range mt-2 w-full"
                        />
                      </label>
                      <label className="font-mono text-xs text-st-ink-2">
                        Y offset
                        <input
                          type="range"
                          min={-1}
                          max={1}
                          step={0.05}
                          value={crop.offsetY}
                          onChange={(event) => setCrop((current) => ({ ...current, offsetY: Number(event.target.value) }))}
                          className="st-range mt-2 w-full"
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCrop(DEFAULT_CROP)}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent mt-3 w-full text-xs"
                    >
                      Reset crop
                    </button>
                  </div>
                ) : (
                  <label className="block">
                    <span className="flex items-center justify-between gap-4 font-mono text-sm text-st-ink">
                      <span>Build width</span>
                      <span className="text-st-accent-text">
                        {targetBlocksAcross} blocks
                      </span>
                    </span>
                    <input
                      type="range"
                      min={MINECRAFT_GRID_MIN}
                      max={MINECRAFT_GRID_MAX}
                      step={MINECRAFT_GRID_STEP}
                      value={targetBlocksAcross}
                      onChange={(event) =>
                        setTargetBlocksAcross(Number(event.target.value))
                      }
                      className="st-range mt-3 w-full"
                    />
                    <div className="mt-2 flex justify-between font-mono text-[0.65rem] text-st-ink-2">
                      <span>16</span>
                      <span>64</span>
                      <span>128</span>
                    </div>
                  </label>
                )}

                <div className="border border-st-line bg-st-sunken p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-sm text-st-ink">
                      Block palette
                    </p>
                    <div className="flex gap-2">
                      <select
                        value={edition}
                        onChange={(event) => setEdition(event.target.value as 'java' | 'bedrock')}
                        aria-label="Minecraft edition"
                        className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none px-2 py-1.5 text-xs"
                      >
                        <option value="java">Java Edition</option>
                        <option value="bedrock" disabled={isMinecraftMapArt}>Bedrock Edition</option>
                      </select>
                      <select
                        value={blockVersion}
                        onChange={(event) => {
                          if (isMinecraftVersionId(event.target.value)) {
                            setBlockVersion(event.target.value);
                          }
                        }}
                        aria-label="Filter blocks by Minecraft version"
                        className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none px-2 py-1.5 text-xs"
                      >
                        {MINECRAFT_VERSIONS.map((version) => (
                          <option key={version.id} value={version.id}>
                            {version.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-st-ink-2">
                    {isMinecraftMapArt
                      ? 'Java map palette: wool and terracotta colors with a fixed flat-map canvas.'
                      : survivalOnly
                        ? `${versionBlocks.length} easy survival blocks (wool, oak planks, stone, sandstone).`
                        : `${versionBlocks.length} wool, terracotta, concrete, and stone colors. Older versions keep every color buildable by shifting to wool and terracotta.`}
                  </p>
                  {!isMinecraftMapArt && (
                    <label className="mt-3 flex cursor-pointer items-center gap-2.5 border-t border-st-line pt-2.5 text-xs text-st-ink-2">
                      <input
                        type="checkbox"
                        checked={survivalOnly}
                        onChange={(event) => setSurvivalOnly(event.target.checked)}
                        className="h-4 w-4 accent-[var(--st-accent)]"
                      />
                      <span>
                        <strong className="font-mono text-st-ink">
                          Survival blocks only
                        </strong>{' '}
                        (skip concrete, terracotta &amp; deepslate)
                      </span>
                    </label>
                  )}
                  <div
                    className="mt-3 flex gap-1"
                    aria-label={currentPalette.name}
                  >
                    {currentPalettePreview.map((color) => (
                      <span
                        key={color}
                        className="h-7 flex-1 border border-black"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                </div>

                <label className="flex items-start gap-3 border border-st-line bg-st-sunken p-3">
                  <input
                    type="checkbox"
                    checked={showGrid}
                    onChange={(event) => setShowGrid(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-[var(--st-accent)]"
                  />
                  <span className="text-sm leading-6 text-st-ink-2">
                    <span className="block font-mono text-st-ink">
                      Show build grid
                    </span>
                    Every eighth line is brighter for easier counting.
                  </span>
                </label>

                {minecraftGrid && (
                  <div className="border border-st-line bg-st-sunken p-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span>
                        <span className="block font-mono text-sm text-st-ink">
                          Build section
                        </span>
                        <span className="mt-1 block text-xs text-st-ink-2">
                          Zone {activeSectionIndex + 1} of {sectionCount} · X{' '}
                          {activeSectionColumn * sectionSize + 1}–
                          {Math.min((activeSectionColumn + 1) * sectionSize, minecraftGrid.columns)} · Y{' '}
                          {activeSectionRow * sectionSize + 1}–
                          {Math.min((activeSectionRow + 1) * sectionSize, minecraftGrid.rows)}
                        </span>
                      </span>
                      <div className="flex border border-st-line-strong font-mono text-xs">
                        {([8, 16] as const).map((size) => (
                          <button
                            key={size}
                            type="button"
                            aria-pressed={sectionSize === size}
                            onClick={() => {
                              setSectionSize(size);
                              setActiveSectionIndex(0);
                            }}
                            className={`min-h-9 px-3 ${
                              sectionSize === size
                                ? 'bg-st-accent text-white'
                                : 'text-st-ink-2 hover:text-st-ink'
                            }`}
                          >
                            {size}×{size}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-[44px_1fr_44px] items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous build section"
                        disabled={activeSectionIndex === 0}
                        onClick={() => setActiveSectionIndex((index) => Math.max(0, index - 1))}
                        className="min-h-10 border border-st-line-strong font-mono text-st-ink hover:border-st-accent disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        ←
                      </button>
                      <div className="h-2 overflow-hidden rounded-full bg-st-line">
                        <div
                          className="h-full bg-amber-500 transition-[width]"
                          style={{ width: `${sectionCount > 0 ? ((activeSectionIndex + 1) / sectionCount) * 100 : 0}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        aria-label="Next build section"
                        disabled={activeSectionIndex >= sectionCount - 1}
                        onClick={() =>
                          setActiveSectionIndex((index) => Math.min(sectionCount - 1, index + 1))
                        }
                        className="min-h-10 border border-st-line-strong font-mono text-st-ink hover:border-st-accent disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        →
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 border border-st-line bg-st-sunken p-3">
                  <span className="text-sm leading-5 text-st-ink-2">
                    <span className="block font-mono text-st-ink">
                      Build progress
                    </span>
                    Saved locally for this image and grid size.
                  </span>
                  <button
                    type="button"
                    onClick={() => setCompletedCells(new Set())}
                    disabled={completedCells.size === 0}
                    className="shrink-0 border border-st-line-strong px-3 py-2 font-mono text-xs text-st-ink transition-colors hover:border-st-accent hover:text-st-accent-text disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Clear
                  </button>
                </div>
              </>
            ) : (
              <>
                <label className="block">
                  <span className="flex items-center justify-between gap-4 font-mono text-sm text-st-ink">
                    <span>Block size</span>
                    <span className="text-st-accent-text">{pixelSize}px</span>
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={32}
                    value={pixelSize}
                    onChange={(e) => setPixelSize(Number(e.target.value))}
                    className="st-range mt-3 w-full"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-sm text-st-ink">
                    Palette
                  </span>
                  <select
                    value={paletteId}
                    onChange={(e) => setPaletteId(e.target.value)}
                    className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none mt-3 w-full px-3 py-3"
                  >
                    {PALETTES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <div
                    className="mt-3 flex gap-1"
                    aria-label={currentPalette.name}
                  >
                    {currentPalettePreview.map((color) => (
                      <span
                        key={color}
                        className="h-7 flex-1 border border-black"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                </label>

                <label className="flex items-start gap-3 border border-st-line bg-st-sunken p-3">
                  <input
                    type="checkbox"
                    checked={dither}
                    onChange={(e) => setDither(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[var(--st-accent)]"
                  />
                  <span className="text-sm leading-6 text-st-ink-2">
                    <span className="block font-mono text-st-ink">
                      Floyd-Steinberg dithering
                    </span>
                    Best with limited palettes when flat color feels muddy.
                  </span>
                </label>
              </>
            )}

            <div className="mt-auto grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isRendering}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover text-sm disabled:cursor-wait disabled:opacity-50"
              >
                Download PNG
              </button>
              {isMinecraftMode && (
                <>
                  <button
                    type="button"
                    onClick={handleBlueprintDownload}
                    disabled={isRendering}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover text-sm disabled:cursor-wait disabled:opacity-50"
                  >
                    Download blueprint PNG
                  </button>
                  <button
                    type="button"
                    onClick={handleMaterialsDownload}
                    disabled={isRendering}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-sm disabled:cursor-wait disabled:opacity-50"
                  >
                    Download materials CSV
                  </button>
                  <div className="border border-st-line bg-st-sunken p-3 sm:col-span-2 lg:col-span-1">
                    <p className="font-mono text-sm text-st-ink">
                      Export .schematic
                    </p>
                    <p className="mt-1 text-xs leading-5 text-st-ink-2">
                      Paste with WorldEdit, or convert in Litematica.
                    </p>
                    <div className="mt-2 grid grid-cols-2 border border-st-line-strong font-mono text-xs">
                      {(
                        [
                          { id: 'vertical', label: 'Vertical mural' },
                          { id: 'flat', label: 'Flat map art' },
                        ] as const
                      ).map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          disabled={isMinecraftMapArt}
                          aria-pressed={schematicOrientation === option.id}
                          onClick={() => setSchematicOrientation(option.id)}
                          className={`min-h-9 px-2 ${
                            schematicOrientation === option.id
                              ? 'bg-st-accent text-white'
                              : 'text-st-ink-2 hover:text-st-ink'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleSchematicDownload}
                      disabled={isRendering}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover mt-2 w-full text-sm disabled:cursor-wait disabled:opacity-50"
                    >
                      Download .schematic
                    </button>
                    <button
                      type="button"
                      onClick={handleLitematicDownload}
                      disabled={isRendering}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover mt-2 w-full text-sm disabled:cursor-wait disabled:opacity-50"
                    >
                      Download .litematic
                    </button>
                    {!isMinecraftMapArt && (
                      <button
                        type="button"
                        onClick={handleMcstructureDownload}
                        disabled={isRendering || edition !== 'bedrock'}
                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent mt-2 w-full text-sm disabled:cursor-wait disabled:opacity-50"
                      >
                        Download .mcstructure (Bedrock)
                      </button>
                    )}
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-sm"
              >
                New image
              </button>
            </div>

            {isMinecraftMode && (
              <div className="border border-st-line bg-st-sunken p-3">
                <p className="font-mono text-sm text-st-ink">
                  Project
                </p>
                <p className="mt-1 text-xs leading-5 text-st-ink-2">
                  Save the source image, edits, and build progress to a file,
                  then reopen it here any time.
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleProjectSave}
                    disabled={isRendering || !minecraftGrid}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-xs disabled:cursor-wait disabled:opacity-50"
                  >
                    Save project
                  </button>
                  <button
                    type="button"
                    onClick={() => projectInputRef.current?.click()}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-xs"
                  >
                    Open project
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {image && isMinecraftConverter && (
        <section className="border-t border-st-line bg-st-sunken p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">conversion lab</p>
              <h3 className="mt-2 text-xl font-bold text-st-ink">
                Compare build size before committing
              </h3>
            </div>
            <p className="font-mono text-xs text-st-ink-2">
              Four variants · one source image
            </p>
          </div>
          {converterPreviews.length === 0 ? (
            <div className="mt-4 border border-st-line bg-st-sunken p-8 text-center font-mono text-sm text-st-accent-text">
              Generating comparison variants...
            </div>
          ) : (
            <>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {converterPreviews.map((preview) => {
                const selected = targetBlocksAcross === preview.width;
                const label =
                  preview.width <= 24
                    ? 'Icon'
                    : preview.width <= 32
                      ? 'Compact'
                      : preview.width <= 48
                        ? 'Standard'
                        : 'Detailed';
                return (
                  <button
                    type="button"
                    key={preview.width}
                    aria-pressed={selected}
                    onClick={() => setTargetBlocksAcross(preview.width)}
                    className={`min-w-0 border p-3 text-left transition-colors ${
                      selected
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-st-line bg-st-sunken hover:border-st-accent'
                    }`}
                  >
                    <span
                      className="block aspect-[4/3] w-full rounded-lg border border-st-line bg-st-sunken bg-contain bg-center bg-no-repeat [image-rendering:pixelated]"
                      style={{ backgroundImage: `url(${preview.imageUrl})` }}
                      role="img"
                      aria-label={`${label} ${preview.width} by ${preview.height} block preview`}
                    />
                    <span className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm text-st-ink">
                        {label}
                      </span>
                      <span className="font-mono text-xs text-st-accent-text">
                        {preview.width}×{preview.height}
                      </span>
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-st-ink-2">
                      {preview.totalBlocks.toLocaleString()} blocks ·{' '}
                      {preview.materialCount} materials
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-st-line pt-4">
              <p className="w-full font-mono text-xs text-st-ink-2">
                Selected plan: {targetBlocksAcross} blocks — open it in the next
                tool (your source image carries over in this browser tab).
              </p>
              <a
                href={`/minecraft-pixel-art?width=${targetBlocksAcross}`}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover text-sm"
              >
                Open in build planner
              </a>
              <a
                href={`/minecraft-pixel-art-generator?width=${targetBlocksAcross}`}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover text-sm"
              >
                Refine blocks in generator
              </a>
            </div>
            </>
          )}
        </section>
      )}

      {image && isMinecraftMode && minecraftGrid && activeSectionCells.length > 0 && (
        <section className="border-t border-st-line bg-st-sunken p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
                {supportsBlockEditor ? 'block editor' : 'section build mode'}
              </p>
              <h3 className="mt-2 text-xl font-bold text-st-ink">
                Zone {activeSectionIndex + 1} · X {sectionStartColumn + 1}–{sectionEndColumn} · Y{' '}
                {sectionStartRow + 1}–{sectionEndRow}
              </h3>
            </div>
            <p className="font-mono text-sm text-st-accent-text">
              {activeSectionCompleted} / {activeSectionCells.length} built
            </p>
          </div>

          {supportsBlockEditor && (
            <div className="mt-4 border border-st-line bg-st-sunken p-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-st-ink">
                    Editor tools
                  </p>
                  <p className="mt-1 text-xs text-st-ink-2">
                    Paint replaces a block. Pick samples a cell. Restore returns it to the generated color.
                  </p>
                </div>
                <div className="text-right font-mono text-xs">
                  <p className="text-st-accent-text">
                    {minecraftEditorBlocks.find((block) => block.id === selectedBlockId)?.name}
                  </p>
                  <p className="mt-1 text-st-ink-2">
                    {editedCellCount} edited · saved locally
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
                <div className="grid grid-cols-4 border-l border-t border-st-line-strong">
                  {(['paint', 'pick', 'restore', 'build'] as const).map((tool) => (
                    <button
                      type="button"
                      key={tool}
                      aria-pressed={makerTool === tool}
                      onClick={() => setMakerTool(tool)}
                      className={`min-h-10 border-b border-r border-st-line-strong px-3 font-mono text-xs capitalize ${
                        makerTool === tool
                          ? 'bg-st-accent text-white'
                          : 'text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 border-l border-t border-st-line-strong">
                  <button
                    type="button"
                    onClick={undoMinecraftEdit}
                    disabled={editHistoryIndex <= 0}
                    className="min-h-10 border-b border-r border-st-line-strong px-3 font-mono text-xs text-st-ink disabled:opacity-35"
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={redoMinecraftEdit}
                    disabled={editHistoryIndex >= editHistory.length - 1}
                    className="min-h-10 border-b border-r border-st-line-strong px-3 font-mono text-xs text-st-ink disabled:opacity-35"
                  >
                    Redo
                  </button>
                  <button
                    type="button"
                    onClick={resetMinecraftEdits}
                    disabled={editedCellCount === 0}
                    className="min-h-10 border-b border-r border-st-line-strong px-3 font-mono text-xs text-st-ink disabled:opacity-35"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1 sm:[grid-template-columns:repeat(26,minmax(0,1fr))]" aria-label="Minecraft block paint palette">
                    {minecraftEditorBlocks.map((block) => (
                  <button
                    type="button"
                    key={block.id}
                    aria-label={`Paint with ${block.name}`}
                    aria-pressed={selectedBlockId === block.id}
                    title={block.name}
                    onClick={() => {
                      setSelectedBlockId(block.id);
                      setMakerTool('paint');
                    }}
                    className={`aspect-square min-h-7 border ${
                      selectedBlockId === block.id
                        ? 'border-white ring-2 ring-st-accent'
                        : 'border-black'
                    }`}
                    style={{ background: rgbValue(blockColor(block, isMinecraftMapArt)) }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="overflow-x-auto border border-st-line bg-st-sunken p-3">
              <div
                className="mx-auto grid w-max border-l border-t border-black"
                aria-label={`Zone ${activeSectionIndex + 1} enlarged build grid`}
                style={{
                  gridTemplateColumns: `repeat(${sectionEndColumn - sectionStartColumn}, 40px)`,
                }}
              >
                {activeSectionCells.map(({ cell, block }) => {
                  const isComplete = completedCells.has(cell.index);
                  return (
                    <button
                      type="button"
                      key={cell.index}
                      aria-label={`X ${cell.column + 1}, Y ${cell.row + 1}, ${block.name}, ${isComplete ? 'complete' : 'not built'}`}
                      aria-pressed={isComplete}
                      title={`X ${cell.column + 1} / Y ${cell.row + 1} · ${block.name}`}
                      onClick={() =>
                        supportsBlockEditor
                          ? editMakerCell(cell)
                          : toggleCompletedCell(cell)
                      }
                      className="relative size-10 border-b border-r border-black focus:z-10 focus:outline-2 focus:outline-white"
                      style={{ background: rgbValue(blockColor(block, isMinecraftMapArt)) }}
                    >
                      {isComplete && (
                        <span className="absolute inset-0 grid place-items-center bg-st-accent/70 font-mono text-sm font-bold text-white">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="border border-st-line bg-st-sunken p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-sm text-st-ink">
                  Zone materials
                </p>
                <span className="font-mono text-xs text-st-ink-2">
                  {activeSectionCells.length} blocks
                </span>
              </div>
              <div className="mt-3 grid max-h-64 overflow-y-auto border-l border-t border-st-line">
                {activeSectionMaterials.map(({ block, count }) => (
                  <div
                    key={block.id}
                    className="flex items-center gap-3 border-b border-r border-st-line p-2"
                  >
                    <span
                      className="size-6 shrink-0 border border-black"
                      style={{ background: rgbValue(blockColor(block, isMinecraftMapArt)) }}
                    />
                    <span className="min-w-0 flex-1 truncate text-xs text-st-ink-2">
                      {block.name}
                    </span>
                    <span className="font-mono text-sm text-st-ink">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid gap-2">
                <button
                  type="button"
                  onClick={toggleActiveSection}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover text-xs"
                >
                  {activeSectionIsComplete ? 'Undo section' : 'Complete section'}
                </button>
                <button
                  type="button"
                  onClick={goToNextIncompleteSection}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-xs"
                >
                  Next unfinished zone
                </button>
                <button
                  type="button"
                  onClick={downloadActiveSectionBlueprint}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-accent text-xs"
                >
                  Download this zone
                </button>
              </div>
            </aside>
          </div>
        </section>
      )}

      {image && isMinecraftMode && minecraftGrid && (
        <section className="border-t border-st-line bg-st-sunken p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">material list</p>
              <h3 className="mt-2 text-xl font-bold text-st-ink">
                {isMinecraftMapArt
                  ? '1 × 1 map · 128 × 128 pixels'
                  : `${minecraftGrid.columns} x ${minecraftGrid.rows} grid`}
              </h3>
            </div>
            <p className="font-mono text-sm text-st-accent-text">
              {minecraftBlockTotal.toLocaleString()} blocks
            </p>
          </div>
          {mapStats && (
            <div className="mt-3 grid gap-2 border border-st-line bg-st-sunken p-3 font-mono text-xs text-st-ink-2 sm:grid-cols-2 lg:grid-cols-3">
              <span>map size 1 × 1</span>
              <span>Artwork Pixels {mapStats.artworkWidth} × {mapStats.artworkHeight}</span>
              <span>Build Footprint {mapStats.footprintWidth} × {mapStats.footprintHeight}</span>
              <span>Non-Air Blocks {minecraftBlockTotal.toLocaleString()}</span>
              <span>Total Positions {mapStats.totalPositions.toLocaleString()}</span>
              <span>unique materials {minecraftMaterials.length}</span>
              <span>estimated stacks {minecraftEstimatedStacks.toLocaleString()}</span>
            </div>
          )}
          {!mapStats && (
            <div className="mt-3 grid gap-2 border border-st-line bg-st-sunken p-3 font-mono text-xs text-st-ink-2 sm:grid-cols-2 lg:grid-cols-5">
              <span>Artwork Pixels {minecraftGrid.columns} × {minecraftGrid.rows}</span>
              <span>Build Footprint {minecraftGrid.columns} × {minecraftGrid.rows}</span>
              <span>Non-Air Blocks {minecraftBlockTotal.toLocaleString()}</span>
              <span>Unique Materials {minecraftMaterials.length}</span>
              <span>Estimated Stacks {minecraftEstimatedStacks.toLocaleString()}</span>
            </div>
          )}
          <div className="mt-4 grid border-l border-t border-st-line sm:grid-cols-2 lg:grid-cols-4">
            {minecraftMaterials.map((material) => (
              <div
                key={material.id}
                className="flex min-w-0 items-center gap-3 border-b border-r border-st-line p-3"
              >
                <span
                  className="size-7 shrink-0 border border-black"
                  style={{ background: rgbValue(blockColor(material, isMinecraftMapArt)) }}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs text-st-ink-2">
                    {material.name}
                  </span>
                  <span className="mt-1 block font-mono text-sm text-st-ink">
                    {material.count.toLocaleString()}
                    {material.count >= 64 && (
                      <span className="ml-1.5 text-[11px] text-st-ink-2">
                        ({formatMinecraftStacks(material.count)})
                      </span>
                    )}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {image ? (
        <div className="grid gap-3 border-t border-st-line bg-st-sunken p-4 text-sm text-st-ink-2 md:grid-cols-3">
          <p>
            <span className="font-mono text-st-accent-text">01</span>{' '}
            {isMinecraftMode
              ? isMinecraftMapArt
                ? 'Square crop and map palette update the 128 × 128 canvas.'
                : 'Grid dimensions update with build width.'
              : 'Grid preview updates instantly.'}
          </p>
          <p>
            <span className="font-mono text-st-accent-text">02</span>{' '}
            {isMinecraftMode
              ? isMinecraftMapArt
                ? 'Native exports use the same 128 × 128 flat footprint.'
                : 'PNG and material CSV are ready to export.'
              : 'PNG export keeps hard pixel edges.'}
          </p>
          <p>
            <span className="font-mono text-st-accent-text">03</span> Image
            processing stays on this device.
          </p>
        </div>
      ) : (
        <div className="border-t border-st-line bg-st-sunken p-4">
          <div className="grid gap-3 text-sm text-st-ink-2 md:grid-cols-3">
            <p>
              <span className="font-mono text-st-accent-text">input</span>{' '}
              JPG, PNG, WebP
            </p>
            <p>
              <span className="font-mono text-st-accent-text">output</span>{' '}
              crisp PNG
            </p>
            <p>
              <span className="font-mono text-st-accent-text">privacy</span>{' '}
              local image processing
            </p>
          </div>
        </div>
      )}

      <input
        id={inputId}
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) handleFile(file);
        }}
      />

      <input
        ref={projectInputRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        aria-label="Open a Pixvael project file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void handleProjectOpen(file);
        }}
      />
    </div>
  );
}
