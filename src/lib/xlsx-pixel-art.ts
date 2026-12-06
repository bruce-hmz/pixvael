// Zero-dependency OOXML (.xlsx) generator for Spreadsheet Pixel Art.
// Supports two workbook modes compatible with Microsoft Excel, Google Sheets,
// LibreOffice Calc, and Apple Numbers:
//   1. "colored" — direct solid-colored pixel cells + Palette Legend tab
//   2. "color-by-number" — live numbered grid + Blank Student Worksheet with
//      real OOXML <conditionalFormatting> + <dxfs> rules + Color Key tab.

import { crc32 } from '@/lib/gzip';
import type { PatternGrid } from '@/lib/craft-patterns';

export type SpreadsheetWorkbookMode = 'colored' | 'color-by-number';

export type XlsxExportOptions = {
  mode: SpreadsheetWorkbookMode;
  hideNumbersWhenColored?: boolean;
  showGridlines?: boolean;
  title?: string;
};

const TEXT_ENCODER = new TextEncoder();

export function colIndexToExcelName(index: number): string {
  if (index < 0 || !Number.isInteger(index)) {
    throw new RangeError(`Invalid Excel column index: ${index}`);
  }
  let n = index + 1;
  let name = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function hexToArgb(hex: string): string {
  const clean = hex.replace(/^#/, '').toUpperCase();
  if (!/^[0-9A-F]{6}$/.test(clean)) return 'FFCCCCCC';
  return `FF${clean}`;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace(/^#/, '');
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

/**
 * Spec-compliant uncompressed (STORED method 0) PKZIP builder reusing crc32.
 * Produces valid .xlsx archives readable by Excel, Google Sheets, and unzip.
 */
export function buildStoredZip(
  entries: { name: string; data: Uint8Array }[],
): Uint8Array {
  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = TEXT_ENCODER.encode(entry.name);
    const data = entry.data;
    const checksum = crc32(data);
    const size = data.length >>> 0;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // signature
    lv.setUint16(4, 20, true); // version needed (2.0)
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression: 0 (stored)
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0x5821, true); // mod date (2024-01-01)
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true); // extra length
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, data);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true); // signature
    cv.setUint16(4, 20, true); // version made by
    cv.setUint16(6, 20, true); // version needed
    cv.setUint16(8, 0x0800, true); // UTF-8 flag
    cv.setUint16(10, 0, true); // stored
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5821, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true); // local header offset
    centralHeader.set(nameBytes, 46);
    centralChunks.push(centralHeader);

    offset += localHeader.length + data.length;
  }

  const centralOffset = offset;
  let centralSize = 0;
  for (const c of centralChunks) centralSize += c.length;

  // End of Central Directory (22 bytes)
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, centralOffset, true);
  ev.setUint16(20, 0, true);

  const totalSize = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalSize);
  let pos = 0;
  for (const chunk of localChunks) {
    out.set(chunk, pos);
    pos += chunk.length;
  }
  for (const chunk of centralChunks) {
    out.set(chunk, pos);
    pos += chunk.length;
  }
  out.set(eocd, pos);
  return out;
}

