'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PONY_BEAD_PALETTE,
  buildKandiMaterialsCsv,
  createBlankKandiGrid,
  createKandiTemplate,
  generateKandiRowGuide,
  getBeadRect,
  hitTestKandiBead,
  imageRgbaToKandiGrid,
  summarizeKandiMaterials,
  type KandiGrid,
  type KandiStitchType,
  type KandiTemplateId,
} from '@/lib/kandi-patterns';

type ToolMode = 'paint' | 'erase' | 'eyedropper';

type UploadedSource = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  name: string;
};

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function drawRoundedBead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fillHex: string | null,
) {
  const pad = 1.2;
  const rx = x + pad;
  const ry = y + pad;
  const rw = Math.max(4, w - pad * 2);
  const rh = Math.max(4, h - pad * 2);
  const r = Math.min(rw * 0.42, rh * 0.32);

  ctx.beginPath();
  ctx.moveTo(rx + r, ry);
  ctx.lineTo(rx + rw - r, ry);
  ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + r);
  ctx.lineTo(rx + rw, ry + rh - r);
  ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - r, ry + rh);
  ctx.lineTo(rx + r, ry + rh);
  ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - r);
  ctx.lineTo(rx, ry + r);
  ctx.quadraticCurveTo(rx, ry, rx + r, ry);
  ctx.closePath();

  if (fillHex) {
    ctx.fillStyle = fillHex;
    ctx.fill();
    // Subtle glossy plastic sheen on left-top edge of each pony bead
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(rx + rw * 0.18, ry + rh * 0.14, Math.max(1.5, rw * 0.16), rh * 0.68);
    ctx.strokeStyle = 'rgba(15,15,20,0.34)';
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    ctx.fillStyle = '#f4f4f6';
    ctx.fill();
    ctx.strokeStyle = '#d4d4d8';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function renderKandiCanvas(
  canvas: HTMLCanvasElement,
  grid: KandiGrid,
  opts: { beadW: number; beadH: number; caption?: string },
) {
  const { beadW, beadH, caption } = opts;
  const originX = 36;
  const originY = caption ? 42 : 24;
  const extraX = grid.stitch === 'multi-stitch' ? beadW * 0.5 : 0;
  const extraY = grid.stitch === 'peyote' ? beadH * 0.5 : 0;

  canvas.width = Math.ceil(originX + grid.width * beadW + extraX + 24);
  canvas.height = Math.ceil(originY + grid.height * beadH + extraY + 26);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#faf9fc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (caption) {
    ctx.fillStyle = '#17171a';
    ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(caption, originX, 20);
  }

  for (let row = 0; row < grid.height; row++) {
    for (let col = 0; col < grid.width; col++) {
      const idx = grid.cells[row * grid.width + col];
      const hex = idx >= 0 && PONY_BEAD_PALETTE[idx] ? PONY_BEAD_PALETTE[idx].hex : null;
      const rect = getBeadRect({
        col,
        row,
        beadW,
        beadH,
        stitch: grid.stitch,
        originX,
        originY,
      });
      drawRoundedBead(ctx, rect.x, rect.y, rect.w, rect.h, hex);
    }
  }

  // Row labels (bottom-up Row 1 .. H)
  ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#52525b';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let row = 0; row < grid.height; row++) {
    const rowNum = grid.height - row;
    const cy = originY + row * beadH + beadH / 2;
    ctx.fillText(String(rowNum), originX - 8, cy);
  }

  // Column markers every 5 beads along bottom
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const bottomY = originY + grid.height * beadH + extraY + 7;
  for (let col = 1; col <= grid.width; col++) {
    if (col === 1 || col === grid.width || col % 5 === 0) {
      const cx = originX + (col - 1) * beadW + beadW / 2;
      ctx.fillText(String(col), cx, bottomY);
    }
  }
}

