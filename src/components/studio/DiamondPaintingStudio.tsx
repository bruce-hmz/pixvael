'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  CANVAS_PRESETS,
  DMC_DRILL_PALETTE,
  buildDiamondCsv,
  buildStarterDiamondPattern,
  clampDrillDimension,
  computeGridSizeFromCm,
  convertRgbaToDiamondGrid,
  summarizeDiamondMaterials,
  type DiamondGrid,
  type DiamondPresetId,
  type DiamondStarterId,
  type DrillShapeId,
} from '@/lib/diamond-painting';

type StudioMode = 'starter' | 'photo';

type DiamondCopy = {
  studioAria: string;
  modeLabel: string;
  modes: Record<StudioMode, string>;
  starterLabel: string;
  starters: Record<DiamondStarterId, string>;
  uploadPhotoBtn: string;
  maxColorsLabel: string;
  ditherLabel: string;
  drillShapeLabel: string;
  drillShapes: Record<DrillShapeId, string>;
  canvasSizeLabel: string;
  presets: Record<DiamondPresetId, string>;
  columnsLabel: string;
  rowsLabel: string;
  optionsLabel: string;
  showSymbolsLabel: string;
  showMajorGridLabel: string;
  highlightSelectedLabel: string;
  brushLabel: string;
  emptyBrush: string;
  downloadPng: string;
  downloadCsv: string;
  copyLegend: string;
  copiedLegend: string;
  summarySize: string;
  summaryDrills: string;
  summaryColors: string;
  summaryBags: string;
  summaryHours: string;
  canvasAria: string;
  paintTip: string;
  inventoryHeading: string;
  inventorySub: string;
  colSymbol: string;
  colDmc: string;
  colColor: string;
  colDrills: string;
  colSpare: string;
  colBags: string;
  colShare: string;
};

