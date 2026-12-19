export type GaugeUnitMode = 'swatch4in' | 'swatch10cm';
export type YarnWeightPresetId =
  | 'lace'
  | 'fingering'
  | 'sport'
  | 'dk'
  | 'worsted'
  | 'bulky'
  | 'super_bulky'
  | 'square';
export type PaperSizeId = 'letter' | 'a4' | 'a3' | 'tabloid';
export type PaperOrientation = 'portrait' | 'landscape';
export type ScaleMode = 'true_scale' | 'fit_count';
export type NumberingMode = 'flat' | 'round' | 'top_left' | 'none';
export type LineThemeId = 'slate' | 'charcoal' | 'sage' | 'rose';
export type KnittingMotifId = 'blank' | 'heart' | 'cable_diamond' | 'fair_isle_star';

export type YarnWeightPreset = {
  id: YarnWeightPresetId;
  stitchesPer4In: number;
  rowsPer4In: number;
  stitchesPer10Cm: number;
  rowsPer10Cm: number;
};

export const YARN_WEIGHT_PRESETS: readonly YarnWeightPreset[] = [
  { id: 'lace', stitchesPer4In: 32, rowsPer4In: 44, stitchesPer10Cm: 32, rowsPer10Cm: 44 },
  { id: 'fingering', stitchesPer4In: 28, rowsPer4In: 38, stitchesPer10Cm: 28, rowsPer10Cm: 38 },
  { id: 'sport', stitchesPer4In: 24, rowsPer4In: 32, stitchesPer10Cm: 24, rowsPer10Cm: 32 },
  { id: 'dk', stitchesPer4In: 22, rowsPer4In: 28, stitchesPer10Cm: 22, rowsPer10Cm: 28 },
  { id: 'worsted', stitchesPer4In: 18, rowsPer4In: 24, stitchesPer10Cm: 18, rowsPer10Cm: 24 },
  { id: 'bulky', stitchesPer4In: 14, rowsPer4In: 18, stitchesPer10Cm: 14, rowsPer10Cm: 18 },
  { id: 'super_bulky', stitchesPer4In: 9, rowsPer4In: 12, stitchesPer10Cm: 9, rowsPer10Cm: 12 },
  { id: 'square', stitchesPer4In: 20, rowsPer4In: 20, stitchesPer10Cm: 20, rowsPer10Cm: 20 },
];

export type PaperSpec = {
  id: PaperSizeId;
  widthMm: number;
  heightMm: number;
  label: string;
};

export const PAPER_SIZES: Record<PaperSizeId, PaperSpec> = {
  letter: { id: 'letter', widthMm: 215.9, heightMm: 279.4, label: 'US Letter (8.5×11")' },
  a4: { id: 'a4', widthMm: 210, heightMm: 297, label: 'A4 (210×297 mm)' },
  a3: { id: 'a3', widthMm: 297, heightMm: 420, label: 'A3 (297×420 mm)' },
  tabloid: { id: 'tabloid', widthMm: 279.4, heightMm: 431.8, label: 'Tabloid (11×17")' },
};

export type LineTheme = {
  id: LineThemeId;
  minor: string;
  major: string;
  center: string;
  text: string;
  border: string;
};

export const LINE_THEMES: Record<LineThemeId, LineTheme> = {
  slate: {
    id: 'slate',
    minor: '#94a3b8',
    major: '#334155',
    center: '#dc2626',
    text: '#1e293b',
    border: '#0f172a',
  },
  charcoal: {
    id: 'charcoal',
    minor: '#71717a',
    major: '#18181b',
    center: '#e11d48',
    text: '#18181b',
    border: '#09090b',
  },
  sage: {
    id: 'sage',
    minor: '#86a397',
    major: '#2f5d50',
    center: '#c2410c',
    text: '#1f3f36',
    border: '#1a362e',
  },
  rose: {
    id: 'rose',
    minor: '#c49aa8',
    major: '#7a3048',
    center: '#2563eb',
    text: '#501f30',
    border: '#3f1725',
  },
};

export type YarnSwatch = {
  id: string;
  hex: string;
  code: string;
  label: string;
};