export function KandiPatternStudio() {
  const [grid, setGrid] = useState<KandiGrid>(() => createKandiTemplate('rave-hearts'));
  const [activeColor, setActiveColor] = useState<number>(3); // Hot Pink
  const [tool, setTool] = useState<ToolMode>('paint');
  const [mirrorX, setMirrorX] = useState(false);

  // Dimensions & photo import state
  const [colsInput, setColsInput] = useState(32);
  const [rowsInput, setRowsInput] = useState(10);
  const [maxImageColors, setMaxImageColors] = useState(6);
  const [uploadedSource, setUploadedSource] = useState<UploadedSource | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isDrawingRef = useRef(false);

  const summary = useMemo(() => summarizeKandiMaterials(grid), [grid]);
  const rowGuide = useMemo(() => generateKandiRowGuide(grid), [grid]);

  // Authentic 6x9mm barrel bead proportions (vertical oval on Peyote/Multi-Stitch)
  const { beadW, beadH } = useMemo(() => {
    const w = grid.width <= 26 ? 20 : grid.width <= 38 ? 16 : 13;
    const h = Math.round(w * 1.45);
    return { beadW: w, beadH: h };
  }, [grid.width]);

  useEffect(() => {
    if (!canvasRef.current) return;
    renderKandiCanvas(canvasRef.current, grid, { beadW, beadH });
  }, [grid, beadW, beadH]);

  function applyStitchChange(nextStitch: KandiStitchType) {
    if (uploadedSource) {
      setGrid(
        imageRgbaToKandiGrid({
          rgba: uploadedSource.rgba,
          srcWidth: uploadedSource.width,
          srcHeight: uploadedSource.height,
          cols: grid.width,
          rows: grid.height,
          stitch: nextStitch,
          maxColors: maxImageColors,
        }),
      );
    } else {
      setGrid((prev) => ({ ...prev, stitch: nextStitch }));
    }
  }

  function applyResize(nextCols: number, nextRows: number) {
    const w = Math.max(8, Math.min(60, Math.round(nextCols)));
    const h = Math.max(4, Math.min(28, Math.round(nextRows)));
    setColsInput(w);
    setRowsInput(h);

    if (uploadedSource) {
      setGrid(
        imageRgbaToKandiGrid({
          rgba: uploadedSource.rgba,
          srcWidth: uploadedSource.width,
          srcHeight: uploadedSource.height,
          cols: w,
          rows: h,
          stitch: grid.stitch,
          maxColors: maxImageColors,
        }),
      );
      return;
    }

    setGrid((prev) => {
      const cells = new Int16Array(w * h).fill(0);
      const copyW = Math.min(prev.width, w);
      const copyH = Math.min(prev.height, h);
      for (let y = 0; y < copyH; y++) {
        for (let x = 0; x < copyW; x++) {
          cells[y * w + x] = prev.cells[y * prev.width + x];
        }
      }
      return { width: w, height: h, stitch: prev.stitch, cells };
    });
  }

  function handleLoadTemplate(id: KandiTemplateId) {
    setUploadedSource(null);
    const tpl = createKandiTemplate(id);
    setColsInput(tpl.width);
    setRowsInput(tpl.height);
    setGrid(tpl);
  }

  function handlePhotoUpload(file: File | undefined) {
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
        const src: UploadedSource = { width: w, height: h, rgba, name: file.name };
        setUploadedSource(src);
        setGrid(
          imageRgbaToKandiGrid({
            rgba,
            srcWidth: w,
            srcHeight: h,
            cols: colsInput,
            rows: rowsInput,
            stitch: grid.stitch,
            maxColors: maxImageColors,
          }),
        );
      };
      if (typeof reader.result === 'string') img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function handleMaxColorsChange(nextMax: number) {
    setMaxImageColors(nextMax);
    if (!uploadedSource) return;
    setGrid(
      imageRgbaToKandiGrid({
        rgba: uploadedSource.rgba,
        srcWidth: uploadedSource.width,
        srcHeight: uploadedSource.height,
        cols: grid.width,
        rows: grid.height,
        stitch: grid.stitch,
        maxColors: nextMax,
      }),
    );
  }

  function locateBead(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) * canvas.width) / Math.max(1, rect.width);
    const py = ((e.clientY - rect.top) * canvas.height) / Math.max(1, rect.height);
    return hitTestKandiBead({
      px,
      py,
      width: grid.width,
      height: grid.height,
      beadW,
      beadH,
      stitch: grid.stitch,
      originX: 36,
      originY: 24,
    });
  }

  function applyToolAt(col: number, row: number) {
    const idx = row * grid.width + col;
    if (tool === 'eyedropper') {
      const picked = grid.cells[idx];
      if (picked >= 0) {
        setActiveColor(picked);
        setTool('paint');
      }
      return;
    }
    const val = tool === 'erase' ? -1 : activeColor;
    setGrid((prev) => {
      const mirrorCol = prev.width - 1 - col;
      const next = new Int16Array(prev.cells);
      let changed = false;
      if (next[idx] !== val) {
        next[idx] = val;
        changed = true;
      }
      if (mirrorX) {
        const mIdx = row * prev.width + mirrorCol;
        if (next[mIdx] !== val) {
          next[mIdx] = val;
          changed = true;
        }
      }
      return changed ? { ...prev, cells: next } : prev;
    });
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const hit = locateBead(e);
    if (!hit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    applyToolAt(hit.col, hit.row);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current || tool === 'eyedropper') return;
    const hit = locateBead(e);
    if (hit) applyToolAt(hit.col, hit.row);
  }

  function handleDownloadPng() {
    const off = document.createElement('canvas');
    const caption = `Pixvael Kandi Pattern · ${grid.stitch} · ${grid.width}×${grid.height} (${summary.totalBeads} beads · ~${summary.circumferenceInches}" wrist)`;
    renderKandiCanvas(off, grid, { beadW: 20, beadH: 29, caption });
    off.toBlob((blob) => {
      if (blob) downloadBlob(blob, `kandi-${grid.stitch}-${grid.width}x${grid.height}.png`);
    }, 'image/png');
  }

  function handleDownloadCsv() {
    const csv = buildKandiMaterialsCsv(summary);
    downloadBlob(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
      `kandi-bead-count-${grid.width}x${grid.height}.csv`,
    );
  }

  async function handleCopyRows() {
    const text = [
      `Pixvael Kandi Pattern (${grid.stitch}, ${grid.width} beads around x ${grid.height} rows)`,
      `Total: ${summary.totalBeads} pony beads · Est. cord: ~${summary.estimatedCordMeters} m`,
      '',
      ...rowGuide,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setNotice('Copied row-by-row bead stringing guide');
      setTimeout(() => setNotice(null), 2400);
    } catch {
      setNotice('Clipboard blocked — use CSV or PNG download');
    }
  }

  return (
    <section
      id="tool"
      className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start"
      aria-label="Kandi pattern maker"
    >
      {/* Left rail */}
      <div className="flex flex-col gap-4 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            1. Stitch geometry (9×6mm pony beads)
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(
              [
                ['peyote', 'Peyote'],
                ['multi-stitch', 'Multi-Stitch'],
                ['flat-ladder', 'Flat / Charm'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => applyStitchChange(id)}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
                  grid.stitch === id
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-surface text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Templates & Photo-to-Kandi */}
        <div className="flex flex-col gap-2.5 border-t border-st-line pt-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            2. Photo to cuff or starter template
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full rounded-xl border border-dashed border-st-accent/60 bg-st-sunken/60 px-3 py-2.5 text-center text-xs font-semibold text-st-accent-text hover:bg-st-accent-tint"
          >
            {uploadedSource
              ? `Photo: ${uploadedSource.name} (replace)`
              : 'Upload Photo / Logo → Kandi Cuff'}
          </button>

          {uploadedSource && (
            <label className="flex flex-col gap-1 text-xs text-st-ink-2">
              <span className="flex justify-between font-medium">
                <span>Max bead colors</span>
                <span className="font-mono text-st-ink">{maxImageColors} colors</span>
              </span>
              <input
                type="range"
                min={2}
                max={12}
                value={maxImageColors}
                onChange={(e) => handleMaxColorsChange(Number(e.target.value))}
                className="accent-[var(--st-accent)]"
              />
            </label>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['rave-hearts', 'Rave Hearts'],
                ['rainbow-checker', 'Rainbow Checker'],
                ['neon-smiley', 'Neon Smiley'],
                ['blank', 'Blank Grid'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleLoadTemplate(id)}
                className="rounded-lg border border-st-line bg-st-surface px-2.5 py-1.5 text-xs font-semibold text-st-ink-2 hover:border-st-accent hover:text-st-ink"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Wrist sizing */}
        <div className="flex flex-col gap-2.5 border-t border-st-line pt-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            3. Cuff wrist size &amp; height
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: 'S (28)', cols: 28 },
              { label: 'M (32)', cols: 32 },
              { label: 'L (36)', cols: 36 },
            ].map((p) => (
              <button
                key={p.cols}
                type="button"
                onClick={() => applyResize(p.cols, rowsInput)}
                className={`rounded-lg border px-2 py-1.5 font-mono text-xs font-semibold ${
                  grid.width === p.cols
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-surface text-st-ink-2'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-1 text-xs text-st-ink-2">
            <span className="flex justify-between font-medium">
              <span>Beads around wrist</span>
              <span className="font-mono text-st-ink">{grid.width} beads</span>
            </span>
            <input
              type="range"
              min={12}
              max={54}
              step={2}
              value={colsInput}
              onChange={(e) => applyResize(Number(e.target.value), rowsInput)}
              className="accent-[var(--st-accent)]"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-st-ink-2">
            <span className="flex justify-between font-medium">
              <span>Cuff height (rows)</span>
              <span className="font-mono text-st-ink">{grid.height} rows</span>
            </span>
            <input
              type="range"
              min={4}
              max={24}
              value={rowsInput}
              onChange={(e) => applyResize(colsInput, Number(e.target.value))}
              className="accent-[var(--st-accent)]"
            />
          </label>
        </div>

        {/* Live physical sizing */}
        <div className="grid grid-cols-2 gap-2 border-t border-st-line pt-3 text-xs">
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">Wrist circumference</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">
              ~{summary.circumferenceInches}&quot; ({summary.circumferenceMm} mm)
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">Cuff height</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">
              ~{summary.cuffHeightInches}&quot; ({summary.cuffHeightMm} mm)
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">Total pony beads</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">
              {summary.totalBeads} beads
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">Est. stretch cord</p>
            <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">
              ~{summary.estimatedCordMeters} m
            </p>
          </div>
        </div>

        {/* Exports */}
        <div className="flex flex-col gap-2 border-t border-st-line pt-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="w-full rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Download Printable Cuff PNG
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopyRows}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              Copy Row Guide
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              Bead Count CSV
            </button>
          </div>
          {notice && (
            <p className="text-center text-xs font-medium text-st-accent-text">{notice}</p>
          )}
        </div>
      </div>

      {/* Right bead canvas + 24 pony bead palette + tally */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['paint', 'Paint Bead'],
                  ['erase', 'Erase'],
                  ['eyedropper', 'Pick Color'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTool(id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    tool === id
                      ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                      : 'border-st-line bg-st-surface text-st-ink-2'
                  }`}
                >
                  {label}
                </button>
              ))}
              <label className="ml-1 flex items-center gap-1.5 rounded-lg border border-st-line px-2.5 py-1.5 text-xs text-st-ink-2">
                <input
                  type="checkbox"
                  checked={mirrorX}
                  onChange={(e) => setMirrorX(e.target.checked)}
                />
                Mirror L/R
              </label>
              <button
                type="button"
                onClick={() => {
                  setUploadedSource(null);
                  setGrid(createBlankKandiGrid(grid.width, grid.height, grid.stitch, activeColor));
                }}
                className="rounded-lg border border-st-line px-2.5 py-1.5 text-xs font-semibold text-st-ink-2 hover:text-st-ink"
              >
                Fill Base
              </button>
            </div>
            <span className="font-mono text-xs text-st-ink-3">
              Active: {PONY_BEAD_PALETTE[activeColor]?.name}
            </span>
          </div>

          {/* 24 Pony bead swatches */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {PONY_BEAD_PALETTE.map((color, idx) => {
              const selected = tool === 'paint' && activeColor === idx;
              return (
                <button
                  key={color.code}
                  type="button"
                  title={`${color.name} (${color.code})`}
                  aria-label={`Select ${color.name}`}
                  onClick={() => {
                    setActiveColor(idx);
                    setTool('paint');
                  }}
                  className={`size-7 rounded-full border-2 transition-transform ${
                    selected
                      ? 'scale-110 border-st-accent ring-2 ring-st-accent/30'
                      : 'border-black/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>

          <div className="overflow-auto rounded-xl border border-st-line bg-[#faf9fc] p-2">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => {
                isDrawingRef.current = false;
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
              }}
              className="mx-auto block max-w-full cursor-crosshair touch-none"
            />
          </div>
        </div>

        {/* Live bead shopping list + row stringing guide */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-st-line bg-st-surface p-4">
            <h2 className="text-base font-bold text-st-ink">
              Pony bead count ({summary.rows.length} colors)
            </h2>
            <ul className="mt-3 max-h-56 space-y-1.5 overflow-y-auto text-xs">
              {summary.rows.map((r) => (
                <li
                  key={r.code}
                  className="flex items-center justify-between rounded-lg bg-st-sunken/60 px-2.5 py-1.5"
                >
                  <span className="flex items-center gap-2 font-medium text-st-ink">
                    <span
                      className="size-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: r.hex }}
                    />
                    {r.name}
                  </span>
                  <span className="font-mono text-st-ink-2">
                    {r.count} ({r.percent}%)
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-st-line bg-st-surface p-4">
            <h2 className="text-base font-bold text-st-ink">
              Row-by-row stringing guide (bottom-up)
            </h2>
            <div className="mt-3 max-h-56 space-y-1 overflow-y-auto rounded-xl border border-st-line bg-st-sunken/60 p-2.5 font-mono text-[11px] text-st-ink-2">
              {rowGuide.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