const DIAMOND_COPY: Record<Locale, DiamondCopy> = {
  en: {
    studioAria: 'Diamond painting pattern maker studio',
    modeLabel: '1. Creation mode',
    modes: { starter: 'Starter Kits', photo: 'Photo to Drills' },
    starterLabel: 'Starter diamond art',
    starters: {
      sunset: 'Sunset Peaks',
      cat: 'Kawaii Cat',
      mandala: 'Jewel Mandala',
      heart: 'Floral Heart',
    },
    uploadPhotoBtn: 'Upload photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max DMC colors',
    ditherLabel: 'Floyd-Steinberg dithering',
    drillShapeLabel: '2. Drill shape & canvas size',
    drillShapes: {
      square: 'Square Drills (2.5mm)',
      round: 'Round Drills (2.8mm)',
    },
    canvasSizeLabel: 'Canvas preset',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'Custom',
    },
    columnsLabel: 'Columns (drills)',
    rowsLabel: 'Rows (drills)',
    optionsLabel: '3. Chart & placement view',
    showSymbolsLabel: 'Show DMC chart symbols',
    showMajorGridLabel: 'Show 10×10 major gridlines',
    highlightSelectedLabel: 'Highlight active brush DMC only',
    brushLabel: '4. Click canvas to paint DMC drill',
    emptyBrush: 'Empty',
    downloadPng: 'Download printable DMC chart PNG',
    downloadCsv: 'Download DMC drill list CSV',
    copyLegend: 'Copy DMC drill legend',
    copiedLegend: '✓ Copied DMC legend',
    summarySize: 'Canvas size',
    summaryDrills: 'Total drills',
    summaryColors: 'DMC colors',
    summaryBags: '200-ct bags (+15%)',
    summaryHours: 'Est. time',
    canvasAria: 'Interactive diamond painting drill canvas',
    paintTip: 'Click any cell to place a drill, or toggle "Highlight active brush DMC only" to kit one color at a time.',
    inventoryHeading: 'DMC Drill Inventory & 200-Drill Bag Calculator',
    inventorySub: 'Includes +15% spare drills per DMC code and estimated 200-drill resealable bags.',
    colSymbol: 'Sym',
    colDmc: 'DMC',
    colColor: 'Color',
    colDrills: 'Drills',
    colSpare: '+15% Spare',
    colBags: 'Bags (200)',
    colShare: 'Share',
  },
  ja: {
    studioAria: 'ダイヤモンドアート図案メーカー',
    modeLabel: '1. 作成モード',
    modes: { starter: 'サンプル図案', photo: '写真から変換' },
    starterLabel: 'スターター図案',
    starters: {
      sunset: '夕焼けの山',
      cat: 'かわいい猫',
      mandala: '宝石マンダラ',
      heart: 'フラワーハート',
    },
    uploadPhotoBtn: '写真をアップロード (JPG / PNG / WebP)',
    maxColorsLabel: '最大DMC色数',
    ditherLabel: 'ディザリング（滑らか階調）',
    drillShapeLabel: '2. ビーズ形状・キャンバスサイズ',
    drillShapes: {
      square: '四角ビーズ (2.5mm)',
      round: '丸ビーズ (2.8mm)',
    },
    canvasSizeLabel: 'サイズプリセット',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'カスタム',
    },
    columnsLabel: '横ビーズ数',
    rowsLabel: '縦ビーズ数',
    optionsLabel: '3. 図案表示オプション',
    showSymbolsLabel: 'DMC記号を表示',
    showMajorGridLabel: '10×10 太線グリッドを表示',
    highlightSelectedLabel: '選択中のDMC色だけ強調',
    brushLabel: '4. クリックでDMCビーズを配置',
    emptyBrush: '消しゴム',
    downloadPng: '印刷用DMC図案PNGを保存',
    downloadCsv: 'DMCビーズ集計CSVを保存',
    copyLegend: 'DMC色番リストをコピー',
    copiedLegend: '✓ コピーしました',
    summarySize: '仕上がり寸法',
    summaryDrills: '総ビーズ数',
    summaryColors: '使用色数',
    summaryBags: '200粒袋 (+15%)',
    summaryHours: '制作目安',
    canvasAria: 'ダイヤモンドアート編集キャンバス',
    paintTip: 'マスをクリックしてビーズを修正できます。「選択中のDMC色だけ強調」で1色ずつ貼り進められます。',
    inventoryHeading: 'DMC色番別ビーズ数＆200粒袋数リスト',
    inventorySub: '予備15%込みの必要粒数と200粒小袋の目安を自動計算しています。',
    colSymbol: '記号',
    colDmc: 'DMC',
    colColor: '色名',
    colDrills: '必要粒数',
    colSpare: '+15%予備込',
    colBags: '袋数(200粒)',
    colShare: '割合',
  },
  ko: {
    studioAria: '보석십자수 도안 생성기 스튜디오',
    modeLabel: '1. 제작 모드',
    modes: { starter: '기본 도안', photo: '사진 변환' },
    starterLabel: '기본 보석십자수 도안',
    starters: {
      sunset: '노을 산맥',
      cat: '귀여운 고양이',
      mandala: '보석 만다라',
      heart: '플라워 하트',
    },
    uploadPhotoBtn: '사진 업로드 (JPG / PNG / WebP)',
    maxColorsLabel: '최대 DMC 색상 수',
    ditherLabel: '플로이드-스타인버그 디더링',
    drillShapeLabel: '2. 비즈 모양 및 캔버스 크기',
    drillShapes: {
      square: '사각 비즈 (2.5mm)',
      round: '원형 비즈 (2.8mm)',
    },
    canvasSizeLabel: '캔버스 프리셋',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: '직접 설정',
    },
    columnsLabel: '가로 칸 수',
    rowsLabel: '세로 칸 수',
    optionsLabel: '3. 도안 및 작업 보기',
    showSymbolsLabel: 'DMC 기호 표시',
    showMajorGridLabel: '10×10 굵은 격자선 표시',
    highlightSelectedLabel: '선택한 DMC 색상만 강조',
    brushLabel: '4. 캔버스를 클릭해 DMC 비즈 배치',
    emptyBrush: '지우개',
    downloadPng: '인쇄용 DMC 도안 PNG 저장',
    downloadCsv: 'DMC 비즈 목록 CSV 저장',
    copyLegend: 'DMC 범례 복사',
    copiedLegend: '✓ 범례 복사 완료',
    summarySize: '완성 크기',
    summaryDrills: '총 비즈 수',
    summaryColors: 'DMC 색상',
    summaryBags: '200개 봉지 (+15%)',
    summaryHours: '예상 시간',
    canvasAria: '인터랙티브 보석십자수 캔버스',
    paintTip: '칸을 클릭해 비즈를 수정하거나, "선택한 DMC 색상만 강조"로 한 색상씩 편하게 작업하세요.',
    inventoryHeading: 'DMC 비즈 수량 및 200개입 봉지 계산기',
    inventorySub: '여유분 15%가 포함된 필요 비즈 수와 200개 기준 봉지 수를 자동 계산합니다.',
    colSymbol: '기호',
    colDmc: 'DMC',
    colColor: '색상',
    colDrills: '비즈 수',
    colSpare: '+15% 여유분',
    colBags: '봉지(200입)',
    colShare: '비율',
  },
  es: {
    studioAria: 'Creador de patrones de pintura con diamantes',
    modeLabel: '1. Modo de creación',
    modes: { starter: 'Plantillas', photo: 'Foto a Diamantes' },
    starterLabel: 'Diseños iniciales',
    starters: {
      sunset: 'Montañas al atardecer',
      cat: 'Gato Kawaii',
      mandala: 'Mandala Joya',
      heart: 'Corazón Floral',
    },
    uploadPhotoBtn: 'Subir foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Máx. colores DMC',
    ditherLabel: 'Tramado Floyd-Steinberg',
    drillShapeLabel: '2. Forma del diamante y tamaño',
    drillShapes: {
      square: 'Diamante cuadrado (2.5mm)',
      round: 'Diamante redondo (2.8mm)',
    },
    canvasSizeLabel: 'Tamaño predefinido',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'Personalizado',
    },
    columnsLabel: 'Columnas',
    rowsLabel: 'Filas',
    optionsLabel: '3. Vista del gráfico',
    showSymbolsLabel: 'Mostrar símbolos DMC',
    showMajorGridLabel: 'Mostrar cuadrícula 10×10',
    highlightSelectedLabel: 'Resaltar solo el DMC activo',
    brushLabel: '4. Haz clic para pintar un color DMC',
    emptyBrush: 'Vacío',
    downloadPng: 'Descargar gráfico DMC en PNG',
    downloadCsv: 'Descargar lista DMC en CSV',
    copyLegend: 'Copiar leyenda DMC',
    copiedLegend: '✓ Leyenda copiada',
    summarySize: 'Tamaño lienzo',
    summaryDrills: 'Total diamantes',
    summaryColors: 'Colores DMC',
    summaryBags: 'Bolsas 200u (+15%)',
    summaryHours: 'Tiempo est.',
    canvasAria: 'Lienzo interactivo de pintura con diamantes',
    paintTip: 'Haz clic en cualquier celda para editarla o activa "Resaltar solo el DMC activo" para colocar un color a la vez.',
    inventoryHeading: 'Inventario DMC y calculadora de bolsas (200u)',
    inventorySub: 'Incluye +15% de diamantes extra por código DMC y bolsas estimadas de 200 unidades.',
    colSymbol: 'Símb',
    colDmc: 'DMC',
    colColor: 'Color',
    colDrills: 'Cantidad',
    colSpare: '+15% Extra',
    colBags: 'Bolsas (200)',
    colShare: '%',
  },
  'pt-BR': {
    studioAria: 'Criador de padrões de pintura diamante',
    modeLabel: '1. Modo de criação',
    modes: { starter: 'Modelos prontos', photo: 'Foto para Diamantes' },
    starterLabel: 'Modelos iniciais',
    starters: {
      sunset: 'Montanhas ao Pôr do Sol',
      cat: 'Gato Kawaii',
      mandala: 'Mandala Joia',
      heart: 'Coração Floral',
    },
    uploadPhotoBtn: 'Enviar foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Máx. cores DMC',
    ditherLabel: 'Pontilhamento Floyd-Steinberg',
    drillShapeLabel: '2. Formato do strass e tela',
    drillShapes: {
      square: 'Strass quadrado (2.5mm)',
      round: 'Strass redondo (2.8mm)',
    },
    canvasSizeLabel: 'Tamanho da tela',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'Personalizado',
    },
    columnsLabel: 'Colunas',
    rowsLabel: 'Linhas',
    optionsLabel: '3. Opções de visualização',
    showSymbolsLabel: 'Mostrar símbolos DMC',
    showMajorGridLabel: 'Mostrar grade 10×10',
    highlightSelectedLabel: 'Destacar apenas DMC ativo',
    brushLabel: '4. Clique na grade para pintar DMC',
    emptyBrush: 'Apagar',
    downloadPng: 'Baixar gráfico DMC em PNG',
    downloadCsv: 'Baixar lista DMC em CSV',
    copyLegend: 'Copiar legenda DMC',
    copiedLegend: '✓ Legenda copiada',
    summarySize: 'Tamanho da tela',
    summaryDrills: 'Total de pedrinhas',
    summaryColors: 'Cores DMC',
    summaryBags: 'Saquinhos 200u (+15%)',
    summaryHours: 'Tempo est.',
    canvasAria: 'Tela interativa de pintura diamante',
    paintTip: 'Clique em qualquer célula para editar ou ative "Destacar apenas DMC ativo" para colar uma cor por vez.',
    inventoryHeading: 'Inventário DMC e calculadora de saquinhos (200u)',
    inventorySub: 'Inclui +15% de pedrinhas extras por código DMC e saquinhos estimados de 200 unidades.',
    colSymbol: 'Símb',
    colDmc: 'DMC',
    colColor: 'Cor',
    colDrills: 'Qtd.',
    colSpare: '+15% Extra',
    colBags: 'Saquinhos (200)',
    colShare: '%',
  },
  de: {
    studioAria: 'Diamond-Painting-Vorlagen-Generator',
    modeLabel: '1. Erstellungsmodus',
    modes: { starter: 'Vorlagen', photo: 'Foto in Steine' },
    starterLabel: 'Startvorlagen',
    starters: {
      sunset: 'Berg-Sonnenuntergang',
      cat: 'Kawaii-Katze',
      mandala: 'Juwelen-Mandala',
      heart: 'Blumenherz',
    },
    uploadPhotoBtn: 'Foto hochladen (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. DMC-Farben',
    ditherLabel: 'Floyd-Steinberg-Dithering',
    drillShapeLabel: '2. Steinform & Leinwand',
    drillShapes: {
      square: 'Eckige Steine (2,5 mm)',
      round: 'Runde Steine (2,8 mm)',
    },
    canvasSizeLabel: 'Leinwandgröße',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'Benutzerdefiniert',
    },
    columnsLabel: 'Spalten',
    rowsLabel: 'Zeilen',
    optionsLabel: '3. Anzeigeoptionen',
    showSymbolsLabel: 'DMC-Symbole anzeigen',
    showMajorGridLabel: '10×10-Raster anzeigen',
    highlightSelectedLabel: 'Nur aktiven DMC hervorheben',
    brushLabel: '4. Auf Raster klicken zum Malen',
    emptyBrush: 'Löschen',
    downloadPng: 'DMC-Vorlage als PNG laden',
    downloadCsv: 'DMC-Liste als CSV laden',
    copyLegend: 'DMC-Legende kopieren',
    copiedLegend: '✓ Legende kopiert',
    summarySize: 'Leinwandgröße',
    summaryDrills: 'Steine gesamt',
    summaryColors: 'DMC-Farben',
    summaryBags: '200er-Beutel (+15 %)',
    summaryHours: 'Ca. Zeit',
    canvasAria: 'Interaktive Diamond-Painting-Leinwand',
    paintTip: 'Klicke ein Feld zum Bearbeiten oder aktiviere „Nur aktiven DMC hervorheben“, um Farbe für Farbe zu setzen.',
    inventoryHeading: 'DMC-Inventar & 200er-Beutel-Rechner',
    inventorySub: 'Enthält +15 % Reservesteine pro DMC-Code und geschätzte 200er-Beutel.',
    colSymbol: 'Symb',
    colDmc: 'DMC',
    colColor: 'Farbe',
    colDrills: 'Steine',
    colSpare: '+15 % Reserve',
    colBags: 'Beutel (200)',
    colShare: '%',
  },
  fr: {
    studioAria: 'Générateur de grilles Diamond Painting',
    modeLabel: '1. Mode de création',
    modes: { starter: 'Modèles', photo: 'Photo en Diamants' },
    starterLabel: 'Modèles de départ',
    starters: {
      sunset: 'Coucher de soleil',
      cat: 'Chat Kawaii',
      mandala: 'Mandala Joyau',
      heart: 'Cœur Floral',
    },
    uploadPhotoBtn: 'Importer une photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. couleurs DMC',
    ditherLabel: 'Tramage Floyd-Steinberg',
    drillShapeLabel: '2. Forme des diamants & toile',
    drillShapes: {
      square: 'Diamants carrés (2,5 mm)',
      round: 'Diamants ronds (2,8 mm)',
    },
    canvasSizeLabel: 'Taille de la toile',
    presets: {
      '15x15': '15×15 cm',
      '20x20': '20×20 cm',
      '20x30': '20×30 cm',
      '30x40': '30×40 cm',
      custom: 'Personnalisé',
    },
    columnsLabel: 'Colonnes',
    rowsLabel: 'Lignes',
    optionsLabel: '3. Options d’affichage',
    showSymbolsLabel: 'Afficher symboles DMC',
    showMajorGridLabel: 'Afficher grille 10×10',
    highlightSelectedLabel: 'Surligner uniquement le DMC actif',
    brushLabel: '4. Cliquer sur la grille pour peindre DMC',
    emptyBrush: 'Gommer',
    downloadPng: 'Télécharger grille DMC PNG',
    downloadCsv: 'Télécharger liste DMC CSV',
    copyLegend: 'Copier légende DMC',
    copiedLegend: '✓ Légende copiée',
    summarySize: 'Taille toile',
    summaryDrills: 'Total diamants',
    summaryColors: 'Couleurs DMC',
    summaryBags: 'Sachets 200 (+15 %)',
    summaryHours: 'Temps est.',
    canvasAria: 'Toile interactive de Diamond Painting',
    paintTip: 'Cliquez sur une case pour éditer ou activez « Surligner uniquement le DMC actif » pour poser une couleur à la fois.',
    inventoryHeading: 'Inventaire DMC & calculateur de sachets (200)',
    inventorySub: 'Inclut +15 % de diamants de secours par code DMC et sachets estimés de 200 pièces.',
    colSymbol: 'Symb',
    colDmc: 'DMC',
    colColor: 'Couleur',
    colDrills: 'Qté',
    colSpare: '+15 % Secours',
    colBags: 'Sachets (200)',
    colShare: '%',
  },
};

