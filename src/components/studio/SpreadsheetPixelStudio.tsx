'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  extractDominantColors,
  mapRgbaToPatternGrid,
  type PatternGrid,
} from '@/lib/craft-patterns';
import {
  buildSpreadsheetNumberCsv,
  buildSpreadsheetPixelArtXlsx,
  colIndexToExcelName,
  type SpreadsheetWorkbookMode,
} from '@/lib/xlsx-pixel-art';

type SampleId = 'apple' | 'rocket' | 'smiley';

type SourceImage = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  name: string;
};

function buildClassroomSample(sample: SampleId): SourceImage {
  const size = 32;
  const rgba = new Uint8ClampedArray(size * size * 4);
  const put = (x: number, y: number, r: number, g: number, b: number, a = 255) => {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    const i = (y * size + x) * 4;
    rgba[i] = r;
    rgba[i + 1] = g;
    rgba[i + 2] = b;
    rgba[i + 3] = a;
  };

  if (sample === 'apple') {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // Stem
        if (x >= 15 && x <= 16 && y >= 4 && y <= 9) {
          put(x, y, 120, 72, 42);
        }
        // Green leaf
        if (x >= 17 && x <= 23 && y >= 4 && y <= 8 && x + y >= 22 && x + y <= 29) {
          put(x, y, 46, 168, 79);
        }
        // Apple body (two overlapping circles)
        const dL = (x - 12.5) ** 2 / 72 + (y - 18.5) ** 2 / 90;
        const dR = (x - 19.5) ** 2 / 72 + (y - 18.5) ** 2 / 90;
        const d = Math.min(dL, dR);
        if (d <= 1.02) {
          if (d > 0.84) {
            put(x, y, 145, 24, 34); // dark red outline
          } else if (x >= 9 && x <= 12 && y >= 13 && y <= 17) {
            put(x, y, 255, 226, 226); // shine
          } else {
            put(x, y, 224, 46, 56); // bright red
          }
        }
      }
    }
    return { width: size, height: size, rgba, name: 'Classroom Apple' };
  }

  if (sample === 'smiley') {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x - 15.5;
        const dy = y - 15.5;
        const r2 = dx * dx + dy * dy;
        if (r2 <= 168) {
          if (r2 >= 132) {
            put(x, y, 30, 32, 38); // outline
          } else {
            put(x, y, 252, 206, 48); // sunny yellow
          }
        }
        // Eyes
        if (
          ((x - 11) ** 2 + (y - 12.5) ** 2 <= 3.2) ||
          ((x - 20) ** 2 + (y - 12.5) ** 2 <= 3.2)
        ) {
          put(x, y, 30, 32, 38);
        }
        // Rosy cheeks
        if (
          ((x - 8.5) ** 2 + (y - 17) ** 2 <= 3) ||
          ((x - 22.5) ** 2 + (y - 17) ** 2 <= 3)
        ) {
          put(x, y, 244, 128, 144);
        }
        // Smile arc
        if (y >= 17 && y <= 23 && Math.abs(Math.sqrt(dx * dx + (dy - 1) ** 2) - 6.8) <= 0.95) {
          put(x, y, 30, 32, 38);
        }
      }
    }
    return { width: size, height: size, rgba, name: 'Retro Smiley' };
  }

  // Pixel rocket
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cx = Math.abs(x - 15.5);
      // Nose cone + fuselage
      if (y >= 3 && y <= 22) {
        const halfW = y < 10 ? (y - 2) * 0.72 : 5.5;
        if (cx <= halfW) {
          if (y < 9) put(x, y, 224, 58, 52); // red nose
          else put(x, y, 238, 242, 248); // white hull
          if (cx > halfW - 1.1) put(x, y, 36, 44, 62); // dark edge
        }
      }
      // Porthole window
      const wDist = (x - 15.5) ** 2 + (y - 14) ** 2;
      if (wDist <= 9) {
        if (wDist <= 5) put(x, y, 56, 178, 235);
        else put(x, y, 36, 44, 62);
      }
      // Side fins
      if (y >= 18 && y <= 24 && cx >= 5 && cx <= 5 + (y - 17) * 0.85) {
        put(x, y, 224, 58, 52);
      }
      // Flame
      if (y >= 23 && y <= 29 && cx <= (30 - y) * 0.65) {
        if (y <= 26) put(x, y, 250, 198, 44);
        else put(x, y, 242, 108, 36);
      }
    }
  }
  return { width: size, height: size, rgba, name: 'Pixel Rocket' };
}

