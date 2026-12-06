import assert from 'node:assert/strict';
import { test } from 'vitest';
import type { PatternGrid } from '../src/lib/craft-patterns';
import {
  buildSpreadsheetNumberCsv,
  buildSpreadsheetPixelArtXlsx,
  colIndexToExcelName,
} from '../src/lib/xlsx-pixel-art';

function parseStoredZipEntries(bytes: Uint8Array): Map<string, string> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const decoder = new TextDecoder();
  const files = new Map<string, string>();
  let offset = 0;
  while (offset + 4 <= bytes.length && view.getUint32(offset, true) === 0x04034b50) {
    const compSize = view.getUint32(offset + 18, true);
    const nameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const name = decoder.decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
    const dataStart = offset + 30 + nameLen + extraLen;
    const content = decoder.decode(bytes.subarray(dataStart, dataStart + compSize));
    files.set(name, content);
    offset = dataStart + compSize;
  }
  // Verify Central Directory follows local headers
  assert.equal(view.getUint32(offset, true), 0x02014b50);
  // Verify End of Central Directory signature at tail
  assert.equal(view.getUint32(bytes.length - 22, true), 0x06054b50);
  return files;
}

const sampleGrid: PatternGrid = {
  width: 3,
  height: 2,
  cells: new Int16Array([0, 1, -1, 1, 0, 1]),
  palette: [
    { code: '1', name: 'Red', rgb: { r: 220, g: 38, b: 38 }, hex: '#dc2626' },
    { code: '2', name: 'Blue', rgb: { r: 37, g: 99, b: 235 }, hex: '#2563eb' },
  ],
};

test('colIndexToExcelName converts 0-based indices across single and double letters', () => {
  assert.equal(colIndexToExcelName(0), 'A');
  assert.equal(colIndexToExcelName(25), 'Z');
  assert.equal(colIndexToExcelName(26), 'AA');
  assert.equal(colIndexToExcelName(51), 'AZ');
  assert.equal(colIndexToExcelName(52), 'BA');
});

test('colored mode exports valid .xlsx ZIP with Pixel Art and Color Key sheets', () => {
  const bytes = buildSpreadsheetPixelArtXlsx(sampleGrid, { mode: 'colored' });
  const files = parseStoredZipEntries(bytes);

  assert.ok(files.has('[Content_Types].xml'));
  assert.ok(files.has('xl/workbook.xml'));
  assert.ok(files.has('xl/styles.xml'));
  assert.ok(files.has('xl/worksheets/sheet1.xml'));
  assert.ok(files.has('xl/worksheets/sheet2.xml'));

  const styles = files.get('xl/styles.xml')!;
  assert.match(styles, /FFDC2626/);
  assert.match(styles, /FF2563EB/);

  const sheet1 = files.get('xl/worksheets/sheet1.xml')!;
  assert.match(sheet1, /r="A1" s="3"/);
  assert.match(sheet1, /r="B1" s="4"/);
  assert.doesNotMatch(sheet1, /r="C1"/); // transparent cell omitted
});

test('color-by-number mode includes 3 tabs and real OOXML conditionalFormatting + dxfs', () => {
  const bytes = buildSpreadsheetPixelArtXlsx(sampleGrid, {
    mode: 'color-by-number',
    hideNumbersWhenColored: true,
  });
  const files = parseStoredZipEntries(bytes);

  assert.ok(files.has('xl/worksheets/sheet1.xml'));
  assert.ok(files.has('xl/worksheets/sheet2.xml'));
  assert.ok(files.has('xl/worksheets/sheet3.xml'));

  const wb = files.get('xl/workbook.xml')!;
  assert.match(wb, /Color by Number/);
  assert.match(wb, /Blank Student Grid/);
  assert.match(wb, /Color Key/);

  const sheet1 = files.get('xl/worksheets/sheet1.xml')!;
  assert.match(sheet1, /<conditionalFormatting sqref="A1:C2">/);
  assert.match(sheet1, /<formula>1<\/formula>/);
  assert.match(sheet1, /<formula>2<\/formula>/);
  assert.match(sheet1, /<c r="A1" s="2"><v>1<\/v><\/c>/);

  const sheet2 = files.get('xl/worksheets/sheet2.xml')!;
  assert.match(sheet2, /<conditionalFormatting sqref="A1:C2">/);
  assert.doesNotMatch(sheet2, /<v>1<\/v>/); // student grid starts blank

  const csv = buildSpreadsheetNumberCsv(sampleGrid);
  assert.equal(csv, '1,2,\n2,1,2');
});