export const YARN_SWATCHES: readonly YarnSwatch[] = [
  { id: 'ecru', hex: '#f4efe6', code: 'MC', label: 'Natural Ecru' },
  { id: 'charcoal', hex: '#2f3237', code: 'C1', label: 'Charcoal Wool' },
  { id: 'rust', hex: '#b84a39', code: 'C2', label: 'Terracotta' },
  { id: 'ochre', hex: '#d89b3c', code: 'C3', label: 'Mustard Gold' },
  { id: 'pine', hex: '#376253', code: 'C4', label: 'Pine Green' },
  { id: 'navy', hex: '#283d63', code: 'C5', label: 'Indigo Navy' },
  { id: 'slate', hex: '#6c809a', code: 'C6', label: 'Nordic Blue' },
  { id: 'berry', hex: '#7f3550', code: 'C7', label: 'Plum Berry' },
];

export const SWATCH_MM: Record<GaugeUnitMode, number> = {
  swatch4in: 101.6, // exact 4 inches
  swatch10cm: 100, // exact 10 cm
};

export const INCH_MM = 25.4;

export function clampGaugeValue(value: number): number {
  if (!Number.isFinite(value)) return 20;
  return Math.max(4, Math.min(80, Math.round(value * 2) / 2));
}

export function clampMarginMm(value: number): number {
  if (!Number.isFinite(value)) return 12.7;
  return Math.max(6, Math.min(25, Math.round(value * 10) / 10));
}

export function clampChartCount(value: number, fallback = 36): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(6, Math.min(120, Math.round(value)));
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function formatSimplifiedRatio(stitches: number, rows: number): {
  widthToHeight: number;
  heightToWidth: number;
  stitchToRowLabel: string;
  aspectLabel: string;
} {
  const s = clampGaugeValue(stitches);
  const r = clampGaugeValue(rows);
  const widthToHeight = r / s;
  const heightToWidth = s / r;
  const scale = s % 1 !== 0 || r % 1 !== 0 ? 2 : 1;
  const si = Math.round(s * scale);
  const ri = Math.round(r * scale);
  const d = gcd(si, ri);
  const gs = si / d;
  const gr = ri / d;
  const stitchToRowLabel =
    gs <= 15 && gr <= 15
      ? `${gs}:${gr}`
      : `${(widthToHeight).toFixed(2)}:1`;
  const aspectLabel = `${widthToHeight.toFixed(2)} : 1`;
  return {
    widthToHeight: Math.round(widthToHeight * 1000) / 1000,
    heightToWidth: Math.round(heightToWidth * 1000) / 1000,
    stitchToRowLabel,
    aspectLabel,
  };
}

export type KnittingLayoutInput = {
  unitMode: GaugeUnitMode;
  stitchesPerSwatch: number;
  rowsPerSwatch: number;
  paperSize: PaperSizeId;
  orientation: PaperOrientation;
  marginMm: number;
  scaleMode: ScaleMode;
  targetColumns: number;
  targetRows: number;
  numberingMode: NumberingMode;
  showNotesHeader: boolean;
};

export type KnittingLayout = {
  paperWidthMm: number;
  paperHeightMm: number;
  marginMm: number;
  headerReserveMm: number;
  footerReserveMm: number;
  axisReserveMm: number;
  printableWidthMm: number;
  printableHeightMm: number;
  columns: number;
  rows: number;
  cellWidthMm: number;
  cellHeightMm: number;
  trueCellWidthMm: number;
  trueCellHeightMm: number;
  gridWidthMm: number;
  gridHeightMm: number;
  gridXmm: number;
  gridYmm: number;
  actualKnitWidthCm: number;
  actualKnitHeightCm: number;
  actualKnitWidthIn: number;
  actualKnitHeightIn: number;
  widthToHeightRatio: number;
  heightToWidthRatio: number;
  stitchToRowLabel: string;
  exportDpi: number;
  scaleFactorPercent: number;
};