function buildStylesXml(
  paletteHexes: string[],
  hideNumbersWhenColored: boolean,
): string {
  // Fill 0 = none, Fill 1 = gray125 (required by Excel OOXML spec), Fill 2+ = palette colors
  const fills: string[] = [
    '<fill><patternFill patternType="none"/></fill>',
    '<fill><patternFill patternType="gray125"/></fill>',
    ...paletteHexes.map(
      (hex) =>
        `<fill><patternFill patternType="solid"><fgColor rgb="${hexToArgb(hex)}"/><bgColor indexed="64"/></patternFill></fill>`,
    ),
  ];

  // Fonts: 0=default, 1=bold header, 2=muted number, 3=white centered, 4=dark centered
  const fonts = [
    '<font><sz val="10"/><color rgb="FF17171A"/><name val="Calibri"/></font>',
    '<font><b/><sz val="10"/><color rgb="FF17171A"/><name val="Calibri"/></font>',
    '<font><sz val="9"/><color rgb="FF71717A"/><name val="Calibri"/></font>',
    '<font><sz val="9"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>',
    '<font><sz val="9"/><color rgb="FF17171A"/><name val="Calibri"/></font>',
  ];

  // Borders: 0=none, 1=thin light border for worksheets & legend
  const borders = [
    '<border><left/><right/><top/><bottom/><diagonal/></border>',
    '<border><left style="thin"><color rgb="FFD4D4D8"/></left><right style="thin"><color rgb="FFD4D4D8"/></right><top style="thin"><color rgb="FFD4D4D8"/></top><bottom style="thin"><color rgb="FFD4D4D8"/></bottom><diagonal/></border>',
  ];

  // cellXfs:
  // 0 = default
  // 1 = bold header
  // 2 = student grid blank cell (centered + thin border + muted font)
  // 3.. = solid palette color style (index 3 + k)
  const cellXfs: string[] = [
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>',
    '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>',
    ...paletteHexes.map((hex, k) => {
      const fontId = isDarkHex(hex) ? 3 : 4;
      return `<xf numFmtId="0" fontId="${fontId}" fillId="${2 + k}" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>`;
    }),
  ];

  // Differential formats (<dxfs>) for <conditionalFormatting> rules in Color-by-Number mode
  const dxfs: string[] = paletteHexes.map((hex) => {
    const argb = hexToArgb(hex);
    const fontArgb = hideNumbersWhenColored
      ? argb
      : isDarkHex(hex)
        ? 'FFFFFFFF'
        : 'FF17171A';
    return `<dxf><font><color rgb="${fontArgb}"/></font><fill><patternFill patternType="solid"><fgColor rgb="${argb}"/><bgColor rgb="${argb}"/></patternFill></fill></dxf>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
    `<fonts count="${fonts.length}">${fonts.join('')}</fonts>`,
    `<fills count="${fills.length}">${fills.join('')}</fills>`,
    `<borders count="${borders.length}">${borders.join('')}</borders>`,
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>',
    `<cellXfs count="${cellXfs.length}">${cellXfs.join('')}</cellXfs>`,
    `<dxfs count="${dxfs.length}">${dxfs.join('')}</dxfs>`,
    '</styleSheet>',
  ].join('');
}

function buildPixelSheetXml(params: {
  grid: PatternGrid;
  sheetKind: 'colored' | 'cbn-filled' | 'cbn-blank';
  showGridlines: boolean;
}): string {
  const { grid, sheetKind, showGridlines } = params;
  const colNames = Array.from({ length: grid.width }, (_, x) => colIndexToExcelName(x));
  const lastCol = colNames[grid.width - 1];
  const sqref = `A1:${lastCol}${grid.height}`;

  const colsXml = `<cols><col min="1" max="${grid.width}" width="2.8" customWidth="1"/></cols>`;
  const rowsXml: string[] = [];

  for (let y = 0; y < grid.height; y++) {
    const rowNum = y + 1;
    const cellsXml: string[] = [];
    for (let x = 0; x < grid.width; x++) {
      const colorIdx = grid.cells[y * grid.width + x];
      const ref = `${colNames[x]}${rowNum}`;
      if (sheetKind === 'colored') {
        if (colorIdx >= 0 && colorIdx < grid.palette.length) {
          cellsXml.push(`<c r="${ref}" s="${3 + colorIdx}"/>`);
        }
      } else if (sheetKind === 'cbn-filled') {
        if (colorIdx >= 0 && colorIdx < grid.palette.length) {
          cellsXml.push(`<c r="${ref}" s="2"><v>${colorIdx + 1}</v></c>`);
        } else {
          cellsXml.push(`<c r="${ref}" s="2"/>`);
        }
      } else {
        // Blank student sheet with borders and pre-wired conditional formatting
        cellsXml.push(`<c r="${ref}" s="2"/>`);
      }
    }
    rowsXml.push(
      `<row r="${rowNum}" ht="16.5" customHeight="1">${cellsXml.join('')}</row>`,
    );
  }

  let cfXml = '';
  if (sheetKind !== 'colored') {
    const rules = grid.palette
      .map(
        (_, k) =>
          `<cfRule type="cellIs" dxfId="${k}" priority="${k + 1}" operator="equal"><formula>${k + 1}</formula></cfRule>`,
      )
      .join('');
    cfXml = `<conditionalFormatting sqref="${sqref}">${rules}</conditionalFormatting>`;
  }

  return [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
    `<sheetViews><sheetView tabSelected="${sheetKind !== 'cbn-blank' ? 1 : 0}" showGridLines="${showGridlines ? 1 : 0}" workbookViewId="0"/></sheetViews>`,
    '<sheetFormatPr defaultRowHeight="16.5"/>',
    colsXml,
    `<sheetData>${rowsXml.join('')}</sheetData>`,
    cfXml,
    '</worksheet>',
  ].join('');
}

function buildLegendSheetXml(grid: PatternGrid): string {
  const counts = new Int32Array(grid.palette.length);
  let total = 0;
  for (let i = 0; i < grid.cells.length; i++) {
    const idx = grid.cells[i];
    if (idx >= 0 && idx < counts.length) {
      counts[idx]++;
      total++;
    }
  }

  const rows: string[] = [
    `<row r="1" ht="20" customHeight="1">` +
      `<c r="A1" s="1" t="inlineStr"><is><t>Number</t></is></c>` +
      `<c r="B1" s="1" t="inlineStr"><is><t>Swatch</t></is></c>` +
      `<c r="C1" s="1" t="inlineStr"><is><t>Hex Color</t></is></c>` +
      `<c r="D1" s="1" t="inlineStr"><is><t>Cells</t></is></c>` +
      `<c r="E1" s="1" t="inlineStr"><is><t>Share %</t></is></c>` +
      `</row>`,
  ];

  grid.palette.forEach((color, idx) => {
    const r = idx + 2;
    const count = counts[idx];
    const pct = total > 0 ? Math.round((count / total) * 1000) / 10 : 0;
    rows.push(
      `<row r="${r}" ht="18" customHeight="1">` +
        `<c r="A${r}" s="2"><v>${idx + 1}</v></c>` +
        `<c r="B${r}" s="${3 + idx}" t="inlineStr"><is><t>${idx + 1}</t></is></c>` +
        `<c r="C${r}" s="0" t="inlineStr"><is><t>${escapeXml(color.hex.toUpperCase())}</t></is></c>` +
        `<c r="D${r}" s="0"><v>${count}</v></c>` +
        `<c r="E${r}" s="0" t="inlineStr"><is><t>${pct}%</t></is></c>` +
        `</row>`,
    );
  });

  const infoRow = grid.palette.length + 3;
  rows.push(
    `<row r="${infoRow}">` +
      `<c r="A${infoRow}" t="inlineStr"><is><t>${escapeXml(
        `Created with Pixvael (${grid.width}x${grid.height} grid, ${total} filled cells). Works in Excel & Google Sheets.`,
      )}</t></is></c>` +
      `</row>`,
  );

  return [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
    '<sheetViews><sheetView workbookViewId="0"/></sheetViews>',
    '<cols><col min="1" max="1" width="10" customWidth="1"/><col min="2" max="2" width="10" customWidth="1"/><col min="3" max="3" width="14" customWidth="1"/><col min="4" max="5" width="12" customWidth="1"/></cols>',
    `<sheetData>${rows.join('')}</sheetData>`,
    '</worksheet>',
  ].join('');
}

/**
 * Builds a complete, spec-compliant .xlsx workbook binary in the browser.
 */
export function buildSpreadsheetPixelArtXlsx(
  grid: PatternGrid,
  options: XlsxExportOptions,
): Uint8Array {
  if (grid.width <= 0 || grid.height <= 0) {
    throw new RangeError(`Invalid spreadsheet grid size: ${grid.width}x${grid.height}`);
  }
  const hideNumbers = options.hideNumbersWhenColored ?? true;
  const showGridlines = options.showGridlines ?? options.mode === 'color-by-number';

  const sheets: { name: string; xml: string }[] =
    options.mode === 'colored'
      ? [
          {
            name: 'Pixel Art',
            xml: buildPixelSheetXml({ grid, sheetKind: 'colored', showGridlines }),
          },
          {
            name: 'Color Key',
            xml: buildLegendSheetXml(grid),
          },
        ]
      : [
          {
            name: 'Color by Number',
            xml: buildPixelSheetXml({ grid, sheetKind: 'cbn-filled', showGridlines: true }),
          },
          {
            name: 'Blank Student Grid',
            xml: buildPixelSheetXml({ grid, sheetKind: 'cbn-blank', showGridlines: true }),
          },
          {
            name: 'Color Key',
            xml: buildLegendSheetXml(grid),
          },
        ];

  const contentTypesXml = [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
    '<Default Extension="xml" ContentType="application/xml"/>',
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
    ...sheets.map(
      (_, i) =>
        `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`,
    ),
    '</Types>',
  ].join('');

  const rootRelsXml = [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>',
    '</Relationships>',
  ].join('');

  const workbookXml = [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">',
    '<sheets>',
    ...sheets.map(
      (s, i) =>
        `<sheet name="${escapeXml(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`,
    ),
    '</sheets>',
    '</workbook>',
  ].join('');

  const wbRelsXml = [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
    ...sheets.map(
      (_, i) =>
        `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`,
    ),
    `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
    '</Relationships>',
  ].join('');

  const stylesXml = buildStylesXml(
    grid.palette.map((c) => c.hex),
    hideNumbers,
  );

  const zipEntries: { name: string; data: Uint8Array }[] = [
    { name: '[Content_Types].xml', data: TEXT_ENCODER.encode(contentTypesXml) },
    { name: '_rels/.rels', data: TEXT_ENCODER.encode(rootRelsXml) },
    { name: 'xl/workbook.xml', data: TEXT_ENCODER.encode(workbookXml) },
    { name: 'xl/_rels/workbook.xml.rels', data: TEXT_ENCODER.encode(wbRelsXml) },
    { name: 'xl/styles.xml', data: TEXT_ENCODER.encode(stylesXml) },
    ...sheets.map((s, i) => ({
      name: `xl/worksheets/sheet${i + 1}.xml`,
      data: TEXT_ENCODER.encode(s.xml),
    })),
  ];

  return buildStoredZip(zipEntries);
}

/** Builds a numeric matrix CSV (1..N color numbers, blank for empty) for quick pasting */
export function buildSpreadsheetNumberCsv(grid: PatternGrid): string {
  const lines: string[] = [];
  for (let y = 0; y < grid.height; y++) {
    const row: string[] = [];
    for (let x = 0; x < grid.width; x++) {
      const val = grid.cells[y * grid.width + x];
      row.push(val >= 0 ? String(val + 1) : '');
    }
    lines.push(row.join(','));
  }
  return lines.join('\n');
}
