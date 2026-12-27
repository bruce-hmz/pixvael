'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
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

type SpreadsheetCopy = {
  studioAria: string;
  step1Source: string;
  uploadBtn: (name: string) => string;
  samples: Record<SampleId, string>;
  step2GridColors: string;
  colUnit: (n: number) => string;
  columnsWide: string;
  cellsUnit: (w: number, h: number) => string;
  paletteColors: string;
  colorsUnit: (n: number) => string;
  step3Workbook: string;
  cbnTitle: string;
  cbnDesc: string;
  coloredTitle: string;
  coloredDesc: string;
  hideNumbers: string;
  showNumbers: string;
  downloadXlsx: string;
  downloadPng: string;
  copyCsv: string;
  noticeCbn: string;
  noticeColored: string;
  noticeCsv: string;
  previewTitle: (w: number, h: number, filled: number) => string;
  previewSub: string;
  colorKeyTitle: (n: number) => string;
  eraserBtn: string;
  cellsCount: (n: number) => string;
};

const SPREADSHEET_COPY: Record<Locale, SpreadsheetCopy> = {
  en: {
    studioAria: 'Spreadsheet pixel art generator',
    step1Source: '1. Image or starter template',
    uploadBtn: (name) => `Upload PNG / JPG / WebP (${name})`,
    samples: { apple: 'Apple', rocket: 'Rocket', smiley: 'Smiley' },
    step2GridColors: '2. Grid size & color limit',
    colUnit: (n) => `${n} col`,
    columnsWide: 'Columns wide',
    cellsUnit: (w, h) => `${w} × ${h} cells`,
    paletteColors: 'Palette colors',
    colorsUnit: (n) => `${n} colors`,
    step3Workbook: '3. Workbook mode (.xlsx)',
    cbnTitle: 'Color-by-Number Workbook (Classroom Ready)',
    cbnDesc:
      'Includes real Excel & Google Sheets conditional formatting rules + Blank Student Grid + Color Key.',
    coloredTitle: 'Direct Colored Pixel Art',
    coloredDesc:
      'Pre-colored square spreadsheet cells + Color Key tab with hex codes and cell counts.',
    hideNumbers: 'Hide numbers once colored (Mystery Reveal)',
    showNumbers: 'Show color numbers in preview below',
    downloadXlsx: 'Download .XLSX (Excel & Google Sheets)',
    downloadPng: 'Download PNG',
    copyCsv: 'Copy Number CSV',
    noticeCbn: 'Downloaded .xlsx with 3 tabs (Color by Number, Blank Student Grid, Color Key)',
    noticeColored: 'Downloaded .xlsx with Pixel Art + Color Key tabs',
    noticeCsv: 'Copied numbered grid CSV — paste directly into Excel or Google Sheets',
    previewTitle: (w, h, filled) => `Live spreadsheet preview (${w} × ${h} · ${filled} filled cells)`,
    previewSub:
      'Pick a numbered swatch below and click or drag cells to clean up edges before exporting `.xlsx`.',
    colorKeyTitle: (n) => `Color Key & Conditional Formatting Rules (${n} colors)`,
    eraserBtn: 'Eraser (Blank cell)',
    cellsCount: (n) => `${n} cells`,
  },
  ja: {
    studioAria: 'スプレッドシート ドット絵ジェネレーター',
    step1Source: '1. 画像またはサンプルを選ぶ',
    uploadBtn: (name) => `PNG / JPG / WebP をアップロード (${name})`,
    samples: { apple: 'りんご', rocket: 'ロケット', smiley: 'スマイル' },
    step2GridColors: '2. グリッドサイズと色数',
    colUnit: (n) => `${n} 列`,
    columnsWide: '横の列数',
    cellsUnit: (w, h) => `${w} × ${h} セル`,
    paletteColors: 'パレット色数',
    colorsUnit: (n) => `${n} 色`,
    step3Workbook: '3. ワークブック形式 (.xlsx)',
    cbnTitle: '番号で塗り絵ワークブック（授業・教材向け）',
    cbnDesc:
      'Excel / Google スプレッドシートの条件付き書式ルール + 生徒用白紙シート + 色見本タブ付き。',
    coloredTitle: 'カラー塗りつぶし済みドット絵',
    coloredDesc:
      '正方形セルに色を塗りつぶし済み + 16進カラーコードとセル数一覧タブ付き。',
    hideNumbers: '色入力後に番号を隠す（ミステリーピクセル）',
    showNumbers: '下のプレビューに色番号を表示',
    downloadXlsx: '.XLSX をダウンロード（Excel / Google Sheets）',
    downloadPng: 'PNG を保存',
    copyCsv: '番号 CSV をコピー',
    noticeCbn: '3タブ構成の .xlsx を保存しました（塗り絵・生徒用・色見本）',
    noticeColored: 'ドット絵＋色見本タブの .xlsx を保存しました',
    noticeCsv: '番号グリッド CSV をコピーしました — Excel や Google Sheets に直接貼り付け可能',
    previewTitle: (w, h, filled) => `スプレッドシート プレビュー (${w} × ${h} · 塗りセル ${filled})`,
    previewSub:
      '下の番号スウォッチを選んでセルをクリック・ドラッグすると、.xlsx 出力前に端を整えられます。',
    colorKeyTitle: (n) => `色見本・条件付き書式ルール（${n} 色）`,
    eraserBtn: '消しゴム（空白セル）',
    cellsCount: (n) => `${n} セル`,
  },
  ko: {
    studioAria: '스프레드시트 픽셀 아트 생성기',
    step1Source: '1. 이미지 또는 샘플 선택',
    uploadBtn: (name) => `PNG / JPG / WebP 업로드 (${name})`,
    samples: { apple: '사과', rocket: '로켓', smiley: '스마일' },
    step2GridColors: '2. 격자 크기 및 색상 수',
    colUnit: (n) => `${n}열`,
    columnsWide: '가로 열 수',
    cellsUnit: (w, h) => `${w} × ${h} 셀`,
    paletteColors: '팔레트 색상 수',
    colorsUnit: (n) => `${n}색`,
    step3Workbook: '3. 통합 문서 모드 (.xlsx)',
    cbnTitle: '숫자 색칠 통합 문서 (수업용)',
    cbnDesc:
      '실제 Excel 및 Google Sheets 조건부 서식 규칙 + 학생용 빈 시트 + 색상표 탭 포함.',
    coloredTitle: '색상 채워진 픽셀 아트',
    coloredDesc:
      '정사각형 셀에 색상이 채워진 시트 + HEX 코드 및 셀 개수 색상표 탭 제공.',
    hideNumbers: '색칠 후 숫자 숨기기 (미스터리 리빌)',
    showNumbers: '아래 미리보기에 색상 번호 표시',
    downloadXlsx: '.XLSX 다운로드 (Excel & Google Sheets)',
    downloadPng: 'PNG 다운로드',
    copyCsv: '숫자 CSV 복사',
    noticeCbn: '3개 탭이 포함된 .xlsx 다운로드 완료 (숫자 색칠, 학생용, 색상표)',
    noticeColored: '픽셀 아트 + 색상표 탭 .xlsx 다운로드 완료',
    noticeCsv: '숫자 격자 CSV 복사됨 — Excel 또는 Google Sheets에 바로 붙여넣기',
    previewTitle: (w, h, filled) => `실시간 스프레드시트 미리보기 (${w} × ${h} · 채워진 셀 ${filled})`,
    previewSub:
      '아래 번호 색상을 선택하고 셀을 클릭하거나 드래그해 .xlsx 내보내기 전에 다듬으세요.',
    colorKeyTitle: (n) => `색상표 및 조건부 서식 규칙 (${n}색)`,
    eraserBtn: '지우개 (빈 셀)',
    cellsCount: (n) => `${n}셀`,
  },
  es: {
    studioAria: 'Generador de pixel art en hojas de cálculo',
    step1Source: '1. Imagen o plantilla inicial',
    uploadBtn: (name) => `Subir PNG / JPG / WebP (${name})`,
    samples: { apple: 'Manzana', rocket: 'Cohete', smiley: 'Carita' },
    step2GridColors: '2. Tamaño de cuadrícula y colores',
    colUnit: (n) => `${n} col`,
    columnsWide: 'Columnas de ancho',
    cellsUnit: (w, h) => `${w} × ${h} celdas`,
    paletteColors: 'Colores de paleta',
    colorsUnit: (n) => `${n} colores`,
    step3Workbook: '3. Modo de libro (.xlsx)',
    cbnTitle: 'Libro Colorear por Números (Listo para clase)',
    cbnDesc:
      'Incluye reglas reales de formato condicional para Excel y Google Sheets + Hoja en blanco + Clave de color.',
    coloredTitle: 'Pixel Art Coloreado Directo',
    coloredDesc:
      'Celdas cuadradas ya coloreadas + pestaña Clave de color con códigos hex y conteos.',
    hideNumbers: 'Ocultar números al colorear (Efecto misterio)',
    showNumbers: 'Mostrar números de color en la vista previa',
    downloadXlsx: 'Descargar .XLSX (Excel y Google Sheets)',
    downloadPng: 'Descargar PNG',
    copyCsv: 'Copiar CSV numérico',
    noticeCbn: 'Descargado .xlsx con 3 pestañas (Colorear por números, Hoja alumno, Clave)',
    noticeColored: 'Descargado .xlsx con pestañas Pixel Art + Clave de color',
    noticeCsv: 'CSV numérico copiado — pégalo directo en Excel o Google Sheets',
    previewTitle: (w, h, filled) => `Vista previa de hoja (${w} × ${h} · ${filled} celdas)`,
    previewSub:
      'Elige un color numerado abajo y haz clic o arrastra para limpiar bordes antes de exportar .xlsx.',
    colorKeyTitle: (n) => `Clave de color y formato condicional (${n} colores)`,
    eraserBtn: 'Borrador (Celda vacía)',
    cellsCount: (n) => `${n} celdas`,
  },
  'pt-BR': {
    studioAria: 'Gerador de pixel art em planilhas',
    step1Source: '1. Imagem ou modelo inicial',
    uploadBtn: (name) => `Enviar PNG / JPG / WebP (${name})`,
    samples: { apple: 'Maçã', rocket: 'Foguete', smiley: 'Sorriso' },
    step2GridColors: '2. Tamanho da grade e cores',
    colUnit: (n) => `${n} col`,
    columnsWide: 'Colunas de largura',
    cellsUnit: (w, h) => `${w} × ${h} células`,
    paletteColors: 'Cores da paleta',
    colorsUnit: (n) => `${n} cores`,
    step3Workbook: '3. Modo de planilha (.xlsx)',
    cbnTitle: 'Planilha Colorir por Números (Pronta para aula)',
    cbnDesc:
      'Inclui regras reais de formatação condicional no Excel e Google Sheets + Grade em branco + Legenda.',
    coloredTitle: 'Pixel Art Colorido Direto',
    coloredDesc:
      'Células quadradas já preenchidas + aba de Legenda com códigos hex e contagem.',
    hideNumbers: 'Ocultar números ao colorir (Revelação)',
    showNumbers: 'Mostrar números das cores na prévia',
    downloadXlsx: 'Baixar .XLSX (Excel e Google Sheets)',
    downloadPng: 'Baixar PNG',
    copyCsv: 'Copiar CSV numérico',
    noticeCbn: 'Baixado .xlsx com 3 abas (Colorir por número, Grade aluno, Legenda)',
    noticeColored: 'Baixado .xlsx com abas Pixel Art + Legenda',
    noticeCsv: 'CSV numérico copiado — cole direto no Excel ou Google Sheets',
    previewTitle: (w, h, filled) => `Prévia da planilha (${w} × ${h} · ${filled} células)`,
    previewSub:
      'Escolha uma cor numerada abaixo e clique ou arraste para ajustar as bordas antes de exportar .xlsx.',
    colorKeyTitle: (n) => `Legenda de cores e formatação condicional (${n} cores)`,
    eraserBtn: 'Borracha (Célula vazia)',
    cellsCount: (n) => `${n} células`,
  },
  de: {
    studioAria: 'Tabellenkalkulations-Pixel-Art-Generator',
    step1Source: '1. Bild oder Startvorlage',
    uploadBtn: (name) => `PNG / JPG / WebP hochladen (${name})`,
    samples: { apple: 'Apfel', rocket: 'Rakete', smiley: 'Smiley' },
    step2GridColors: '2. Rastergröße & Farbanzahl',
    colUnit: (n) => `${n} Sp.`,
    columnsWide: 'Spaltenbreite',
    cellsUnit: (w, h) => `${w} × ${h} Zellen`,
    paletteColors: 'Palettenfarben',
    colorsUnit: (n) => `${n} Farben`,
    step3Workbook: '3. Arbeitsmappen-Modus (.xlsx)',
    cbnTitle: 'Malen-nach-Zahlen-Mappe (Unterrichtsfertig)',
    cbnDesc:
      'Enthält echte Excel- & Google-Sheets-Regeln zur bedingten Formatierung + Leeres Schülerraster + Farbschlüssel.',
    coloredTitle: 'Direkt gefärbte Pixel-Art',
    coloredDesc:
      'Vorab eingefärbte quadratische Zellen + Farbschlüssel-Tab mit Hex-Codes und Zellanzahl.',
    hideNumbers: 'Zahlen nach dem Ausmalen ausblenden (Mystery Reveal)',
    showNumbers: 'Farbnummern in der Vorschau unten anzeigen',
    downloadXlsx: '.XLSX herunterladen (Excel & Google Sheets)',
    downloadPng: 'PNG herunterladen',
    copyCsv: 'Zahlen-CSV kopieren',
    noticeCbn: '.xlsx mit 3 Tabs heruntergeladen (Malen nach Zahlen, Schülerraster, Farbschlüssel)',
    noticeColored: '.xlsx mit Pixel-Art- & Farbschlüssel-Tab heruntergeladen',
    noticeCsv: 'Zahlenraster-CSV kopiert — direkt in Excel oder Google Sheets einfügen',
    previewTitle: (w, h, filled) => `Live-Tabellenvorschau (${w} × ${h} · ${filled} gefüllte Zellen)`,
    previewSub:
      'Wähle unten eine nummerierte Farbe und klicke oder ziehe über Zellen, um Ränder vor dem .xlsx-Export zu glätten.',
    colorKeyTitle: (n) => `Farbschlüssel & Bedingte Formatierung (${n} Farben)`,
    eraserBtn: 'Radierer (Leere Zelle)',
    cellsCount: (n) => `${n} Zellen`,
  },
  fr: {
    studioAria: 'Générateur de pixel art pour tableur',
    step1Source: '1. Image ou modèle de départ',
    uploadBtn: (name) => `Importer PNG / JPG / WebP (${name})`,
    samples: { apple: 'Pomme', rocket: 'Fusée', smiley: 'Smiley' },
    step2GridColors: '2. Taille de grille & couleurs',
    colUnit: (n) => `${n} col`,
    columnsWide: 'Colonnes en largeur',
    cellsUnit: (w, h) => `${w} × ${h} cellules`,
    paletteColors: 'Couleurs de palette',
    colorsUnit: (n) => `${n} couleurs`,
    step3Workbook: '3. Mode de classeur (.xlsx)',
    cbnTitle: 'Classeur Coloriage par Numéros (Prêt pour la classe)',
    cbnDesc:
      'Inclut de vraies règles de mise en forme conditionnelle Excel & Google Sheets + Grille élève vierge + Légende.',
    coloredTitle: 'Pixel Art Coloré Direct',
    coloredDesc:
      'Cellules carrées pré-colorées + onglet Légende avec codes hex et décompte.',
    hideNumbers: 'Masquer les numéros une fois colorié (Révélation)',
    showNumbers: 'Afficher les numéros dans l’aperçu ci-dessous',
    downloadXlsx: 'Télécharger .XLSX (Excel & Google Sheets)',
    downloadPng: 'Télécharger PNG',
    copyCsv: 'Copier CSV numérique',
    noticeCbn: '.xlsx téléchargé avec 3 onglets (Coloriage, Grille élève, Légende)',
    noticeColored: '.xlsx téléchargé avec onglets Pixel Art + Légende',
    noticeCsv: 'CSV numérique copié — collez directement dans Excel ou Google Sheets',
    previewTitle: (w, h, filled) => `Aperçu tableur en direct (${w} × ${h} · ${filled} cellules)`,
    previewSub:
      'Choisissez une nuance numérotée ci-dessous et cliquez ou glissez pour affiner avant d’exporter en .xlsx.',
    colorKeyTitle: (n) => `Légende des couleurs & mise en forme (${n} couleurs)`,
    eraserBtn: 'Gomme (Cellule vide)',
    cellsCount: (n) => `${n} cellules`,
  },
};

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