export function computeKnittingLayout(input: KnittingLayoutInput): KnittingLayout {
  const s = clampGaugeValue(input.stitchesPerSwatch);
  const r = clampGaugeValue(input.rowsPerSwatch);
  const marginMm = clampMarginMm(input.marginMm);
  const swatchMm = SWATCH_MM[input.unitMode];

  const basePaper = PAPER_SIZES[input.paperSize];
  const paperWidthMm =
    input.orientation === 'portrait' ? basePaper.widthMm : basePaper.heightMm;
  const paperHeightMm =
    input.orientation === 'portrait' ? basePaper.heightMm : basePaper.widthMm;

  const headerReserveMm = input.showNotesHeader ? 16 : 5;
  const footerReserveMm = 14; // calibration bar + spec line
  const axisReserveMm = input.numberingMode === 'none' ? 2 : 7;

  const printableWidthMm = Math.max(40, paperWidthMm - marginMm * 2 - axisReserveMm * 2);
  const printableHeightMm = Math.max(
    40,
    paperHeightMm - marginMm * 2 - headerReserveMm - footerReserveMm - axisReserveMm,
  );

  const trueCellWidthMm = swatchMm / s;
  const trueCellHeightMm = swatchMm / r;

  const ratioInfo = formatSimplifiedRatio(s, r);

  let columns: number;
  let rows: number;
  let cellWidthMm: number;
  let cellHeightMm: number;
  let scaleFactorPercent: number;

  if (input.scaleMode === 'true_scale') {
    columns = Math.max(4, Math.min(120, Math.floor(printableWidthMm / trueCellWidthMm)));
    rows = Math.max(4, Math.min(140, Math.floor(printableHeightMm / trueCellHeightMm)));
    cellWidthMm = trueCellWidthMm;
    cellHeightMm = trueCellHeightMm;
    scaleFactorPercent = 100;
  } else {
    columns = clampChartCount(input.targetColumns, 36);
    rows = clampChartCount(input.targetRows, 44);
    const maxScaleX = printableWidthMm / (columns * trueCellWidthMm);
    const maxScaleY = printableHeightMm / (rows * trueCellHeightMm);
    const fitScale = Math.min(maxScaleX, maxScaleY);
    cellWidthMm = trueCellWidthMm * fitScale;
    cellHeightMm = trueCellHeightMm * fitScale;
    scaleFactorPercent = Math.round(fitScale * 100);
  }

  const gridWidthMm = columns * cellWidthMm;
  const gridHeightMm = rows * cellHeightMm;

  const gridXmm = (paperWidthMm - gridWidthMm) / 2;
  const availableTop = marginMm + headerReserveMm;
  const availableBottom = paperHeightMm - marginMm - footerReserveMm - axisReserveMm;
  const gridYmm = availableTop + Math.max(0, (availableBottom - availableTop - gridHeightMm) / 2);

  const actualKnitWidthMm = columns * trueCellWidthMm;
  const actualKnitHeightMm = rows * trueCellHeightMm;

  // Pick crisp print DPI while keeping raster canvas within safe browser memory (< 3600px max side)
  const maxPaperSideIn = Math.max(paperWidthMm, paperHeightMm) / INCH_MM;
  const exportDpi = maxPaperSideIn * 300 <= 3600 ? 300 : Math.floor(3600 / maxPaperSideIn);

  return {
    paperWidthMm: round2(paperWidthMm),
    paperHeightMm: round2(paperHeightMm),
    marginMm: round2(marginMm),
    headerReserveMm: round2(headerReserveMm),
    footerReserveMm: round2(footerReserveMm),
    axisReserveMm: round2(axisReserveMm),
    printableWidthMm: round2(printableWidthMm),
    printableHeightMm: round2(printableHeightMm),
    columns,
    rows,
    cellWidthMm: round3(cellWidthMm),
    cellHeightMm: round3(cellHeightMm),
    trueCellWidthMm: round3(trueCellWidthMm),
    trueCellHeightMm: round3(trueCellHeightMm),
    gridWidthMm: round2(gridWidthMm),
    gridHeightMm: round2(gridHeightMm),
    gridXmm: round2(gridXmm),
    gridYmm: round2(gridYmm),
    actualKnitWidthCm: round1(actualKnitWidthMm / 10),
    actualKnitHeightCm: round1(actualKnitHeightMm / 10),
    actualKnitWidthIn: round1(actualKnitWidthMm / INCH_MM),
    actualKnitHeightIn: round1(actualKnitHeightMm / INCH_MM),
    widthToHeightRatio: ratioInfo.widthToHeight,
    heightToWidthRatio: ratioInfo.heightToWidth,
    stitchToRowLabel: ratioInfo.stitchToRowLabel,
    exportDpi,
    scaleFactorPercent,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

export function buildStarterMotif(
  motif: KnittingMotifId,
  columns: number,
  rows: number,
): Int8Array {
  const cells = new Int8Array(columns * rows).fill(-1);
  if (motif === 'blank') return cells;

  const cx = (columns - 1) / 2;
  const cy = (rows - 1) / 2;

  if (motif === 'heart') {
    const scale = Math.min(columns, rows) * 0.42;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        // Compensate gently so classic heart sits cleanly on chart coordinates
        const nx = (x - cx) / Math.max(1, scale);
        const ny = (cy - y) / Math.max(1, scale * 0.92);
        const f = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * ny * ny * ny;
        if (f <= 0) {
          cells[y * columns + x] = 2; // Terracotta rust
        }
      }
    }
    return cells;
  }

  if (motif === 'cable_diamond') {
    const halfW = Math.max(4, Math.floor(columns * 0.36));
    const halfH = Math.max(5, Math.floor(rows * 0.4));
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const dx = Math.abs(x - cx) / halfW;
        const dy = Math.abs(y - cy) / halfH;
        const d = dx + dy;
        if (Math.abs(d - 1) <= 0.14 || Math.abs(d - 0.5) <= 0.12) {
          cells[y * columns + x] = 5; // Indigo Navy
        } else if (d <= 0.16) {
          cells[y * columns + x] = 3; // Mustard Gold
        }
      }
    }
    return cells;
  }

  // Fair Isle geometric star band repeated cleanly
  const periodX = Math.max(8, Math.min(14, Math.round(columns / 3)));
  const periodY = 12;
  const bandStart = Math.max(0, Math.floor((rows - periodY) / 2));
  for (let y = bandStart; y < Math.min(rows, bandStart + periodY); y++) {
    const ly = y - bandStart;
    for (let x = 0; x < columns; x++) {
      const lx = x % periodX;
      const midX = (periodX - 1) / 2;
      const midY = (periodY - 1) / 2;
      const manhattan = Math.abs(lx - midX) + Math.abs(ly - midY);
      if (ly === 0 || ly === periodY - 1) {
        cells[y * columns + x] = 4; // Pine border
      } else if (Math.abs(manhattan - Math.round(periodY * 0.35)) <= 0.55) {
        cells[y * columns + x] = 2; // Terracotta diamond
      } else if (Math.abs(lx - midX) <= 0.6 && Math.abs(ly - midY) <= 0.6) {
        cells[y * columns + x] = 3; // Gold center
      }
    }
  }
  return cells;
}

