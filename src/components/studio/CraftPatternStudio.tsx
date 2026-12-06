'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PERLER_BEAD_PALETTE,
  buildMaterialsCsv,
  extractDominantColors,
  generateCrochetRowInstructions,
  mapRgbaToPatternGrid,
  summarizeMaterials,
  type PatternGrid,
} from '@/lib/craft-patterns';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { decodeTemplateToPerlerBoard, isTemplateId } from '@/lib/templates';
import { CRAFT_STUDIO_COPY } from '@/lib/tool-i18n';

type CraftMode = 'crochet' | 'perler';

const PERLER_PRESETS = [
  { id: '1x1', label: '1×1 Board (29×29)', width: 29, height: 29 },
  { id: '2x1', label: '2×1 Boards (58×29)', width: 58, height: 29 },
  { id: '2x2', label: '2×2 Boards (58×58)', width: 58, height: 58 },
  { id: '3x3', label: '3×3 Boards (87×87)', width: 87, height: 87 },
] as const;

type SourceImageBuffer = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
};

function buildSampleBuffer(mode: CraftMode): SourceImageBuffer {
  const size = 64;
  const rgba = new Uint8ClampedArray(size * size * 4);
  const setPx = (x: number, y: number, r: number, g: number, b: number, a = 255) => {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    const i = (y * size + x) * 4;
    rgba[i] = r;
    rgba[i + 1] = g;
    rgba[i + 2] = b;
    rgba[i + 3] = a;
  };

  if (mode === 'perler') {
    // Clean pixel heart with transparent background
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = (x - 31.5) / 22;
        const ny = (33 - y) / 22;
        const eq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3);
        if (eq <= 0.12) {
          if (eq > -0.18) {
            setPx(x, y, 24, 25, 29); // Black outline
          } else if (x >= 18 && x <= 25 && y >= 18 && y <= 24) {
            setPx(x, y, 244, 245, 242); // Specular highlight
          } else if (x >= 15 && x <= 27 && y >= 16 && y <= 27) {
            setPx(x, y, 243, 162, 190); // Pink shine
          } else {
            setPx(x, y, 199, 36, 43); // Red heart fill
          }
        }
      }
    }
    return { width: size, height: size, rgba };
  }

  // Crochet tapestry sample: warm sunset mountain wall-hanging motif
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Sky cream
      setPx(x, y, 242, 232, 213);
      // Terracotta sun
      const dx = x - 32;
      const dy = y - 22;
      if (dx * dx + dy * dy <= 144) setPx(x, y, 224, 122, 95);
      // Left mountain
      const leftPeak = 26 + Math.abs(x - 20) * 1.15;
      if (y >= leftPeak && y < 52) setPx(x, y, 61, 64, 91);
      // Right mountain
      const rightPeak = 22 + Math.abs(x - 46) * 1.15;
      if (y >= rightPeak && y < 52) setPx(x, y, 42, 111, 104);
      // Sage meadow foreground
      if (y >= 52) setPx(x, y, 129, 178, 154);
    }
  }
  return { width: size, height: size, rgba };
}