function isDarkHex(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 135;
}

export function DiamondPaintingStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = DIAMOND_COPY[locale] ?? DIAMOND_COPY.en;

  const [mode, setMode] = useState<StudioMode>('starter');
  const [starter, setStarter] = useState<DiamondStarterId>('sunset');
  const [drillShape, setDrillShape] = useState<DrillShapeId>('square');
  const [preset, setPreset] = useState<DiamondPresetId>('custom');
  const [columns, setColumns] = useState(40);
  const [rows, setRows] = useState(40);
  const [maxColors, setMaxColors] = useState(20);
  const [dither, setDither] = useState(true);
  const [showSymbols, setShowSymbols] = useState(true);
  const [showMajorGrid, setShowMajorGrid] = useState(true);
  const [highlightSelected, setHighlightSelected] = useState(false);
  const [brushIndex, setBrushIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const [photoBuffer, setPhotoBuffer] = useState<{
    rgba: Uint8ClampedArray;
    width: number;
    height: number;
    version: number;
  } | null>(null);

  const generationKey = `${mode}:${starter}:${columns}:${rows}:${maxColors}:${dither}:${photoBuffer?.version ?? 0}`;

  const [edits, setEdits] = useState<{ key: string; cells: Map<number, number> }>({
    key: '',
    cells: new Map(),
  });

  const grid = useMemo<DiamondGrid>(() => {
    const base =
      mode === 'starter' || !photoBuffer
        ? buildStarterDiamondPattern(starter, columns, rows)
        : convertRgbaToDiamondGrid({
            rgba: photoBuffer.rgba,
            srcWidth: photoBuffer.width,
            srcHeight: photoBuffer.height,
            columns,
            rows,
            maxColors,
            dither,
          });
    if (edits.key !== generationKey || edits.cells.size === 0) {
      return base;
    }
    const merged = new Int16Array(base.cells);
    edits.cells.forEach((val, idx) => {
      if (idx >= 0 && idx < merged.length) merged[idx] = val;
    });
    return { ...base, cells: merged };
  }, [mode, starter, columns, rows, maxColors, dither, photoBuffer, edits, generationKey]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const summary = useMemo(
    () => summarizeDiamondMaterials(grid, drillShape),
    [grid, drillShape],
  );

  const cellPx = useMemo(() => {
    const maxDim = Math.max(grid.columns, grid.rows);
    if (maxDim <= 45) return 18;
    if (maxDim <= 80) return 14;
    if (maxDim <= 120) return 11;
    return 9;
  }, [grid.columns, grid.rows]);

  // Draw interactive canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = grid.columns * cellPx;
    const h = grid.rows * cellPx;
    canvas.width = w;
    canvas.height = h;

    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);

    for (let y = 0; y < grid.rows; y++) {
      for (let x = 0; x < grid.columns; x++) {
        const idx = grid.cells[y * grid.columns + x];
        const px = x * cellPx;
        const py = y * cellPx;

        if (idx < 0 || idx >= DMC_DRILL_PALETTE.length) {
          ctx.fillStyle = '#f4f4f5';
          ctx.fillRect(px, py, cellPx, cellPx);
          continue;
        }

        const color = DMC_DRILL_PALETTE[idx];
        const dimmed = highlightSelected && brushIndex >= 0 && idx !== brushIndex;

        ctx.save();
        if (dimmed) ctx.globalAlpha = 0.2;

        if (drillShape === 'square') {
          ctx.fillStyle = color.hex;
          ctx.fillRect(px, py, cellPx, cellPx);
          // Subtle bevel facet
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.fillRect(px + 1, py + 1, cellPx - 2, Math.max(1, cellPx * 0.22));
        } else {
          ctx.fillStyle = '#27272a';
          ctx.fillRect(px, py, cellPx, cellPx);
          ctx.fillStyle = color.hex;
          ctx.beginPath();
          ctx.arc(px + cellPx / 2, py + cellPx / 2, cellPx * 0.44, 0, Math.PI * 2);
          ctx.fill();
          // Round drill highlight facet
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.arc(px + cellPx * 0.38, py + cellPx * 0.36, cellPx * 0.14, 0, Math.PI * 2);
          ctx.fill();
        }

        if (showSymbols && cellPx >= 11) {
          ctx.fillStyle = isDarkHex(color.hex) ? '#ffffff' : '#111827';
          ctx.font = `bold ${Math.max(7, Math.floor(cellPx * 0.56))}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(color.symbol, px + cellPx / 2, py + cellPx / 2 + 0.5);
        }
        ctx.restore();
      }
    }

    // Fine grid
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= grid.columns; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellPx, 0);
      ctx.lineTo(x * cellPx, h);
      ctx.stroke();
    }
    for (let y = 0; y <= grid.rows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellPx);
      ctx.lineTo(w, y * cellPx);
      ctx.stroke();
    }

    // 10x10 major gridlines
    if (showMajorGrid) {
      ctx.strokeStyle = 'rgba(255,91,58,0.85)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= grid.columns; x += 10) {
        ctx.beginPath();
        ctx.moveTo(x * cellPx, 0);
        ctx.lineTo(x * cellPx, h);
        ctx.stroke();
      }
      for (let y = 0; y <= grid.rows; y += 10) {
        ctx.beginPath();
        ctx.moveTo(0, y * cellPx);
        ctx.lineTo(w, y * cellPx);
        ctx.stroke();
      }
    }
  }, [grid, cellPx, drillShape, showSymbols, showMajorGrid, highlightSelected, brushIndex]);

  const handlePresetChange = (nextPreset: DiamondPresetId) => {
    setPreset(nextPreset);
    if (nextPreset !== 'custom') {
      const dims = CANVAS_PRESETS[nextPreset];
      const next = computeGridSizeFromCm(dims.widthCm, dims.heightCm, drillShape);
      setColumns(next.columns);
      setRows(next.rows);
    }
  };

  const handleShapeChange = (nextShape: DrillShapeId) => {
    setDrillShape(nextShape);
    if (preset !== 'custom') {
      const dims = CANVAS_PRESETS[preset];
      const next = computeGridSizeFromCm(dims.widthCm, dims.heightCm, nextShape);
      setColumns(next.columns);
      setRows(next.rows);
    }
  };

  const handlePhotoUpload = (file: File) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = img.naturalWidth || img.width;
      off.height = img.naturalHeight || img.height;
      const ctx = off.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, off.width, off.height);
        setPhotoBuffer((prev) => ({
          rgba: data.data,
          width: off.width,
          height: off.height,
          version: (prev?.version ?? 0) + 1,
        }));
        setMode('photo');
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const gx = Math.floor(((e.clientX - rect.left) * scaleX) / cellPx);
    const gy = Math.floor(((e.clientY - rect.top) * scaleY) / cellPx);
    if (gx < 0 || gx >= grid.columns || gy < 0 || gy >= grid.rows) return;

    const cellPos = gy * grid.columns + gx;
    setEdits((prev) => {
      const nextMap = prev.key === generationKey ? new Map(prev.cells) : new Map<number, number>();
      nextMap.set(cellPos, brushIndex);
      return { key: generationKey, cells: nextMap };
    });
  };

  const handleDownloadPng = () => {
    const exportCell = Math.max(16, Math.min(24, Math.floor(1400 / Math.max(grid.columns, grid.rows))));
    const pad = 44;
    const gridW = grid.columns * exportCell;
    const gridH = grid.rows * exportCell;
    const legendCols = 3;
    const legendRows = Math.ceil(summary.rowsList.length / legendCols);
    const legendH = Math.max(80, 48 + legendRows * 22);

    const out = document.createElement('canvas');
    out.width = Math.max(680, gridW + pad * 2);
    out.height = gridH + pad * 2 + legendH;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    // Header
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 14px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(
      `Pixvael Diamond Painting Chart · ${grid.columns}×${grid.rows} drills (${summary.widthCm}×${summary.heightCm} cm · ${drillShape})`,
      pad,
      24,
    );

    const ox = pad;
    const oy = pad;

    // Cells
    for (let y = 0; y < grid.rows; y++) {
      for (let x = 0; x < grid.columns; x++) {
        const idx = grid.cells[y * grid.columns + x];
        const px = ox + x * exportCell;
        const py = oy + y * exportCell;
        if (idx < 0 || idx >= DMC_DRILL_PALETTE.length) continue;
        const c = DMC_DRILL_PALETTE[idx];
        ctx.fillStyle = c.hex;
        ctx.fillRect(px, py, exportCell, exportCell);
        ctx.fillStyle = isDarkHex(c.hex) ? '#ffffff' : '#111827';
        ctx.font = `bold ${Math.max(8, Math.floor(exportCell * 0.56))}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.symbol, px + exportCell / 2, py + exportCell / 2);
      }
    }

    // Gridlines + 10x10 rulers
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= grid.columns; x++) {
      ctx.beginPath();
      ctx.moveTo(ox + x * exportCell, oy);
      ctx.lineTo(ox + x * exportCell, oy + gridH);
      ctx.stroke();
    }
    for (let y = 0; y <= grid.rows; y++) {
      ctx.beginPath();
      ctx.moveTo(ox, oy + y * exportCell);
      ctx.lineTo(ox + gridW, oy + y * exportCell);
      ctx.stroke();
    }

    ctx.strokeStyle = '#ff5b3a';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = '#374151';
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (let x = 0; x <= grid.columns; x += 10) {
      ctx.beginPath();
      ctx.moveTo(ox + x * exportCell, oy);
      ctx.lineTo(ox + x * exportCell, oy + gridH);
      ctx.stroke();
      if (x > 0) ctx.fillText(String(x), ox + x * exportCell, oy - 4);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = 0; y <= grid.rows; y += 10) {
      ctx.beginPath();
      ctx.moveTo(ox, oy + y * exportCell);
      ctx.lineTo(ox + gridW, oy + y * exportCell);
      ctx.stroke();
      if (y > 0) ctx.fillText(String(y), ox - 5, oy + y * exportCell);
    }

    // Legend
    const ly = oy + gridH + 24;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 12px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`DMC Legend (${summary.colorCount} colors · ${summary.totalDrills} drills)`, pad, ly);

    const colW = Math.floor((out.width - pad * 2) / legendCols);
    summary.rowsList.forEach((row, idx) => {
      const col = idx % legendCols;
      const rIdx = Math.floor(idx / legendCols);
      const rx = pad + col * colW;
      const ry = ly + 22 + rIdx * 22;

      ctx.fillStyle = row.hex;
      ctx.fillRect(rx, ry - 7, 14, 14);
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 0.75;
      ctx.strokeRect(rx, ry - 7, 14, 14);

      ctx.fillStyle = isDarkHex(row.hex) ? '#ffffff' : '#111827';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(row.symbol, rx + 7, ry);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#111827';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText(`DMC ${row.code} · ${row.count} (${row.bags200}b)`, rx + 20, ry);
    });

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `pixvael-diamond-painting-${grid.columns}x${grid.rows}.png`;
    a.click();
  };

  const handleDownloadCsv = () => {
    const csv = buildDiamondCsv(summary);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pixvael-dmc-drills-${grid.columns}x${grid.rows}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyLegend = async () => {
    const text = summary.rowsList
      .map(
        (r) =>
          `${r.symbol}  DMC ${r.code} (${r.name}) — ${r.count} drills (${r.bags200}× 200-ct bags w/ +15% spare)`,
      )
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      aria-label={copy.studioAria}
      className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Controls panel */}
        <div className="space-y-5 rounded-xl border border-st-line bg-st-surface p-5">
          {/* 1. Creation mode */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.modeLabel}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['starter', 'photo'] as StudioMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    mode === m
                      ? 'border-st-accent bg-st-accent text-white'
                      : 'border-st-line bg-st-sunken text-st-ink hover:bg-st-surface'
                  }`}
                >
                  {copy.modes[m]}
                </button>
              ))}
            </div>
          </div>

          {mode === 'starter' ? (
            <div>
              <p className="mb-2 text-xs font-medium text-st-ink-2">{copy.starterLabel}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['sunset', 'cat', 'mandala', 'heart'] as DiamondStarterId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStarter(id)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                      starter === id
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink hover:bg-st-surface'
                    }`}
                  >
                    {copy.starters[id]}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePhotoUpload(f);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-lg border border-dashed border-st-accent bg-st-sunken px-3 py-2.5 text-xs font-semibold text-st-ink hover:bg-st-surface"
              >
                {copy.uploadPhotoBtn}
              </button>

              <label className="block text-xs text-st-ink-2">
                <span className="flex justify-between font-medium text-st-ink">
                  <span>{copy.maxColorsLabel}</span>
                  <span className="font-mono">{maxColors}</span>
                </span>
                <input
                  type="range"
                  min={6}
                  max={36}
                  value={maxColors}
                  onChange={(e) => setMaxColors(Number(e.target.value))}
                  className="mt-1 w-full"
                />
              </label>

              <label className="flex items-center gap-2 text-xs text-st-ink">
                <input
                  type="checkbox"
                  checked={dither}
                  onChange={(e) => setDither(e.target.checked)}
                />
                {copy.ditherLabel}
              </label>
            </div>
          )}

          {/* 2. Drill shape & canvas size */}
          <div className="space-y-3 border-t border-st-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.drillShapeLabel}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['square', 'round'] as DrillShapeId[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleShapeChange(s)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                    drillShape === s
                      ? 'border-st-ink bg-st-ink text-white'
                      : 'border-st-line bg-st-sunken text-st-ink hover:bg-st-surface'
                  }`}
                >
                  {copy.drillShapes[s]}
                </button>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-xs text-st-ink-2">{copy.canvasSizeLabel}</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['15x15', '20x20', '20x30', '30x40', 'custom'] as DiamondPresetId[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handlePresetChange(p)}
                    className={`rounded border px-2 py-1.5 text-xs font-mono transition-colors ${
                      preset === p
                        ? 'border-st-accent bg-st-accent/15 font-semibold text-st-ink'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.presets[p]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs text-st-ink-2">
                {copy.columnsLabel}
                <input
                  type="number"
                  min={16}
                  max={160}
                  value={columns}
                  onChange={(e) => {
                    setPreset('custom');
                    setColumns(clampDrillDimension(Number(e.target.value)));
                  }}
                  className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                />
              </label>
              <label className="text-xs text-st-ink-2">
                {copy.rowsLabel}
                <input
                  type="number"
                  min={16}
                  max={160}
                  value={rows}
                  onChange={(e) => {
                    setPreset('custom');
                    setRows(clampDrillDimension(Number(e.target.value)));
                  }}
                  className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                />
              </label>
            </div>
          </div>

          {/* 3. Chart options */}
          <div className="space-y-2 border-t border-st-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.optionsLabel}
            </p>
            <label className="flex items-center gap-2 text-xs text-st-ink">
              <input
                type="checkbox"
                checked={showSymbols}
                onChange={(e) => setShowSymbols(e.target.checked)}
              />
              {copy.showSymbolsLabel}
            </label>
            <label className="flex items-center gap-2 text-xs text-st-ink">
              <input
                type="checkbox"
                checked={showMajorGrid}
                onChange={(e) => setShowMajorGrid(e.target.checked)}
              />
              {copy.showMajorGridLabel}
            </label>
            <label className="flex items-center gap-2 text-xs text-st-ink">
              <input
                type="checkbox"
                checked={highlightSelected}
                onChange={(e) => setHighlightSelected(e.target.checked)}
              />
              {copy.highlightSelectedLabel}
            </label>
          </div>

          {/* 4. DMC Brush */}
          <div className="border-t border-st-line pt-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
                {copy.brushLabel}
              </p>
              <button
                type="button"
                onClick={() => setBrushIndex(-1)}
                className={`rounded border px-2 py-0.5 text-[11px] ${
                  brushIndex === -1
                    ? 'border-st-ink bg-st-ink text-white'
                    : 'border-st-line bg-st-sunken text-st-ink-2'
                }`}
              >
                {copy.emptyBrush}
              </button>
            </div>
            <div className="grid max-h-40 grid-cols-8 gap-1 overflow-y-auto rounded-lg border border-st-line bg-st-sunken p-1.5">
              {DMC_DRILL_PALETTE.map((c, idx) => (
                <button
                  key={c.code}
                  type="button"
                  title={`DMC ${c.code} ${c.name} (${c.symbol})`}
                  onClick={() => setBrushIndex(idx)}
                  style={{ backgroundColor: c.hex }}
                  className={`flex h-7 w-full items-center justify-center rounded font-mono text-[10px] font-bold transition-transform ${
                    brushIndex === idx
                      ? 'scale-105 ring-2 ring-st-accent ring-offset-1'
                      : 'hover:scale-105'
                  } ${isDarkHex(c.hex) ? 'text-white' : 'text-neutral-900'}`}
                >
                  {c.symbol}
                </button>
              ))}
            </div>
          </div>

          {/* Export actions */}
          <div className="space-y-2 border-t border-st-line pt-4">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full rounded-lg bg-st-accent px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              {copy.downloadPng}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="rounded-lg border border-st-line bg-st-sunken px-3 py-2 text-xs font-medium text-st-ink hover:bg-st-surface"
              >
                {copy.downloadCsv}
              </button>
              <button
                type="button"
                onClick={handleCopyLegend}
                className="rounded-lg border border-st-line bg-st-sunken px-3 py-2 text-xs font-medium text-st-ink hover:bg-st-surface"
              >
                {copied ? copy.copiedLegend : copy.copyLegend}
              </button>
            </div>
          </div>
        </div>

        {/* Canvas & Inventory */}
        <div className="space-y-6">
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summarySize}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {summary.widthCm}×{summary.heightCm} cm
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">
                {summary.widthIn}×{summary.heightIn} in
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryDrills}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {summary.totalDrills.toLocaleString()}
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">
                {grid.columns}×{grid.rows}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryColors}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {summary.colorCount}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryBags}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {summary.totalBags200}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryHours}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                ~{summary.estimatedHours} h
              </p>
            </div>
          </div>

          {/* Interactive canvas */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="flex max-h-[620px] items-center justify-center overflow-auto rounded-lg bg-st-sunken p-3">
              <canvas
                ref={canvasRef}
                aria-label={copy.canvasAria}
                onClick={handleCanvasClick}
                className="max-w-full cursor-crosshair rounded shadow-sm"
              />
            </div>
            <p className="mt-2.5 text-xs text-st-ink-2">{copy.paintTip}</p>
          </div>

          {/* DMC Inventory Table */}
          <div className="rounded-xl border border-st-line bg-st-surface p-5">
            <div className="mb-3">
              <h2 className="text-base font-semibold text-st-ink">{copy.inventoryHeading}</h2>
              <p className="text-xs text-st-ink-2">{copy.inventorySub}</p>
            </div>
            <div className="max-h-80 overflow-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-st-line bg-st-surface text-[11px] uppercase text-st-ink-2">
                  <tr>
                    <th className="py-2 pr-2">{copy.colSymbol}</th>
                    <th className="py-2 pr-2">{copy.colDmc}</th>
                    <th className="py-2 pr-2">{copy.colColor}</th>
                    <th className="py-2 pr-2 text-right">{copy.colDrills}</th>
                    <th className="py-2 pr-2 text-right">{copy.colSpare}</th>
                    <th className="py-2 pr-2 text-right">{copy.colBags}</th>
                    <th className="py-2 text-right">{copy.colShare}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-st-line/60">
                  {summary.rowsList.map((row) => (
                    <tr
                      key={row.code}
                      onClick={() => setBrushIndex(row.colorIndex)}
                      className="cursor-pointer transition-colors hover:bg-st-sunken"
                    >
                      <td className="py-1.5 pr-2">
                        <span
                          style={{ backgroundColor: row.hex }}
                          className={`inline-flex h-6 w-6 items-center justify-center rounded font-mono text-[11px] font-bold ${
                            isDarkHex(row.hex) ? 'text-white' : 'text-neutral-900'
                          }`}
                        >
                          {row.symbol}
                        </span>
                      </td>
                      <td className="py-1.5 pr-2 font-mono font-semibold text-st-ink">
                        {row.code}
                      </td>
                      <td className="py-1.5 pr-2 text-st-ink-2">{row.name}</td>
                      <td className="py-1.5 pr-2 text-right font-mono text-st-ink">
                        {row.count}
                      </td>
                      <td className="py-1.5 pr-2 text-right font-mono text-st-ink-2">
                        {row.withSpareCount}
                      </td>
                      <td className="py-1.5 pr-2 text-right font-mono font-semibold text-st-ink">
                        {row.bags200}
                      </td>
                      <td className="py-1.5 text-right font-mono text-st-ink-2">
                        {row.percent}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