export type PaintedSummary = {
  filledCount: number;
  bySwatch: { index: number; swatch: YarnSwatch; count: number; percent: number }[];
};

export function summarizePaintedCells(cells: Int8Array): PaintedSummary {
  const counts = new Map<number, number>();
  let filledCount = 0;
  for (let i = 0; i < cells.length; i++) {
    const v = cells[i];
    if (v >= 0 && v < YARN_SWATCHES.length) {
      filledCount++;
      counts.set(v, (counts.get(v) ?? 0) + 1);
    }
  }
  const bySwatch = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([index, count]) => ({
      index,
      swatch: YARN_SWATCHES[index],
      count,
      percent: filledCount > 0 ? Math.round((count / filledCount) * 1000) / 10 : 0,
    }));
  return { filledCount, bySwatch };
}

export function getRowLabelForDisplay(
  gridRowIndex: number,
  totalRows: number,
  numberingMode: NumberingMode,
): { num: number; side: 'left' | 'right' | 'both' | 'none' } {
  if (numberingMode === 'none') return { num: 0, side: 'none' };
  if (numberingMode === 'top_left') {
    return { num: gridRowIndex + 1, side: 'left' };
  }
  const bottomUp = totalRows - gridRowIndex;
  if (numberingMode === 'round') {
    return { num: bottomUp, side: 'right' };
  }
  // flat knitting: odd RS rows on right, even WS rows on left
  return { num: bottomUp, side: bottomUp % 2 === 1 ? 'right' : 'left' };
}