function resampleRgba(src: SourceImage, width: number, height: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(width * height * 4);
  const scaleX = src.width / width;
  const scaleY = src.height / height;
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

function isDarkRgb(r: number, g: number, b: number): boolean {
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function drawSpreadsheetCanvas(
  canvas: HTMLCanvasElement,
  grid: PatternGrid,
  opts: { cellPx: number; showNumbers: boolean; showHeaders: boolean },
) {
  const { cellPx, showNumbers, showHeaders } = opts;
  const headerLeft = showHeaders ? 30 : 4;
  const headerTop = showHeaders ? 22 : 4;
  const gridW = grid.width * cellPx;
  const gridH = grid.height * cellPx;

  canvas.width = headerLeft + gridW + 2;
  canvas.height = headerTop + gridH + 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (showHeaders) {
    // Spreadsheet gray column/row header strip
    ctx.fillStyle = '#f1f3f5';
    ctx.fillRect(0, 0, canvas.width, headerTop);
    ctx.fillRect(0, 0, headerLeft, canvas.height);
    ctx.strokeStyle = '#d4d4d8';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, headerLeft - 1, headerTop - 1);

    const fontSize = Math.max(8, Math.min(11, Math.floor(cellPx * 0.55)));
    ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillStyle = '#52525b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const colStep = grid.width > 36 ? 2 : 1;
    for (let x = 0; x < grid.width; x++) {
      const px = headerLeft + x * cellPx;
      ctx.strokeRect(px + 0.5, 0.5, cellPx, headerTop - 1);
      if (x % colStep === 0 || x === grid.width - 1) {
        ctx.fillText(colIndexToExcelName(x), px + cellPx / 2, headerTop / 2);
      }
    }
    const rowStep = grid.height > 36 ? 2 : 1;
    for (let y = 0; y < grid.height; y++) {
      const py = headerTop + y * cellPx;
      ctx.strokeRect(0.5, py + 0.5, headerLeft - 1, cellPx);
      if ((y + 1) % rowStep === 0 || y === 0) {
        ctx.fillText(String(y + 1), headerLeft / 2, py + cellPx / 2);
      }
    }
  }

  // Pixel cells
  const numFont = Math.max(8, Math.min(11, Math.floor(cellPx * 0.55)));
  ctx.font = `600 ${numFont}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      const idx = grid.cells[y * grid.width + x];
      const px = headerLeft + x * cellPx;
      const py = headerTop + y * cellPx;
      if (idx >= 0 && idx < grid.palette.length) {
        const color = grid.palette[idx];
        ctx.fillStyle = color.hex;
        ctx.fillRect(px, py, cellPx, cellPx);
        if (showNumbers && cellPx >= 13) {
          ctx.fillStyle = isDarkRgb(color.rgb.r, color.rgb.g, color.rgb.b)
            ? 'rgba(255,255,255,0.88)'
            : 'rgba(23,23,26,0.85)';
          ctx.fillText(String(idx + 1), px + cellPx / 2, py + cellPx / 2 + 0.5);
        }
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px, py, cellPx, cellPx);
      }
    }
  }

  // Subtle Excel cell gridlines
  ctx.strokeStyle = 'rgba(113,113,122,0.24)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= grid.width; x++) {
    const px = headerLeft + x * cellPx + 0.5;
    ctx.beginPath();
    ctx.moveTo(px, headerTop);
    ctx.lineTo(px, headerTop + gridH);
    ctx.stroke();
  }
  for (let y = 0; y <= grid.height; y++) {
    const py = headerTop + y * cellPx + 0.5;
    ctx.beginPath();
    ctx.moveTo(headerLeft, py);
    ctx.lineTo(headerLeft + gridW, py);
    ctx.stroke();
  }
}

export function SpreadsheetPixelStudio() {
  const [sampleId, setSampleId] = useState<SampleId>('apple');
  const [source, setSource] = useState<SourceImage>(() => buildClassroomSample('apple'));
  const [gridCols, setGridCols] = useState(28);
  const [maxColors, setMaxColors] = useState(10);
  const [workbookMode, setWorkbookMode] =
    useState<SpreadsheetWorkbookMode>('color-by-number');
  const [hideNumbersWhenColored, setHideNumbersWhenColored] = useState(true);
  const [showNumbersOnPreview, setShowNumbersOnPreview] = useState(true);
  const [activeColorIdx, setActiveColorIdx] = useState<number>(0); // -1 = erase
  const [notice, setNotice] = useState<string | null>(null);

  const [grid, setGrid] = useState<PatternGrid>(() => {
    const initSrc = buildClassroomSample('apple');
    const rgba = resampleRgba(initSrc, 28, 28);
    const palette = extractDominantColors(rgba, 10);
    return mapRgbaToPatternGrid({
      rgba,
      width: 28,
      height: 28,
      palette,
      dither: false,
      allowTransparent: true,
    });
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isPaintingRef = useRef(false);

  function buildGridFromSource(src: SourceImage, colsVal: number, colorsVal: number): PatternGrid {
    const cols = Math.max(12, Math.min(72, colsVal));
    const aspect = src.height / Math.max(1, src.width);
    const rows = Math.max(10, Math.min(72, Math.round(cols * aspect)));
    const rgba = resampleRgba(src, cols, rows);
    const palette = extractDominantColors(rgba, colorsVal).map((c, idx) => ({
      ...c,
      code: String(idx + 1),
      name: `Color ${idx + 1}`,
    }));
    return mapRgbaToPatternGrid({
      rgba,
      width: cols,
      height: rows,
      palette,
      dither: false,
      allowTransparent: true,
    });
  }

  function applyRecompute(next: {
    src?: SourceImage;
    cols?: number;
    colors?: number;
  }) {
    const s = next.src ?? source;
    const c = next.cols ?? gridCols;
    const k = next.colors ?? maxColors;
    const nextGrid = buildGridFromSource(s, c, k);
    setGrid(nextGrid);
    setActiveColorIdx((prev) => (prev >= nextGrid.palette.length ? 0 : prev));
  }

  const cellPx = useMemo(() => {
    const maxDim = Math.max(grid.width, grid.height);
    if (maxDim <= 24) return 22;
    if (maxDim <= 36) return 18;
    if (maxDim <= 50) return 14;
    return 11;
  }, [grid.width, grid.height]);

  useEffect(() => {
    if (!canvasRef.current) return;
    drawSpreadsheetCanvas(canvasRef.current, grid, {
      cellPx,
      showNumbers: showNumbersOnPreview && workbookMode === 'color-by-number',
      showHeaders: true,
    });
  }, [grid, cellPx, showNumbersOnPreview, workbookMode]);

  const colorStats = useMemo(() => {
    const counts = new Int32Array(grid.palette.length);
    let filled = 0;
    for (let i = 0; i < grid.cells.length; i++) {
      const idx = grid.cells[i];
      if (idx >= 0 && idx < counts.length) {
        counts[idx]++;
        filled++;
      }
    }
    return {
      filled,
      rows: grid.palette.map((c, idx) => ({
        index: idx,
        number: idx + 1,
        hex: c.hex,
        count: counts[idx],
      })),
    };
  }, [grid]);

  function handleFileUpload(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 256;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const ctx = off.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const rgba = ctx.getImageData(0, 0, w, h).data;
        const nextSrc: SourceImage = { width: w, height: h, rgba, name: file.name };
        setSource(nextSrc);
        applyRecompute({ src: nextSrc });
      };
      if (typeof reader.result === 'string') img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function locateCell(e: React.PointerEvent<HTMLCanvasElement>): { x: number; y: number } | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / Math.max(1, rect.width);
    const sy = canvas.height / Math.max(1, rect.height);
    const cx = (e.clientX - rect.left) * sx;
    const cy = (e.clientY - rect.top) * sy;
    const gx = Math.floor((cx - 30) / cellPx);
    const gy = Math.floor((cy - 22) / cellPx);
    if (gx < 0 || gx >= grid.width || gy < 0 || gy >= grid.height) return null;
    return { x: gx, y: gy };
  }

  function paintCell(x: number, y: number) {
    setGrid((prev) => {
      const idx = y * prev.width + x;
      if (prev.cells[idx] === activeColorIdx) return prev;
      const next = new Int16Array(prev.cells);
      next[idx] = activeColorIdx;
      return { ...prev, cells: next };
    });
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const hit = locateCell(e);
    if (!hit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isPaintingRef.current = true;
    paintCell(hit.x, hit.y);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isPaintingRef.current) return;
    const hit = locateCell(e);
    if (hit) paintCell(hit.x, hit.y);
  }

  function handleDownloadXlsx() {
    const bytes = buildSpreadsheetPixelArtXlsx(grid, {
      mode: workbookMode,
      hideNumbersWhenColored,
      showGridlines: workbookMode === 'color-by-number',
    });
    const suffix = workbookMode === 'color-by-number' ? 'color-by-number' : 'colored';
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    downloadBlob(
      new Blob([copy.buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }),
      `pixvael-spreadsheet-pixel-art-${grid.width}x${grid.height}-${suffix}.xlsx`,
    );
    setNotice(
      workbookMode === 'color-by-number'
        ? 'Downloaded .xlsx with 3 tabs (Color by Number, Blank Student Grid, Color Key)'
        : 'Downloaded .xlsx with Pixel Art + Color Key tabs',
    );
    setTimeout(() => setNotice(null), 3200);
  }

  function handleDownloadPng() {
    const off = document.createElement('canvas');
    drawSpreadsheetCanvas(off, grid, {
      cellPx: Math.max(18, Math.min(28, Math.floor(1080 / Math.max(grid.width, 16)))),
      showNumbers: showNumbersOnPreview && workbookMode === 'color-by-number',
      showHeaders: true,
    });
    off.toBlob((blob) => {
      if (blob) downloadBlob(blob, `spreadsheet-pixel-art-${grid.width}x${grid.height}.png`);
    }, 'image/png');
  }

  async function handleCopyCsv() {
    const csv = buildSpreadsheetNumberCsv(grid);
    try {
      await navigator.clipboard.writeText(csv);
      setNotice('Copied numbered grid CSV — paste directly into Excel or Google Sheets');
      setTimeout(() => setNotice(null), 2600);
    } catch {
      downloadBlob(
        new Blob([csv], { type: 'text/csv;charset=utf-8' }),
        `spreadsheet-pixel-art-${grid.width}x${grid.height}.csv`,
      );
    }
  }

  return (
    <section
      id="tool"
      className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start"
      aria-label="Spreadsheet pixel art generator"
    >
      {/* Controls rail */}
      <div className="flex flex-col gap-4 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            1. Image or starter template
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 w-full rounded-xl border border-dashed border-st-accent/60 bg-st-sunken/60 px-3 py-3 text-center text-xs font-semibold text-st-accent-text hover:bg-st-accent-tint"
          >
            Upload PNG / JPG / WebP ({source.name})
          </button>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(
              [
                ['apple', 'Apple'],
                ['rocket', 'Rocket'],
                ['smiley', 'Smiley'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  const nextSrc = buildClassroomSample(id);
                  setSampleId(id);
                  setSource(nextSrc);
                  applyRecompute({ src: nextSrc });
                }}
                className={`rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                  sampleId === id && source.name.includes(label)
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-surface text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid dimensions & color count */}
        <div className="flex flex-col gap-3 border-t border-st-line pt-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            2. Grid size &amp; color limit
          </p>
          <div className="grid grid-cols-4 gap-1.5">
            {[20, 28, 40, 56].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setGridCols(preset);
                  applyRecompute({ cols: preset });
                }}
                className={`rounded-lg border px-2 py-1 font-mono text-xs font-semibold ${
                  gridCols === preset
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-surface text-st-ink-2'
                }`}
              >
                {preset} col
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-1 text-xs text-st-ink-2">
            <span className="flex justify-between font-medium">
              <span>Columns wide</span>
              <span className="font-mono text-st-ink">
                {grid.width} × {grid.height} cells
              </span>
            </span>
            <input
              type="range"
              min={14}
              max={64}
              value={gridCols}
              onChange={(e) => {
                const val = Number(e.target.value);
                setGridCols(val);
                applyRecompute({ cols: val });
              }}
              className="accent-[var(--st-accent)]"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-st-ink-2">
            <span className="flex justify-between font-medium">
              <span>Palette colors</span>
              <span className="font-mono text-st-ink">{maxColors} colors</span>
            </span>
            <input
              type="range"
              min={3}
              max={16}
              value={maxColors}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMaxColors(val);
                applyRecompute({ colors: val });
              }}
              className="accent-[var(--st-accent)]"
            />
          </label>
        </div>

        {/* Workbook type */}
        <div className="flex flex-col gap-2.5 border-t border-st-line pt-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            3. Workbook mode (.xlsx)
          </p>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => setWorkbookMode('color-by-number')}
              className={`rounded-xl border p-3 text-left ${
                workbookMode === 'color-by-number'
                  ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                  : 'border-st-line bg-st-surface text-st-ink-2'
              }`}
            >
              <span className="block text-xs font-bold">
                Color-by-Number Workbook (Classroom Ready)
              </span>
              <span className="mt-0.5 block text-[11px] opacity-85">
                Includes real Excel &amp; Google Sheets conditional formatting rules + Blank Student Grid + Color Key.
              </span>
            </button>
            <button
              type="button"
              onClick={() => setWorkbookMode('colored')}
              className={`rounded-xl border p-3 text-left ${
                workbookMode === 'colored'
                  ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                  : 'border-st-line bg-st-surface text-st-ink-2'
              }`}
            >
              <span className="block text-xs font-bold">Direct Colored Pixel Art</span>
              <span className="mt-0.5 block text-[11px] opacity-85">
                Pre-colored square spreadsheet cells + Color Key tab with hex codes and cell counts.
              </span>
            </button>
          </div>

          {workbookMode === 'color-by-number' && (
            <div className="flex flex-col gap-1.5 text-xs text-st-ink-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hideNumbersWhenColored}
                  onChange={(e) => setHideNumbersWhenColored(e.target.checked)}
                />
                Hide numbers once colored (Mystery Reveal)
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showNumbersOnPreview}
                  onChange={(e) => setShowNumbersOnPreview(e.target.checked)}
                />
                Show color numbers in preview below
              </label>
            </div>
          )}
        </div>

        {/* Export actions */}
        <div className="flex flex-col gap-2 border-t border-st-line pt-3">
          <button
            type="button"
            onClick={handleDownloadXlsx}
            className="w-full rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Download .XLSX (Excel &amp; Google Sheets)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              Download PNG
            </button>
            <button
              type="button"
              onClick={handleCopyCsv}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              Copy Number CSV
            </button>
          </div>
          {notice && (
            <p className="rounded-lg bg-st-accent-tint/70 px-2.5 py-1.5 text-center text-[11px] font-medium text-st-accent-text">
              {notice}
            </p>
          )}
        </div>
      </div>

      {/* Right spreadsheet canvas + color key brush bar */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-st-ink">
                Live spreadsheet preview ({grid.width} × {grid.height} · {colorStats.filled} filled cells)
              </p>
              <p className="text-xs text-st-ink-3">
                Pick a numbered swatch below and click or drag cells to clean up edges before exporting `.xlsx`.
              </p>
            </div>
            <span className="rounded-full border border-st-line bg-st-sunken px-2.5 py-1 font-mono text-[11px] text-st-ink-2">
              A1:{colIndexToExcelName(grid.width - 1)}
              {grid.height}
            </span>
          </div>

          <div className="overflow-auto rounded-xl border border-st-line bg-white p-2">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => {
                isPaintingRef.current = false;
              }}
              onPointerCancel={() => {
                isPaintingRef.current = false;
              }}
              className="mx-auto block max-w-full cursor-crosshair touch-none"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>

        {/* Interactive Color Key + Brush Selector */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-st-ink">
              Color Key &amp; Conditional Formatting Rules ({colorStats.rows.length} colors)
            </h2>
            <button
              type="button"
              onClick={() => setActiveColorIdx(-1)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                activeColorIdx === -1
                  ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                  : 'border-st-line bg-st-surface text-st-ink-2'
              }`}
            >
              Eraser (Blank cell)
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
            {colorStats.rows.map((row) => {
              const selected = activeColorIdx === row.index;
              return (
                <button
                  key={row.number}
                  type="button"
                  onClick={() => setActiveColorIdx(row.index)}
                  className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition-colors ${
                    selected
                      ? 'border-st-accent bg-st-accent-tint'
                      : 'border-st-line bg-st-sunken/40 hover:border-st-accent/50'
                  }`}
                >
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-md border border-black/15 font-mono text-xs font-bold"
                    style={{
                      backgroundColor: row.hex,
                      color: isDarkRgb(
                        parseInt(row.hex.slice(1, 3), 16),
                        parseInt(row.hex.slice(3, 5), 16),
                        parseInt(row.hex.slice(5, 7), 16),
                      )
                        ? '#ffffff'
                        : '#17171a',
                    }}
                  >
                    {row.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-mono text-xs font-semibold text-st-ink">
                      {row.hex.toUpperCase()}
                    </span>
                    <span className="block text-[11px] text-st-ink-3">
                      {row.count} cells
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