export function SpreadsheetPixelStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = SPREADSHEET_COPY[locale];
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
    const xlsxBytes = new Uint8Array(bytes.byteLength);
    xlsxBytes.set(bytes);
    downloadBlob(
      new Blob([xlsxBytes.buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }),
      `pixvael-spreadsheet-pixel-art-${grid.width}x${grid.height}-${suffix}.xlsx`,
    );
    setNotice(
      workbookMode === 'color-by-number'
        ? copy.noticeCbn
        : copy.noticeColored,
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
      setNotice(copy.noticeCsv);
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
      aria-label={copy.studioAria}
    >
      {/* Controls rail */}
      <div className="flex flex-col gap-4 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.step1Source}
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
            {copy.uploadBtn(source.name)}
          </button>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(
              [
                ['apple', copy.samples.apple],
                ['rocket', copy.samples.rocket],
                ['smiley', copy.samples.smiley],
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
                  sampleId === id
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
            {copy.step2GridColors}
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
                {copy.colUnit(preset)}
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-1 text-xs text-st-ink-2">
            <span className="flex justify-between font-medium">
              <span>{copy.columnsWide}</span>
              <span className="font-mono text-st-ink">
                {copy.cellsUnit(grid.width, grid.height)}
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
              <span>{copy.paletteColors}</span>
              <span className="font-mono text-st-ink">{copy.colorsUnit(maxColors)}</span>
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
            {copy.step3Workbook}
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
                {copy.cbnTitle}
              </span>
              <span className="mt-0.5 block text-[11px] opacity-85">
                {copy.cbnDesc}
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
              <span className="block text-xs font-bold">{copy.coloredTitle}</span>
              <span className="mt-0.5 block text-[11px] opacity-85">
                {copy.coloredDesc}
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
                {copy.hideNumbers}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showNumbersOnPreview}
                  onChange={(e) => setShowNumbersOnPreview(e.target.checked)}
                />
                {copy.showNumbers}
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
            {copy.downloadXlsx}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              {copy.downloadPng}
            </button>
            <button
              type="button"
              onClick={handleCopyCsv}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              {copy.copyCsv}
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
                {copy.previewTitle(grid.width, grid.height, colorStats.filled)}
              </p>
              <p className="text-xs text-st-ink-3">
                {copy.previewSub}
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
              {copy.colorKeyTitle(colorStats.rows.length)}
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
              {copy.eraserBtn}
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
                      {copy.cellsCount(row.count)}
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