export function getColLabelForDisplay(
  gridColIndex: number,
  totalCols: number,
  numberingMode: NumberingMode,
): number {
  if (numberingMode === 'top_left') return gridColIndex + 1;
  return totalCols - gridColIndex;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export type BuildSvgOptions = {
  layout: KnittingLayout;
  unitMode: GaugeUnitMode;
  stitchesPerSwatch: number;
  rowsPerSwatch: number;
  majorInterval: number;
  showCenterLines: boolean;
  showStitchGlyph: boolean;
  showNotesHeader: boolean;
  projectTitle: string;
  lineTheme: LineThemeId;
  numberingMode: NumberingMode;
  cells: Int8Array;
};

export function buildKnittingSvg(options: BuildSvgOptions): string {
  const { layout, majorInterval, showCenterLines, showStitchGlyph, numberingMode, cells } = options;
  const theme = LINE_THEMES[options.lineTheme];
  const swatchUnitLabel = options.unitMode === 'swatch4in' ? '4 in' : '10 cm';
  const titleText =
    options.projectTitle.trim() ||
    `Pixvael Knitting Graph Paper · ${options.stitchesPerSwatch} sts × ${options.rowsPerSwatch} rows / ${swatchUnitLabel}`;

  const lines: string[] = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${layout.paperWidthMm}mm" height="${layout.paperHeightMm}mm" viewBox="0 0 ${layout.paperWidthMm} ${layout.paperHeightMm}">`,
    `<rect x="0" y="0" width="${layout.paperWidthMm}" height="${layout.paperHeightMm}" fill="#ffffff"/>`,
  ];

  // Header notes strip
  if (options.showNotesHeader) {
    const hy = layout.marginMm + 5;
    lines.push(
      `<text x="${layout.marginMm}" y="${hy}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="3.6" font-weight="700" fill="${theme.text}">${escapeXml(titleText)}</text>`,
    );
    const meta = `Gauge: ${options.stitchesPerSwatch} sts × ${options.rowsPerSwatch} rows per ${swatchUnitLabel} | Ratio ${layout.stitchToRowLabel} | ${layout.columns} sts × ${layout.rows} rows (${layout.actualKnitWidthCm}×${layout.actualKnitHeightCm} cm) | Scale ${layout.scaleFactorPercent}%`;
    lines.push(
      `<text x="${layout.marginMm}" y="${hy + 4.4}" font-family="ui-monospace, monospace" font-size="2.35" fill="${theme.major}">${escapeXml(meta)}</text>`,
    );
    lines.push(
      `<line x1="${layout.marginMm}" y1="${hy + 6.4}" x2="${layout.paperWidthMm - layout.marginMm}" y2="${hy + 6.4}" stroke="${theme.minor}" stroke-width="0.25"/>`,
    );
  }

  const gx = layout.gridXmm;
  const gy = layout.gridYmm;
  const gw = layout.gridWidthMm;
  const gh = layout.gridHeightMm;
  const cw = layout.cellWidthMm;
  const ch = layout.cellHeightMm;

  // Painted cells
  for (let y = 0; y < layout.rows; y++) {
    for (let x = 0; x < layout.columns; x++) {
      const idx = cells[y * layout.columns + x];
      if (idx >= 0 && idx < YARN_SWATCHES.length) {
        const sw = YARN_SWATCHES[idx];
        lines.push(
          `<rect x="${round3(gx + x * cw)}" y="${round3(gy + y * ch)}" width="${round3(cw)}" height="${round3(ch)}" fill="${sw.hex}"/>`,
        );
      }
      if (showStitchGlyph && cw >= 2.6 && ch >= 2.0) {
        const cx = gx + (x + 0.5) * cw;
        const cyTop = gy + y * ch + ch * 0.25;
        const cyBot = gy + y * ch + ch * 0.78;
        const dx = cw * 0.24;
        lines.push(
          `<path d="M${round3(cx - dx)} ${round3(cyTop)} L${round3(cx)} ${round3(cyBot)} L${round3(cx + dx)} ${round3(cyTop)}" fill="none" stroke="${theme.minor}" stroke-opacity="0.32" stroke-width="0.14"/>`,
        );
      }
    }
  }

  // Minor gridlines
  for (let x = 0; x <= layout.columns; x++) {
    const px = round3(gx + x * cw);
    lines.push(
      `<line x1="${px}" y1="${gy}" x2="${px}" y2="${round3(gy + gh)}" stroke="${theme.minor}" stroke-width="0.15"/>`,
    );
  }
  for (let y = 0; y <= layout.rows; y++) {
    const py = round3(gy + y * ch);
    lines.push(
      `<line x1="${gx}" y1="${py}" x2="${round3(gx + gw)}" y2="${py}" stroke="${theme.minor}" stroke-width="0.15"/>`,
    );
  }

  // Major interval lines counted from knitting origin
  if (majorInterval > 0) {
    for (let x = 0; x <= layout.columns; x++) {
      const countFromOrigin = numberingMode === 'top_left' ? x : layout.columns - x;
      if (countFromOrigin > 0 && countFromOrigin < layout.columns && countFromOrigin % majorInterval === 0) {
        const px = round3(gx + x * cw);
        lines.push(
          `<line x1="${px}" y1="${gy}" x2="${px}" y2="${round3(gy + gh)}" stroke="${theme.major}" stroke-width="0.35"/>`,
        );
      }
    }
    for (let y = 0; y <= layout.rows; y++) {
      const countFromOrigin = numberingMode === 'top_left' ? y : layout.rows - y;
      if (countFromOrigin > 0 && countFromOrigin < layout.rows && countFromOrigin % majorInterval === 0) {
        const py = round3(gy + y * ch);
        lines.push(
          `<line x1="${gx}" y1="${py}" x2="${round3(gx + gw)}" y2="${py}" stroke="${theme.major}" stroke-width="0.35"/>`,
        );
      }
    }
  }

  // Center fold lines
  if (showCenterLines) {
    const midX = round3(gx + gw / 2);
    const midY = round3(gy + gh / 2);
    lines.push(
      `<line x1="${midX}" y1="${gy}" x2="${midX}" y2="${round3(gy + gh)}" stroke="${theme.center}" stroke-width="0.38" stroke-dasharray="1.4 1.0"/>`,
    );
    lines.push(
      `<line x1="${gx}" y1="${midY}" x2="${round3(gx + gw)}" y2="${midY}" stroke="${theme.center}" stroke-width="0.38" stroke-dasharray="1.4 1.0"/>`,
    );
  }

  // Outer border
  lines.push(
    `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${theme.border}" stroke-width="0.45"/>`,
  );

  // Numbering
  if (numberingMode !== 'none') {
    const fontSize = Math.max(1.5, Math.min(2.4, ch * 0.56));
    const stepX = layout.columns > 55 ? 5 : majorInterval > 0 ? Math.min(5, majorInterval) : 1;
    const stepY = layout.rows > 65 ? 5 : 1;

    for (let y = 0; y < layout.rows; y++) {
      const rowInfo = getRowLabelForDisplay(y, layout.rows, numberingMode);
      if (stepY > 1 && rowInfo.num % stepY !== 0 && rowInfo.num !== 1 && rowInfo.num !== layout.rows) {
        continue;
      }
      const cy = round3(gy + (y + 0.5) * ch + fontSize * 0.34);
      if (rowInfo.side === 'right') {
        lines.push(
          `<text x="${round3(gx + gw + 1.3)}" y="${cy}" font-family="ui-monospace, monospace" font-size="${round2(fontSize)}" fill="${theme.text}">${rowInfo.num}</text>`,
        );
      } else if (rowInfo.side === 'left') {
        lines.push(
          `<text x="${round3(gx - 1.3)}" y="${cy}" text-anchor="end" font-family="ui-monospace, monospace" font-size="${round2(fontSize)}" fill="${theme.text}">${rowInfo.num}</text>`,
        );
      }
    }

    for (let x = 0; x < layout.columns; x++) {
      const colNum = getColLabelForDisplay(x, layout.columns, numberingMode);
      if (stepX > 1 && colNum % stepX !== 0 && colNum !== 1 && colNum !== layout.columns) {
        continue;
      }
      const cx = round3(gx + (x + 0.5) * cw);
      lines.push(
        `<text x="${cx}" y="${round3(gy + gh + fontSize + 1.3)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="${round2(fontSize)}" fill="${theme.text}">${colNum}</text>`,
      );
    }
  }

  // Bottom 1-inch (25.4 mm) & 5 cm (50 mm) calibration rulers
  const ry = layout.paperHeightMm - layout.marginMm - 6.2;
  const rx = layout.marginMm;
  lines.push(
    `<rect x="${rx}" y="${ry}" width="${INCH_MM}" height="2.6" fill="none" stroke="${theme.border}" stroke-width="0.3"/>`,
  );
  lines.push(
    `<line x1="${round3(rx + INCH_MM / 2)}" y1="${ry}" x2="${round3(rx + INCH_MM / 2)}" y2="${ry + 2.6}" stroke="${theme.border}" stroke-width="0.22"/>`,
  );
  lines.push(
    `<text x="${round3(rx + INCH_MM + 1.6)}" y="${round3(ry + 2.1)}" font-family="ui-monospace, monospace" font-size="2.2" fill="${theme.text}">1 in (25.4 mm) check bar</text>`,
  );

  const rx5 = rx + 68;
  if (rx5 + 56 < layout.paperWidthMm - layout.marginMm) {
    lines.push(
      `<rect x="${rx5}" y="${ry}" width="50" height="2.6" fill="none" stroke="${theme.border}" stroke-width="0.3"/>`,
    );
    for (let cm = 1; cm < 5; cm++) {
      lines.push(
        `<line x1="${rx5 + cm * 10}" y1="${ry}" x2="${rx5 + cm * 10}" y2="${ry + 2.6}" stroke="${theme.border}" stroke-width="0.2"/>`,
      );
    }
    lines.push(
      `<text x="${rx5 + 51.6}" y="${round3(ry + 2.1)}" font-family="ui-monospace, monospace" font-size="2.2" fill="${theme.text}">5 cm</text>`,
    );
  }

  lines.push(
    `<text x="${layout.paperWidthMm - layout.marginMm}" y="${round3(ry + 2.1)}" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="2.1" fill="${theme.minor}">pixvael.com/knitting-graph-paper · print at 100% scale</text>`,
  );

  lines.push(`</svg>`);
  return lines.join('\n');
}