function resampleBuffer(
  src: SourceImageBuffer,
  width: number,
  height: number,
  fitContain: boolean,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(width * height * 4);
  let scaleX = src.width / width;
  let scaleY = src.height / height;
  let offsetX = 0;
  let offsetY = 0;

  if (fitContain) {
    const scale = Math.min(width / src.width, height / src.height);
    const dw = Math.max(1, Math.round(src.width * scale));
    const dh = Math.max(1, Math.round(src.height * scale));
    offsetX = Math.floor((width - dw) / 2);
    offsetY = Math.floor((height - dh) / 2);
    scaleX = src.width / dw;
    scaleY = src.height / dh;

    for (let y = 0; y < dh; y++) {
      for (let x = 0; x < dw; x++) {
        const sx = Math.min(src.width - 1, Math.floor((x + 0.5) * scaleX));
        const sy = Math.min(src.height - 1, Math.floor((y + 0.5) * scaleY));
        const si = (sy * src.width + sx) * 4;
        const di = ((y + offsetY) * width + (x + offsetX)) * 4;
        out[di] = src.rgba[si];
        out[di + 1] = src.rgba[si + 1];
        out[di + 2] = src.rgba[si + 2];
        out[di + 3] = src.rgba[si + 3];
      }
    }
    return out;
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const sx = Math.min(src.width - 1, Math.floor((x + 0.5) * scaleX));
      const sy = Math.min(src.height - 1, Math.floor((y + 0.5) * scaleY));
      const si = (sy * src.width + sx) * 4;
      const di = (y * width + x) * 4;
      out[di] = src.rgba[si];
      out[di + 1] = src.rgba[si + 1];
      out[di + 2] = src.rgba[si + 2];
      out[di + 3] = src.rgba[si + 3];
    }
  }
  return out;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CraftPatternStudio({
  mode,
  locale = 'en',
}: {
  mode: CraftMode;
  locale?: Locale;
}) {
  const isPerler = mode === 'perler';
  const copy = CRAFT_STUDIO_COPY[locale] ?? CRAFT_STUDIO_COPY.en;

  const [sourceBuffer, setSourceBuffer] = useState<SourceImageBuffer>(() =>
    buildSampleBuffer(mode),
  );
  const [sourceName, setSourceName] = useState<string>(
    isPerler ? 'sample-heart.png' : 'sample-mountain-tapestry.png',
  );
  const [targetWidth, setTargetWidth] = useState<number>(isPerler ? 29 : 40);
  const [targetHeight, setTargetHeight] = useState<number>(isPerler ? 29 : 40);
  const [lockAspect, setLockAspect] = useState<boolean>(!isPerler);
  const [perlerPreset, setPerlerPreset] = useState<string>('1x1');
  const [maxColors, setMaxColors] = useState<number>(isPerler ? 10 : 5);
  const [dither, setDither] = useState<boolean>(false);
  const [stitchRatio, setStitchRatio] = useState<'square' | 'tall'>('square');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showNumbers, setShowNumbers] = useState<boolean>(true);
  const [activeBrush, setActiveBrush] = useState<number>(0);
  const [editOverlay, setEditOverlay] = useState<{ key: string; cells: Int16Array } | null>(null);
  const [copyStatus, setCopyStatus] = useState<string>('');
  const [showAllRows, setShowAllRows] = useState<boolean>(false);
  const [loadedTemplateId, setLoadedTemplateId] = useState<string | null>(null);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 客户端读取 URL ?template= 参数：按 1:1 无损居中铺入 29×29 拼豆板。
  useEffect(() => {
    if (!isPerler) return;
    const tpl = new URLSearchParams(window.location.search).get('template');
    if (!tpl || !isTemplateId(tpl)) return;
    const board = decodeTemplateToPerlerBoard(tpl, 29, 29);
    if (!board) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount 后仅一次的 URL 参数模板载入
    setSourceBuffer(board);
    setSourceName(`template-${tpl}.png`);
    setPerlerPreset('1x1');
    setTargetWidth(29);
    setTargetHeight(29);
    setEditOverlay(null);
    setLoadedTemplateId(tpl);
  }, [isPerler]);

  const configKey = `${sourceName}|${sourceBuffer.width}x${sourceBuffer.height}|${targetWidth}|${targetHeight}|${lockAspect}|${perlerPreset}|${maxColors}|${dither}|${stitchRatio}`;

  const baseGrid = useMemo<PatternGrid>(() => {
    let width = targetWidth;
    let height = targetHeight;
    if (isPerler && perlerPreset !== 'custom') {
      const found = PERLER_PRESETS.find((p) => p.id === perlerPreset);
      if (found) {
        width = found.width;
        height = found.height;
      }
    } else if (lockAspect) {
      const ratio = sourceBuffer.height / Math.max(1, sourceBuffer.width);
      const stitchFactor = mode === 'crochet' && stitchRatio === 'tall' ? 0.85 : 1;
      height = Math.max(8, Math.min(140, Math.round(width * ratio * stitchFactor)));
    }

    const rgba = resampleBuffer(sourceBuffer, width, height, isPerler && perlerPreset !== 'custom');
    const palette = isPerler
      ? PERLER_BEAD_PALETTE
      : extractDominantColors(rgba, maxColors, 128);

    return mapRgbaToPatternGrid({
      rgba,
      width,
      height,
      palette,
      maxColors: isPerler ? maxColors : undefined,
      dither,
      allowTransparent: isPerler,
    });
  }, [sourceBuffer, targetWidth, targetHeight, lockAspect, perlerPreset, maxColors, dither, stitchRatio, isPerler, mode]);

  const grid = useMemo<PatternGrid>(() => {
    if (editOverlay && editOverlay.key === configKey) {
      return { ...baseGrid, cells: editOverlay.cells };
    }
    return baseGrid;
  }, [baseGrid, editOverlay, configKey]);

  const safeBrush = activeBrush >= grid.palette.length ? 0 : activeBrush;

  const summary = useMemo(
    () => (grid ? summarizeMaterials(grid, mode) : { rows: [], totalFilled: 0 }),
    [grid, mode],
  );

  const crochetRows = useMemo(
    () => (grid && mode === 'crochet' ? generateCrochetRowInstructions(grid) : []),
    [grid, mode],
  );

  // Render interactive preview canvas
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !grid) return;
    const cellPx = Math.max(8, Math.min(20, Math.floor(620 / Math.max(grid.width, grid.height))));
    const marginLeft = showNumbers ? 34 : 8;
    const marginBottom = showNumbers ? 26 : 8;
    const marginTop = 10;
    const marginRight = 10;

    canvas.width = marginLeft + grid.width * cellPx + marginRight;
    canvas.height = marginTop + grid.height * cellPx + marginBottom;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw cells
    for (let y = 0; y < grid.height; y++) {
      for (let x = 0; x < grid.width; x++) {
        const px = marginLeft + x * cellPx;
        const py = marginTop + y * cellPx;
        const idx = grid.cells[y * grid.width + x];

        if (idx < 0) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#f4f4f6' : '#e9eaee';
          ctx.fillRect(px, py, cellPx, cellPx);
          continue;
        }
        const color = grid.palette[idx];
        if (isPerler) {
          ctx.fillStyle = '#f8f8fa';
          ctx.fillRect(px, py, cellPx, cellPx);
          const cx = px + cellPx / 2;
          const cy = py + cellPx / 2;
          const outerR = cellPx * 0.44;
          const innerR = cellPx * 0.16;
          ctx.fillStyle = color.hex;
          ctx.beginPath();
          ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = color.hex;
          ctx.fillRect(px, py, cellPx, cellPx);
        }
      }
    }

    // Draw grid lines & major dividers
    if (showGrid) {
      const majorStep = isPerler ? 29 : 10;
      for (let x = 0; x <= grid.width; x++) {
        const px = marginLeft + x * cellPx + 0.5;
        const isMajor = x > 0 && x < grid.width && x % majorStep === 0;
        ctx.strokeStyle = isMajor ? (isPerler ? '#ff5b3a' : '#17171a') : 'rgba(23,23,26,0.16)';
        ctx.lineWidth = isMajor ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(px, marginTop);
        ctx.lineTo(px, marginTop + grid.height * cellPx);
        ctx.stroke();
      }
      for (let y = 0; y <= grid.height; y++) {
        const py = marginTop + y * cellPx + 0.5;
        const rowFromBottom = grid.height - y;
        const isMajor =
          y > 0 && y < grid.height && (isPerler ? y % majorStep === 0 : rowFromBottom % majorStep === 0);
        ctx.strokeStyle = isMajor ? (isPerler ? '#ff5b3a' : '#17171a') : 'rgba(23,23,26,0.16)';
        ctx.lineWidth = isMajor ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(marginLeft, py);
        ctx.lineTo(marginLeft + grid.width * cellPx, py);
        ctx.stroke();
      }
    }

    // Border around chart
    ctx.strokeStyle = '#17171a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(marginLeft, marginTop, grid.width * cellPx, grid.height * cellPx);

    // Axis numbers (bottom-up for crochet, top-down for Perler)
    if (showNumbers) {
      ctx.fillStyle = '#4b5059';
      ctx.font = '600 10px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const step = grid.height > 60 ? 10 : 5;
      for (let y = 0; y < grid.height; y++) {
        const labelNum = isPerler ? y + 1 : grid.height - y;
        if (labelNum === 1 || labelNum % step === 0 || labelNum === grid.height) {
          ctx.fillText(String(labelNum), marginLeft - 6, marginTop + y * cellPx + cellPx / 2);
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const colStep = grid.width > 60 ? 10 : 5;
      for (let x = 0; x < grid.width; x++) {
        const colNum = x + 1;
        if (colNum === 1 || colNum % colStep === 0 || colNum === grid.width) {
          ctx.fillText(
            String(colNum),
            marginLeft + x * cellPx + cellPx / 2,
            marginTop + grid.height * cellPx + 6,
          );
        }
      }
    }
  }, [grid, isPerler, showGrid, showNumbers]);

  function handleFile(file: File) {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      // Cap decoded working buffer to 512px max edge for instant local resampling
      const maxDim = 512;
      const scale = Math.min(1, maxDim / Math.max(1, img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        setSourceBuffer({ width: w, height: h, rgba: imgData.data });
        setSourceName(file.name);
        setEditOverlay(null);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  }

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    const cellPx = Math.max(8, Math.min(20, Math.floor(620 / Math.max(grid.width, grid.height))));
    const marginLeft = showNumbers ? 34 : 8;
    const marginTop = 10;

    const gx = Math.floor((cx - marginLeft) / cellPx);
    const gy = Math.floor((cy - marginTop) / cellPx);
    if (gx < 0 || gx >= grid.width || gy < 0 || gy >= grid.height) return;

    const nextCells = new Int16Array(grid.cells);
    nextCells[gy * grid.width + gx] = safeBrush;
    setEditOverlay({ key: configKey, cells: nextCells });
  }

  function handleExportPng() {
    const src = previewCanvasRef.current;
    if (!src || !grid) return;
    // Compose chart + clean printed legend footer
    const legendRows = summary.rows;
    const legendHeight = 56 + Math.ceil(legendRows.length / 3) * 26;
    const out = document.createElement('canvas');
    out.width = Math.max(src.width + 32, 680);
    out.height = src.height + legendHeight + 36;
    const ctx = out.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.fillStyle = '#17171a';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText(
      isPerler
        ? `Pixvael Perler Bead Pattern · ${grid.width}×${grid.height} (${summary.totalFilled} beads)`
        : `Pixvael Crochet Tapestry Chart · ${grid.width} sts × ${grid.height} rows`,
      16,
      24,
    );
    ctx.drawImage(src, 16, 36);

    const ly = src.height + 56;
    ctx.font = '600 12px ui-monospace, Menlo, monospace';
    const colW = Math.floor((out.width - 32) / 3);
    legendRows.forEach((row, i) => {
      const col = i % 3;
      const r = Math.floor(i / 3);
      const x = 16 + col * colW;
      const y = ly + r * 26;
      ctx.fillStyle = row.hex;
      ctx.fillRect(x, y, 16, 16);
      ctx.strokeStyle = '#17171a';
      ctx.strokeRect(x, y, 16, 16);
      ctx.fillStyle = '#17171a';
      ctx.fillText(`${row.code} ${row.name}: ${row.count}`, x + 22, y + 12);
    });

    out.toBlob((blob) => {
      if (!blob) return;
      const base = sourceName.replace(/\.[^.]+$/, '');
      downloadBlob(blob, `${base}-${mode}-pattern.png`);
    }, 'image/png');
  }

  function handleExportCsv() {
    const csv = buildMaterialsCsv(summary.rows, mode);
    const base = sourceName.replace(/\.[^.]+$/, '');
    downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `${base}-${mode}-materials.csv`);
  }

  async function handleCopyRows() {
    if (!crochetRows.length) return;
    const header = `Pixvael Tapestry Crochet Pattern (${grid?.width} sts × ${grid?.height} rows)\nColors: ${summary.rows.map((r) => `${r.code}=${r.hex} (${r.count} sts)`).join(', ')}\n\n`;
    const body = header + crochetRows.join('\n');
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus('Copied row-by-row instructions.');
    } catch {
      downloadBlob(new Blob([body], { type: 'text/plain;charset=utf-8' }), 'crochet-tapestry-rows.txt');
      setCopyStatus('Downloaded row-by-row .txt file.');
    }
    setTimeout(() => setCopyStatus(''), 2500);
  }

  function handleDownloadRowsTxt() {
    if (!crochetRows.length) return;
    const header = `Pixvael Tapestry Crochet Pattern (${grid?.width} sts × ${grid?.height} rows)\nColors:\n${summary.rows.map((r) => `  ${r.code} (${r.hex}): ${r.count} stitches (~${r.estimatedMeters} m)`).join('\n')}\n\n`;
    const base = sourceName.replace(/\.[^.]+$/, '');
    downloadBlob(
      new Blob([header + crochetRows.join('\n')], { type: 'text/plain;charset=utf-8' }),
      `${base}-crochet-rows.txt`,
    );
  }

  const boardsX = grid ? Math.ceil(grid.width / 29) : 1;
  const boardsY = grid ? Math.ceil(grid.height / 29) : 1;

  return (
    <section
      id="tool"
      aria-label={isPerler ? copy.studioAriaPerler : 'Crochet tapestry pattern studio'}
      className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]"
    >
      {/* Controls Column */}
      <div className="flex flex-col gap-5 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {isPerler ? copy.step1Source : '1. Source image'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-st-invert px-4 py-2.5 text-sm font-semibold text-st-on-invert transition-opacity hover:opacity-90"
          >
            {isPerler ? copy.uploadBtn : 'Upload image (JPG / PNG / WebP)'}
          </button>
          <p className="mt-2 truncate text-xs text-st-ink-3">
            {isPerler ? `${copy.activePrefix}: ${sourceName}` : `Active: ${sourceName}`}
          </p>
          {isPerler && loadedTemplateId && (
            <p className="mt-1.5 inline-flex items-center rounded-md border border-st-accent/30 bg-st-accent-tint px-2 py-0.5 text-[11px] font-medium text-st-accent-text">
              {copy.loadedTemplateBadge}
            </p>
          )}
        </div>

        {isPerler ? (
          <div>
            <label htmlFor="perler-preset" className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.step2Pegboard}
            </label>
            <select
              id="perler-preset"
              value={perlerPreset}
              onChange={(e) => {
                const next = e.target.value;
                setPerlerPreset(next);
                const found = PERLER_PRESETS.find((p) => p.id === next);
                if (found) {
                  setTargetWidth(found.width);
                  setTargetHeight(found.height);
                }
              }}
              className="mt-2 min-h-11 w-full rounded-xl border border-st-line bg-st-bg px-3 text-sm text-st-ink"
            >
              {PERLER_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {copy.presets[p.id]}
                </option>
              ))}
              <option value="custom">{copy.presets.custom}</option>
            </select>
            {perlerPreset === 'custom' && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="text-xs text-st-ink-2">
                  {copy.widthLabel} ({targetWidth})
                  <input
                    type="range"
                    min={16}
                    max={116}
                    value={targetWidth}
                    onChange={(e) => setTargetWidth(Number(e.target.value))}
                    className="mt-1 w-full"
                  />
                </label>
                <label className="text-xs text-st-ink-2">
                  {copy.heightLabel} ({targetHeight})
                  <input
                    type="range"
                    min={16}
                    max={116}
                    value={targetHeight}
                    onChange={(e) => {
                      setLockAspect(false);
                      setTargetHeight(Number(e.target.value));
                    }}
                    className="mt-1 w-full"
                  />
                </label>
              </div>
            )}
          </div>
        ) : (
          <div>
            <label htmlFor="crochet-width" className="flex justify-between text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              <span>2. Chart width</span>
              <span className="font-mono text-st-ink">{targetWidth} stitches</span>
            </label>
            <input
              id="crochet-width"
              type="range"
              min={16}
              max={100}
              value={targetWidth}
              onChange={(e) => setTargetWidth(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setStitchRatio('square')}
                className={`min-h-9 flex-1 rounded-lg border px-2 text-xs font-medium ${
                  stitchRatio === 'square'
                    ? 'border-st-ink bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line text-st-ink-2'
                }`}
              >
                1:1 Square SC
              </button>
              <button
                type="button"
                onClick={() => setStitchRatio('tall')}
                className={`min-h-9 flex-1 rounded-lg border px-2 text-xs font-medium ${
                  stitchRatio === 'tall'
                    ? 'border-st-ink bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line text-st-ink-2'
                }`}
              >
                Tall SC (0.85×)
              </button>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="max-colors" className="flex justify-between text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            <span>{isPerler ? copy.step3MaxBeads : '3. Max yarn colors'}</span>
            <span className="font-mono text-st-ink">
              {maxColors} {isPerler ? copy.colorsUnit : 'colors'}
            </span>
          </label>
          <input
            id="max-colors"
            type="range"
            min={2}
            max={isPerler ? 24 : 12}
            value={maxColors}
            onChange={(e) => setMaxColors(Number(e.target.value))}
            className="mt-2 w-full"
          />
          <div className="mt-3 flex flex-col gap-2 text-sm text-st-ink-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={dither}
                onChange={(e) => setDither(e.target.checked)}
              />
              {isPerler ? copy.ditherLabel : 'Floyd-Steinberg dithering'}
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
              />
              {isPerler ? copy.showPegboardLines : 'Show 10-stitch chart grid'}
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showNumbers}
                onChange={(e) => setShowNumbers(e.target.checked)}
              />
              {isPerler ? copy.showRowColNumbers : 'Show row & column numbers'}
            </label>
          </div>
        </div>

        {/* Touch-up brush picker */}
        {grid && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {isPerler ? copy.step4TouchUp : '4. Click chart to touch up cells'}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {isPerler && (
                <button
                  type="button"
                  onClick={() => setActiveBrush(-1)}
                  className={`flex h-8 items-center rounded-lg border px-2 text-xs font-mono ${
                    safeBrush === -1
                      ? 'border-st-ink bg-st-accent-tint font-bold text-st-ink'
                      : 'border-st-line text-st-ink-2'
                  }`}
                >
                  {copy.emptyBrush}
                </button>
              )}
              {grid.palette.map((c, idx) => (
                <button
                  key={`${c.code}-${idx}`}
                  type="button"
                  title={`${c.code} ${c.name} (${c.hex})`}
                  onClick={() => setActiveBrush(idx)}
                  className={`flex h-8 items-center gap-1.5 rounded-lg border px-2 text-xs font-mono ${
                    safeBrush === idx
                      ? 'border-2 border-st-ink font-bold text-st-ink'
                      : 'border-st-line text-st-ink-2'
                  }`}
                >
                  <span
                    className="size-3.5 rounded-sm border border-black/20"
                    style={{ background: c.hex }}
                  />
                  {c.code}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Export Buttons */}
        <div className="flex flex-col gap-2 border-t border-st-line pt-4">
          <button
            type="button"
            onClick={handleExportPng}
            className="min-h-11 rounded-xl bg-st-invert px-4 text-sm font-semibold text-st-on-invert transition-opacity hover:opacity-90"
          >
            {isPerler ? copy.downloadPng : 'Download printable chart PNG'}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-10 rounded-xl border border-st-line bg-st-bg px-4 text-sm font-medium text-st-ink hover:border-st-ink"
          >
            {isPerler ? copy.downloadCsv : 'Download yarn list CSV'}
          </button>
          {isPerler && (
            <Link
              href={`${getLocalizedPath('/perler-bead-patterns', locale)}`}
              className="mt-1 text-center text-xs font-medium text-st-accent-text hover:underline"
            >
              {copy.browseTemplatesLink}
            </Link>
          )}
          {!isPerler && (
            <button
              type="button"
              onClick={handleDownloadRowsTxt}
              className="min-h-10 rounded-xl border border-st-line bg-st-bg px-4 text-sm font-medium text-st-ink hover:border-st-ink"
            >
              Download row-by-row .TXT
            </button>
          )}
        </div>
      </div>

      {/* Preview + Material Count + Written Rows Column */}
      <div className="flex min-w-0 flex-col gap-6">
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-st-ink-2">
            <span className="font-mono font-semibold text-st-ink">
              {grid
                ? isPerler
                  ? copy.beadSummary(grid.width, grid.height, boardsX, boardsY)
                  : `${grid.width} stitches × ${grid.height} rows`
                : isPerler
                  ? copy.preparing
                  : 'Preparing chart...'}
            </span>
            <span>
              {isPerler ? copy.totalBeads : 'Total stitches'}: <strong>{summary.totalFilled.toLocaleString()}</strong>
            </span>
          </div>

          <div className="flex justify-center overflow-auto rounded-xl border border-st-line bg-white p-3">
            <canvas
              ref={previewCanvasRef}
              onClick={handleCanvasClick}
              className="max-w-full cursor-crosshair"
              style={{ imageRendering: 'pixelated' }}
              aria-label={isPerler ? copy.canvasAriaPerler : 'Interactive crochet tapestry stitch chart'}
            />
          </div>
          <p className="mt-2 text-xs text-st-ink-3">
            {isPerler
              ? copy.tipPerler
              : 'Tip: Pick a color swatch on the left and click any cell on the chart to clean up single stray stitches.'}
          </p>
        </div>

        {/* Color & Material Count Table */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-5">
          <h2 className="text-lg font-bold text-st-ink">
            {isPerler ? copy.shoppingListHeading : 'Yarn color count & estimate'}
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-st-line text-xs uppercase tracking-wider text-st-ink-3">
                  <th className="py-2 pr-3">{isPerler ? copy.colColor : 'Color'}</th>
                  <th className="py-2 pr-3">{isPerler ? copy.colCode : 'Code'}</th>
                  <th className="py-2 pr-3">{isPerler ? copy.colBeads : 'Stitches'}</th>
                  <th className="py-2 pr-3">{isPerler ? copy.colShare : 'Share'}</th>
                  {!isPerler && <th className="py-2">Est. yarn (worsted)</th>}
                </tr>
              </thead>
              <tbody>
                {summary.rows.map((row) => (
                  <tr key={row.code} className="border-b border-st-line/60">
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 font-medium text-st-ink">
                        <span
                          className="size-4 rounded-sm border border-black/20"
                          style={{ background: row.hex }}
                        />
                        {row.name}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-mono text-xs text-st-ink-2">
                      {row.code} ({row.hex})
                    </td>
                    <td className="py-2 pr-3 font-mono font-semibold text-st-ink">
                      {row.count.toLocaleString()}
                    </td>
                    <td className="py-2 pr-3 font-mono text-st-ink-2">{row.percent}%</td>
                    {!isPerler && (
                      <td className="py-2 font-mono text-st-ink-2">~{row.estimatedMeters} m</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Written Row-by-Row Instructions for Tapestry Crochet */}
        {!isPerler && crochetRows.length > 0 && (
          <div className="rounded-2xl border border-st-line bg-st-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-st-ink">
                  Row-by-row written instructions (bottom-up)
                </h2>
                <p className="text-xs text-st-ink-3">
                  Odd rows read right-to-left (RS ←); even rows read left-to-right (WS →).
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyRows}
                className="min-h-9 rounded-lg border border-st-line bg-st-bg px-3 text-xs font-semibold text-st-ink hover:border-st-ink"
              >
                Copy all rows
              </button>
            </div>
            {copyStatus && <p className="mt-2 text-xs font-medium text-st-accent-text">{copyStatus}</p>}
            <ol className="mt-3 max-h-72 space-y-1 overflow-y-auto rounded-xl border border-st-line bg-st-bg p-3 font-mono text-xs leading-relaxed text-st-ink-2">
              {(showAllRows ? crochetRows : crochetRows.slice(0, 12)).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            {crochetRows.length > 12 && (
              <button
                type="button"
                onClick={() => setShowAllRows((v) => !v)}
                className="mt-2 text-xs font-semibold text-st-accent-text underline"
              >
                {showAllRows ? 'Show fewer rows' : `Show all ${crochetRows.length} rows`}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