export function buildKnittingCsv(options: {
  layout: KnittingLayout;
  unitMode: GaugeUnitMode;
  stitchesPerSwatch: number;
  rowsPerSwatch: number;
  projectTitle: string;
  cells: Int8Array;
}): string {
  const { layout, cells } = options;
  const swatchUnit = options.unitMode === 'swatch4in' ? '4 in (101.6 mm)' : '10 cm (100 mm)';
  const rows: string[] = [
    'Section,Key,Value',
    `Project,Title,"${(options.projectTitle.trim() || 'Knitting Graph Paper').replaceAll('"', '""')}"`,
    `Gauge,Swatch_Reference,"${swatchUnit}"`,
    `Gauge,Stitches_Per_Swatch,${options.stitchesPerSwatch}`,
    `Gauge,Rows_Per_Swatch,${options.rowsPerSwatch}`,
    `Ratio,Width_to_Height,${layout.widthToHeightRatio}`,
    `Ratio,Stitch_to_Row_Label,"${layout.stitchToRowLabel}"`,
    `Cell,True_Stitch_Width_mm,${layout.trueCellWidthMm}`,
    `Cell,True_Row_Height_mm,${layout.trueCellHeightMm}`,
    `Cell,Printed_Width_mm,${layout.cellWidthMm}`,
    `Cell,Printed_Height_mm,${layout.cellHeightMm}`,
    `Sheet,Paper_mm,"${layout.paperWidthMm} x ${layout.paperHeightMm}"`,
    `Sheet,Columns_x_Rows,"${layout.columns} x ${layout.rows}"`,
    `Sheet,Scale_Percent,${layout.scaleFactorPercent}`,
    `Project_Size,Width_x_Height_cm,"${layout.actualKnitWidthCm} x ${layout.actualKnitHeightCm}"`,
    `Project_Size,Width_x_Height_in,"${layout.actualKnitWidthIn} x ${layout.actualKnitHeightIn}"`,
  ];

  const painted = summarizePaintedCells(cells);
  if (painted.filledCount > 0) {
    rows.push('');
    rows.push('Yarn_Summary,Code,Color,Hex,Stitches,Share%');
    for (const item of painted.bySwatch) {
      rows.push(
        `Yarn,${item.swatch.code},"${item.swatch.label}",${item.swatch.hex},${item.count},${item.percent}`,
      );
    }
    rows.push('');
    rows.push('Chart_Row,Stitch_Codes_Left_To_Right');
    for (let y = 0; y < layout.rows; y++) {
      const bottomUpRow = layout.rows - y;
      const tokens: string[] = [];
      for (let x = 0; x < layout.columns; x++) {
        const v = cells[y * layout.columns + x];
        tokens.push(v >= 0 && v < YARN_SWATCHES.length ? YARN_SWATCHES[v].code : '.');
      }
      rows.push(`Row_${bottomUpRow},"${tokens.join(' ')}"`);
    }
  }

  return `${rows.join('\n')}\n`;
}
