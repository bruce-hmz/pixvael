'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  BEAD_SIZE_SPECS,
  MIYUKI_DELICA_PALETTE,
  buildLoomMaterialsCsv,
  buildLoomRowWordChart,
  buildStarterLoomPattern,
  buildWordLoomPattern,
  clampLoomColumns,
  clampLoomRows,
  convertRgbaToLoomGrid,
  formatLoomRowFormula,
  summarizeLoomMaterials,
  type BeadLoomGrid,
  type BeadLoomSizeId,
  type LoomStarterId,
} from '@/lib/bead-loom';

type LoomMode = 'starter' | 'word' | 'photo';

type BeadLoomCopy = {
  studioAria: string;
  modeLabel: string;
  modes: Record<LoomMode, string>;
  starterLabel: string;
  starters: Record<LoomStarterId, string>;
  wordLabel: string;
  wordPlaceholder: string;
  textColorLabel: string;
  bgColorLabel: string;
  borderColorLabel: string;
  uploadPhotoBtn: string;
  maxColorsLabel: string;
  ditherLabel: string;
  beadSizeLabel: string;
  beadSizes: Record<BeadLoomSizeId, string>;
  columnsLabel: string;
  rowsLabel: string;
  optionsLabel: string;
  showWarpLabel: string;
  mirrorXLabel: string;
  brushLabel: string;
  emptyBrush: string;
  downloadPng: string;
  downloadCsv: string;
  copyWordChart: string;
  copiedChart: string;
  weavingTrackerLabel: string;
  prevRow: string;
  nextRow: string;
  activeRowHint: string;
  summaryWidth: string;
  summaryLength: string;
  summaryWarps: string;
  summaryThreads: string;
  summaryTotalBeads: string;
  canvasAria: string;
  paintTip: string;
  shoppingHeading: string;
  colCode: string;
  colColor: string;
  colBeads: string;
  colShare: string;
  colGrams: string;
  wordChartHeading: string;
  wordChartSub: string;
  showAllRows: string;
  showFewerRows: string;
};

const BEAD_LOOM_COPY: Record<Locale, BeadLoomCopy> = {
  en: {
    studioAria: 'Bead loom pattern maker studio',
    modeLabel: '1. Creation mode',
    modes: {
      starter: 'Motifs',
      word: 'Name / Word',
      photo: 'Photo',
    },
    starterLabel: 'Starter loom motif',
    starters: {
      southwest: 'Southwest Diamond',
      floral: 'Daisy Vine',
      chevron: 'Rainbow Chevron',
      checker: 'Gold Checker',
    },
    wordLabel: 'Bracelet text (A–Z, 0–9, ♥)',
    wordPlaceholder: 'e.g. LOVE or PIXVAEL',
    textColorLabel: 'Text DB',
    bgColorLabel: 'Base DB',
    borderColorLabel: 'Border DB',
    uploadPhotoBtn: 'Upload photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max Delica colors',
    ditherLabel: 'Floyd-Steinberg dithering',
    beadSizeLabel: '2. Bead size & loom dimensions',
    beadSizes: {
      'delica-11': 'Miyuki Delica 11/0 (1.6×1.3mm)',
      'seed-11': '11/0 Round Seed (2.0×1.5mm)',
    },
    columnsLabel: 'Width (columns)',
    rowsLabel: 'Length (rows)',
    optionsLabel: '3. Weaving options',
    showWarpLabel: 'Show warp threads & 5-row dividers',
    mirrorXLabel: 'Mirror L/R paint symmetry',
    brushLabel: '4. Click grid to paint DB color',
    emptyBrush: 'Empty',
    downloadPng: 'Download printable loom chart PNG',
    downloadCsv: 'Download Miyuki DB list CSV',
    copyWordChart: 'Copy row-by-row word chart',
    copiedChart: '✓ Copied word chart',
    weavingTrackerLabel: 'Live row weaving tracker',
    prevRow: '← Prev row',
    nextRow: 'Next row →',
    activeRowHint: 'Pick up beads left-to-right for this weft pass:',
    summaryWidth: 'Width',
    summaryLength: 'Length',
    summaryWarps: 'Warp threads',
    summaryThreads: 'Warp / Weft thread',
    summaryTotalBeads: 'Total beads',
    canvasAria: 'Interactive Miyuki Delica bead loom grid',
    paintTip: 'Click any bead cell to repaint with the selected Miyuki DB color. Orange bar highlights your active weaving row.',
    shoppingHeading: 'Miyuki Delica 11/0 shopping list',
    colCode: 'DB Code',
    colColor: 'Color',
    colBeads: 'Beads',
    colShare: 'Share',
    colGrams: 'Est. grams',
    wordChartHeading: 'Row-by-row bead pickup guide',
    wordChartSub: 'String each row left-to-right on your needle, press up between warp threads, and pass back over top.',
    showAllRows: 'Show all rows',
    showFewerRows: 'Show fewer rows',
  },
  ja: {
    studioAria: 'ビーズ織り図案スタジオ',
    modeLabel: '1. 作成モード',
    modes: {
      starter: '見本柄',
      word: '文字・名前',
      photo: '写真変換',
    },
    starterLabel: '織機サンプル模様',
    starters: {
      southwest: 'ネイティブ菱形',
      floral: 'デイジー花柄',
      chevron: 'レインボー山型',
      checker: 'ゴールド市松',
    },
    wordLabel: '文字入力 (A–Z, 0–9, ♥)',
    wordPlaceholder: '例: LOVE や名前',
    textColorLabel: '文字色',
    bgColorLabel: '地色',
    borderColorLabel: '縁取り色',
    uploadPhotoBtn: '画像を読み込む (JPG / PNG / WebP)',
    maxColorsLabel: '最大ビーズ色数',
    ditherLabel: '誤差拡散ディザリング',
    beadSizeLabel: '2. ビーズ規格と織機サイズ',
    beadSizes: {
      'delica-11': 'ミユキ デリカビーズ 11/0 (1.6×1.3mm)',
      'seed-11': '丸小ビーズ 11/0 (2.0×1.5mm)',
    },
    columnsLabel: '幅（横の列数）',
    rowsLabel: '長さ（縦の段数）',
    optionsLabel: '3. 描画・織りオプション',
    showWarpLabel: 'たて糸と5段ごとの区切り線を表示',
    mirrorXLabel: '左右対称ペイント',
    brushLabel: '4. マスをクリックしてDB色番で修正',
    emptyBrush: '空白',
    downloadPng: '印刷用ビーズ織り図案 PNG を保存',
    downloadCsv: 'デリカ DB 色番リスト CSV を保存',
    copyWordChart: '段ごとの拾い数リストをコピー',
    copiedChart: '✓ コピーしました',
    weavingTrackerLabel: '現在の織り段トラッカー',
    prevRow: '← 前の段',
    nextRow: '次の段 →',
    activeRowHint: 'この段で左から針に拾うビーズの並び：',
    summaryWidth: '仕上がり幅',
    summaryLength: '仕上がり長さ',
    summaryWarps: 'たて糸本数',
    summaryThreads: '目安糸長 (経/緯)',
    summaryTotalBeads: '合計ビーズ数',
    canvasAria: 'ビーズ織り図案グリッド',
    paintTip: '左のDB色番を選んで図案のマスをクリックすると1粒ずつ色替えできます。オレンジ枠が今織っている段です。',
    shoppingHeading: 'デリカビーズ 11/0 必要数・グラム目安',
    colCode: '色番',
    colColor: 'カラー',
    colBeads: '粒数',
    colShare: '割合',
    colGrams: '目安重量',
    wordChartHeading: '段ごとのビーズ拾い順ガイド',
    wordChartSub: '1段分を左から順番に針へ通し、たて糸の下から押し上げて上を通って戻します。',
    showAllRows: 'すべての段を表示',
    showFewerRows: '折りたたむ',
  },
  ko: {
    studioAria: '비즈룸 팔찌 도안 스튜디오',
    modeLabel: '1. 제작 모드',
    modes: {
      starter: '기본 패턴',
      word: '이니셜/문구',
      photo: '사진 변환',
    },
    starterLabel: '기본 비즈룸 패턴',
    starters: {
      southwest: '다이아몬드 에스닉',
      floral: '데이지 플라워',
      chevron: '무지개 쉐브론',
      checker: '골드 체커보드',
    },
    wordLabel: '팔찌 문구 (A–Z, 0–9, ♥)',
    wordPlaceholder: '예: LOVE 또는 이름',
    textColorLabel: '글자 색',
    bgColorLabel: '바탕 색',
    borderColorLabel: '테두리',
    uploadPhotoBtn: '사진 업로드 (JPG / PNG / WebP)',
    maxColorsLabel: '최대 비즈 색상',
    ditherLabel: 'Floyd-Steinberg 디더링',
    beadSizeLabel: '2. 비즈 규격 및 베틀 크기',
    beadSizes: {
      'delica-11': '미유키 델리카 11/0 (1.6×1.3mm)',
      'seed-11': '11/0 시드비즈 (2.0×1.5mm)',
    },
    columnsLabel: '가로 칸 수 (열)',
    rowsLabel: '세로 길이 (행)',
    optionsLabel: '3. 직조 옵션',
    showWarpLabel: '날실(세로줄) 및 5행 구분선 표시',
    mirrorXLabel: '좌우 대칭 칠하기',
    brushLabel: '4. 칸을 클릭해 DB 색상 수정',
    emptyBrush: '비움',
    downloadPng: '인쇄용 비즈룸 도안 PNG 저장',
    downloadCsv: '미유키 DB 재료표 CSV 저장',
    copyWordChart: '행별 비즈 순서 텍스트 복사',
    copiedChart: '✓ 복사 완료',
    weavingTrackerLabel: '현재 직조 행 트래커',
    prevRow: '← 이전 행',
    nextRow: '다음 행 →',
    activeRowHint: '이번 행에서 왼쪽부터 바늘에 꿸 비즈 순서:',
    summaryWidth: '완성 폭',
    summaryLength: '완성 길이',
    summaryWarps: '날실 개수',
    summaryThreads: '예상 실 길이(날/씨)',
    summaryTotalBeads: '총 비즈 수',
    canvasAria: '대화형 미유키 델리카 비즈룸 격자',
    paintTip: '왼쪽에서 DB 색상을 고른 뒤 격자 칸을 클릭해 수정하세요. 주황색 표시줄이 현재 작업 중인 행입니다.',
    shoppingHeading: '미유키 델리카 11/0 재료 및 중량표',
    colCode: 'DB 코드',
    colColor: '색상',
    colBeads: '개수',
    colShare: '비율',
    colGrams: '예상 g',
    wordChartHeading: '행별 비즈 끼우기 가이드',
    wordChartSub: '각 행의 비즈를 왼쪽부터 순서대로 꿰어 날실 사이에 밀어 넣은 뒤 위쪽으로 되돌아 통과합니다.',
    showAllRows: '전체 행 보기',
    showFewerRows: '접기',
  },
  es: {
    studioAria: 'Estudio de patrones para telar de abalorios',
    modeLabel: '1. Modo de creación',
    modes: {
      starter: 'Motivos',
      word: 'Nombre / Texto',
      photo: 'Foto',
    },
    starterLabel: 'Patrón base de telar',
    starters: {
      southwest: 'Rombo Étnico',
      floral: 'Margaritas',
      chevron: 'Chevron Arcoíris',
      checker: 'Damero Dorado',
    },
    wordLabel: 'Texto pulsera (A–Z, 0–9, ♥)',
    wordPlaceholder: 'Ej: LOVE o tu nombre',
    textColorLabel: 'Letra',
    bgColorLabel: 'Fondo',
    borderColorLabel: 'Borde',
    uploadPhotoBtn: 'Subir foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Colores máximos',
    ditherLabel: 'Tramado Floyd-Steinberg',
    beadSizeLabel: '2. Tipo de cuenta y tamaño',
    beadSizes: {
      'delica-11': 'Miyuki Delica 11/0 (1.6×1.3mm)',
      'seed-11': 'Rocalla 11/0 (2.0×1.5mm)',
    },
    columnsLabel: 'Ancho (columnas)',
    rowsLabel: 'Largo (filas)',
    optionsLabel: '3. Opciones de tejido',
    showWarpLabel: 'Mostrar hilos de urdimbre y cada 5 filas',
    mirrorXLabel: 'Simetría espejo izq/der',
    brushLabel: '4. Pulsa la cuadrícula para pintar',
    emptyBrush: 'Vacío',
    downloadPng: 'Descargar patrón imprimible PNG',
    downloadCsv: 'Descargar lista Miyuki DB CSV',
    copyWordChart: 'Copiar guía fila por fila',
    copiedChart: '✓ Guía copiada',
    weavingTrackerLabel: 'Seguimiento de fila activa',
    prevRow: '← Anterior',
    nextRow: 'Siguiente →',
    activeRowHint: 'Recoge las cuentas de izquierda a derecha en esta pasada:',
    summaryWidth: 'Ancho',
    summaryLength: 'Largo',
    summaryWarps: 'Hilos urdimbre',
    summaryThreads: 'Hilo urdimbre/trama',
    summaryTotalBeads: 'Total cuentas',
    canvasAria: 'Cuadrícula interactiva de telar Miyuki Delica',
    paintTip: 'Elige un código DB a la izquierda y pulsa cualquier cuenta para cambiarla. La línea naranja marca tu fila actual.',
    shoppingHeading: 'Lista de Miyuki Delica 11/0 y gramos',
    colCode: 'Código DB',
    colColor: 'Color',
    colBeads: 'Cuentas',
    colShare: '%',
    colGrams: 'Gramos est.',
    wordChartHeading: 'Guía de cuentas fila por fila',
    wordChartSub: 'Ensarta cada fila de izquierda a derecha, colócala bajo la urdimbre y vuelve por encima.',
    showAllRows: 'Mostrar todas las filas',
    showFewerRows: 'Mostrar menos',
  },
  'pt-BR': {
    studioAria: 'Estúdio de gráficos para tear de miçangas',
    modeLabel: '1. Modo de criação',
    modes: {
      starter: 'Motivos',
      word: 'Nome / Palavra',
      photo: 'Foto',
    },
    starterLabel: 'Modelo pronto de tear',
    starters: {
      southwest: 'Losango Tribal',
      floral: 'Margaridas',
      chevron: 'Chevron Arco-Íris',
      checker: 'Xadrez Dourado',
    },
    wordLabel: 'Texto da pulseira (A–Z, 0–9, ♥)',
    wordPlaceholder: 'Ex: LOVE ou seu nome',
    textColorLabel: 'Texto',
    bgColorLabel: 'Fundo',
    borderColorLabel: 'Borda',
    uploadPhotoBtn: 'Enviar foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Máximo de cores',
    ditherLabel: 'Dithering Floyd-Steinberg',
    beadSizeLabel: '2. Miçanga e dimensões do tear',
    beadSizes: {
      'delica-11': 'Miyuki Delica 11/0 (1.6×1.3mm)',
      'seed-11': 'Miçanga 11/0 (2.0×1.5mm)',
    },
    columnsLabel: 'Largura (colunas)',
    rowsLabel: 'Comprimento (fileiras)',
    optionsLabel: '3. Opções do tear',
    showWarpLabel: 'Mostrar fios de urdidura e a cada 5 fileiras',
    mirrorXLabel: 'Simetria espelhada L/R',
    brushLabel: '4. Clique na grade para pintar',
    emptyBrush: 'Vazio',
    downloadPng: 'Baixar gráfico imprimível PNG',
    downloadCsv: 'Baixar lista Miyuki DB CSV',
    copyWordChart: 'Copiar guia fileira por fileira',
    copiedChart: '✓ Guia copiado',
    weavingTrackerLabel: 'Marcador da fileira atual',
    prevRow: '← Anterior',
    nextRow: 'Próxima →',
    activeRowHint: 'Pegue as miçangas da esquerda para a direita nesta passada:',
    summaryWidth: 'Largura',
    summaryLength: 'Comprimento',
    summaryWarps: 'Fios urdidura',
    summaryThreads: 'Linha urdidura/trama',
    summaryTotalBeads: 'Total de miçangas',
    canvasAria: 'Grade interativa para tear de miçangas Miyuki Delica',
    paintTip: 'Escolha um código DB à esquerda e clique em qualquer miçanga para alterar. A faixa laranja marca sua fileira atual.',
    shoppingHeading: 'Lista de compra Miyuki Delica 11/0',
    colCode: 'Código DB',
    colColor: 'Cor',
    colBeads: 'Miçangas',
    colShare: '%',
    colGrams: 'Gramas est.',
    wordChartHeading: 'Guia de miçangas por fileira',
    wordChartSub: 'Passe cada fileira na agulha da esquerda para a direita, encaixe nos fios e retorne por cima.',
    showAllRows: 'Mostrar todas as fileiras',
    showFewerRows: 'Mostrar menos',
  },
  de: {
    studioAria: 'Perlenwebrahmen-Muster-Studio',
    modeLabel: '1. Erstellungsmodus',
    modes: {
      starter: 'Motive',
      word: 'Name / Wort',
      photo: 'Foto',
    },
    starterLabel: 'Fertige Webrahmen-Vorlage',
    starters: {
      southwest: 'Rautenmuster',
      floral: 'Gänseblümchen',
      chevron: 'Regenbogen-Chevron',
      checker: 'Gold-Schachbrett',
    },
    wordLabel: 'Armband-Text (A–Z, 0–9, ♥)',
    wordPlaceholder: 'z. B. LOVE oder Name',
    textColorLabel: 'Text',
    bgColorLabel: 'Hintergrund',
    borderColorLabel: 'Rahmen',
    uploadPhotoBtn: 'Foto hochladen (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. Perlenfarben',
    ditherLabel: 'Floyd-Steinberg-Dithering',
    beadSizeLabel: '2. Perlengröße & Webrahmen-Maße',
    beadSizes: {
      'delica-11': 'Miyuki Delica 11/0 (1,6×1,3 mm)',
      'seed-11': 'Rocailles 11/0 (2,0×1,5 mm)',
    },
    columnsLabel: 'Breite (Spalten)',
    rowsLabel: 'Länge (Reihen)',
    optionsLabel: '3. Webrahmen-Optionen',
    showWarpLabel: 'Kettfäden & jede 5. Reihe anzeigen',
    mirrorXLabel: 'L/R-Symmetrie spiegeln',
    brushLabel: '4. Auf Raster klicken zum Malen',
    emptyBrush: 'Leer',
    downloadPng: 'Druckbares Muster-PNG laden',
    downloadCsv: 'Miyuki-DB-Liste als CSV laden',
    copyWordChart: 'Reihen-Anleitung kopieren',
    copiedChart: '✓ Anleitung kopiert',
    weavingTrackerLabel: 'Aktive Reihen-Markierung',
    prevRow: '← Zurück',
    nextRow: 'Weiter →',
    activeRowHint: 'Perlen von links nach rechts für diesen Durchgang auffädeln:',
    summaryWidth: 'Breite',
    summaryLength: 'Länge',
    summaryWarps: 'Kettfäden',
    summaryThreads: 'Kett-/Schussfaden',
    summaryTotalBeads: 'Perlen gesamt',
    canvasAria: 'Interaktives Miyuki-Delica-Perlenwebrahmen-Raster',
    paintTip: 'Wähle links einen DB-Code und klicke auf eine Perle. Der orange Streifen markiert deine aktuelle Reihe.',
    shoppingHeading: 'Miyuki-Delica-11/0-Einkaufsliste',
    colCode: 'DB-Code',
    colColor: 'Farbe',
    colBeads: 'Perlen',
    colShare: '%',
    colGrams: 'Ca. Gramm',
    wordChartHeading: 'Perlen-Anleitung Reihe für Reihe',
    wordChartSub: 'Jede Reihe von links nach rechts auffädeln, unter den Kettfäden einlegen und oben zurückführen.',
    showAllRows: 'Alle Reihen anzeigen',
    showFewerRows: 'Weniger anzeigen',
  },
  fr: {
    studioAria: 'Studio de grilles pour métier à tisser les perles',
    modeLabel: '1. Mode de création',
    modes: {
      starter: 'Motifs',
      word: 'Prénom / Mot',
      photo: 'Photo',
    },
    starterLabel: 'Modèle de tissage prêt à l’emploi',
    starters: {
      southwest: 'Losanges Tribaux',
      floral: 'Marguerites',
      chevron: 'Chevron Arc-en-Ciel',
      checker: 'Damier Doré',
    },
    wordLabel: 'Texte du bracelet (A–Z, 0–9, ♥)',
    wordPlaceholder: 'Ex : LOVE ou prénom',
    textColorLabel: 'Texte',
    bgColorLabel: 'Fond',
    borderColorLabel: 'Bordure',
    uploadPhotoBtn: 'Importer une photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. de couleurs',
    ditherLabel: 'Tramage Floyd-Steinberg',
    beadSizeLabel: '2. Taille de perles & dimensions',
    beadSizes: {
      'delica-11': 'Miyuki Delica 11/0 (1,6×1,3 mm)',
      'seed-11': 'Rocailles 11/0 (2,0×1,5 mm)',
    },
    columnsLabel: 'Largeur (colonnes)',
    rowsLabel: 'Longueur (rangs)',
    optionsLabel: '3. Options du métier',
    showWarpLabel: 'Afficher fils de chaîne & tous les 5 rangs',
    mirrorXLabel: 'Symétrie miroir G/D',
    brushLabel: '4. Cliquer sur la grille pour peindre',
    emptyBrush: 'Vide',
    downloadPng: 'Télécharger la grille PNG imprimable',
    downloadCsv: 'Télécharger la liste Miyuki DB CSV',
    copyWordChart: 'Copier le guide rang par rang',
    copiedChart: '✓ Guide copié',
    weavingTrackerLabel: 'Suivi du rang en cours',
    prevRow: '← Précédent',
    nextRow: 'Suivant →',
    activeRowHint: 'Enfilez les perles de gauche à droite pour ce passage :',
    summaryWidth: 'Largeur',
    summaryLength: 'Longueur',
    summaryWarps: 'Fils de chaîne',
    summaryThreads: 'Fil chaîne / trame',
    summaryTotalBeads: 'Total perles',
    canvasAria: 'Grille interactive de métier à tisser Miyuki Delica',
    paintTip: 'Choisissez un code DB à gauche et cliquez sur une perle pour la modifier. La bande orange indique le rang actif.',
    shoppingHeading: 'Liste d’achat Miyuki Delica 11/0',
    colCode: 'Code DB',
    colColor: 'Couleur',
    colBeads: 'Perles',
    colShare: '%',
    colGrams: 'Grammes est.',
    wordChartHeading: 'Guide de tissage rang par rang',
    wordChartSub: 'Enfilez chaque rang de gauche à droite, placez-le sous les fils de chaîne puis repassez au-dessus.',
    showAllRows: 'Afficher tous les rangs',
    showFewerRows: 'Afficher moins',
  },
};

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

export function BeadLoomStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = BEAD_LOOM_COPY[locale] ?? BEAD_LOOM_COPY.en;

  const [mode, setMode] = useState<LoomMode>('starter');
  const [starterId, setStarterId] = useState<LoomStarterId>('southwest');
  const [word, setWord] = useState('LOVE');
  const [textColor, setTextColor] = useState(0);
  const [bgColor, setBgColor] = useState(2);
  const [borderColor, setBorderColor] = useState(12);
  const [beadSize, setBeadSize] = useState<BeadLoomSizeId>('delica-11');
  const [columns, setColumns] = useState(11);
  const [rows, setRows] = useState(44);
  const [maxColors, setMaxColors] = useState(8);
  const [dither, setDither] = useState(false);
  const [showWarp, setShowWarp] = useState(true);
  const [mirrorX, setMirrorX] = useState(false);
  const [activeBrush, setActiveBrush] = useState(12); // DB0724 Turquoise
  const [activeRow, setActiveRow] = useState(0);
  const [showAllRows, setShowAllRows] = useState(false);
  const [copiedChart, setCopiedChart] = useState(false);
  const [photoBuffer, setPhotoBuffer] = useState<{
    width: number;
    height: number;
    rgba: Uint8ClampedArray;
    name: string;
  } | null>(null);
  const [editOverlay, setEditOverlay] = useState<{ key: string; cells: Int16Array } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const configKey = `${mode}|${starterId}|${word}|${textColor}|${bgColor}|${borderColor}|${columns}|${rows}|${maxColors}|${dither}|${photoBuffer?.name ?? ''}`;

  const baseGrid = useMemo<BeadLoomGrid>(() => {
    if (mode === 'word') {
      return buildWordLoomPattern({
        word,
        textColorIndex: textColor,
        bgColorIndex: bgColor,
        borderColorIndex: borderColor,
        columns,
      });
    }
    if (mode === 'photo' && photoBuffer) {
      return convertRgbaToLoomGrid({
        rgba: photoBuffer.rgba,
        srcWidth: photoBuffer.width,
        srcHeight: photoBuffer.height,
        columns,
        rows,
        maxColors,
        dither,
      });
    }
    return buildStarterLoomPattern(starterId, columns, rows);
  }, [mode, starterId, word, textColor, bgColor, borderColor, columns, rows, maxColors, dither, photoBuffer]);

  const grid = useMemo<BeadLoomGrid>(() => {
    if (editOverlay && editOverlay.key === configKey && editOverlay.cells.length === baseGrid.cells.length) {
      return { ...baseGrid, cells: editOverlay.cells };
    }
    return baseGrid;
  }, [baseGrid, editOverlay, configKey]);

  const safeActiveRow = Math.min(activeRow, Math.max(0, grid.rows - 1));
  const summary = useMemo(() => summarizeLoomMaterials(grid, beadSize), [grid, beadSize]);
  const wordChartRows = useMemo(() => buildLoomRowWordChart(grid), [grid]);
  const activeFormula = useMemo(
    () => formatLoomRowFormula(grid, safeActiveRow),
    [grid, safeActiveRow],
  );

  // Canvas dimensions based on real Delica 1.6:1.3 or Seed 2.0:1.5 aspect ratio
  const spec = BEAD_SIZE_SPECS[beadSize];
  const cellW = Math.max(12, Math.min(24, Math.floor(420 / Math.max(grid.columns, 11))));
  const cellH = Math.max(10, Math.round(cellW * (spec.beadHeightMm / spec.beadWidthMm)));
  const marginLeft = 36;
  const marginTop = 24;
  const marginRight = 16;
  const marginBottom = 14;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const widthPx = marginLeft + grid.columns * cellW + marginRight;
    const heightPx = marginTop + grid.rows * cellH + marginBottom;
    canvas.width = widthPx;
    canvas.height = heightPx;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, widthPx, heightPx);

    // Subtle warp threads (columns + 1 vertical threads)
    if (showWarp) {
      ctx.strokeStyle = 'rgba(23, 23, 26, 0.28)';
      ctx.lineWidth = 1;
      for (let c = 0; c <= grid.columns; c += 1) {
        const x = marginLeft + c * cellW + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, marginTop - 6);
        ctx.lineTo(x, marginTop + grid.rows * cellH + 6);
        ctx.stroke();
      }
    }

    // Draw rectangular cylinder beads
    for (let r = 0; r < grid.rows; r += 1) {
      const py = marginTop + r * cellH;
      for (let c = 0; c < grid.columns; c += 1) {
        const px = marginLeft + c * cellW;
        const colorIdx = grid.cells[r * grid.columns + c];
        if (colorIdx < 0 || colorIdx >= MIYUKI_DELICA_PALETTE.length) {
          ctx.fillStyle = '#f3f3f6';
          ctx.fillRect(px + 1, py + 1, cellW - 2, cellH - 2);
          continue;
        }
        const hex = MIYUKI_DELICA_PALETTE[colorIdx].hex;
        ctx.fillStyle = hex;
        ctx.fillRect(px + 1.5, py + 1, cellW - 3, cellH - 2);
        // Subtle bead sheen highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.fillRect(px + 2.5, py + 2, Math.max(2, Math.floor((cellW - 5) * 0.35)), cellH - 4);
        ctx.strokeStyle = 'rgba(23, 23, 26, 0.24)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(px + 1.5, py + 1, cellW - 3, cellH - 2);
      }
    }

    // 5-row dividers for easy counting
    if (showWarp) {
      ctx.strokeStyle = 'rgba(51, 70, 240, 0.45)';
      ctx.lineWidth = 1.25;
      for (let r = 5; r < grid.rows; r += 5) {
        const y = marginTop + r * cellH + 0.5;
        ctx.beginPath();
        ctx.moveTo(marginLeft, y);
        ctx.lineTo(marginLeft + grid.columns * cellW, y);
        ctx.stroke();
      }
    }

    // Active weaving row highlight
    const activeY = marginTop + safeActiveRow * cellH;
    ctx.strokeStyle = '#ff5b3a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(marginLeft - 1, activeY, grid.columns * cellW + 2, cellH);

    // Row & column numbers
    ctx.fillStyle = '#4b5059';
    ctx.font = '600 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < grid.rows; r += 1) {
      const rowNum = r + 1;
      if (rowNum === 1 || rowNum % 5 === 0 || rowNum === grid.rows || r === safeActiveRow) {
        ctx.fillStyle = r === safeActiveRow ? '#ff5b3a' : '#4b5059';
        ctx.fillText(String(rowNum), marginLeft - 6, marginTop + r * cellH + cellH / 2);
      }
    }
    ctx.fillStyle = '#4b5059';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (let c = 0; c < grid.columns; c += 1) {
      const colNum = c + 1;
      if (colNum === 1 || colNum % 5 === 0 || colNum === grid.columns) {
        ctx.fillText(String(colNum), marginLeft + c * cellW + cellW / 2, marginTop - 8);
      }
    }
  }, [grid, cellW, cellH, showWarp, safeActiveRow]);

  function handleCanvasClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (event.clientX - rect.left) * scaleX;
    const cy = (event.clientY - rect.top) * scaleY;

    const col = Math.floor((cx - marginLeft) / cellW);
    const row = Math.floor((cy - marginTop) / cellH);
    if (col < 0 || col >= grid.columns || row < 0 || row >= grid.rows) return;

    const nextCells = new Int16Array(grid.cells);
    nextCells[row * grid.columns + col] = activeBrush;
    if (mirrorX) {
      const mirroredCol = grid.columns - 1 - col;
      nextCells[row * grid.columns + mirroredCol] = activeBrush;
    }
    setEditOverlay({ key: configKey, cells: nextCells });
    setActiveRow(row);
  }

  function handlePhotoUpload(file: File) {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const maxDim = 256;
      const scale = Math.min(1, maxDim / Math.max(1, img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const ctx = off.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        setPhotoBuffer({ width: w, height: h, rgba: data, name: file.name });
        setMode('photo');
        setEditOverlay(null);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  }

  function handleExportPng() {
    const src = canvasRef.current;
    if (!src) return;
    const legendCols = 3;
    const legendRows = Math.ceil(summary.rows.length / legendCols);
    const footerH = 72 + legendRows * 24;
    const out = document.createElement('canvas');
    out.width = Math.max(src.width + 32, 680);
    out.height = src.height + footerH + 46;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.fillStyle = '#17171a';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText(
      `Pixvael Bead Loom Pattern · ${grid.columns} cols × ${grid.rows} rows · ${summary.warpThreadCount} warps · ${summary.braceletWidthMm}×${summary.braceletLengthMm}mm`,
      16,
      26,
    );
    ctx.drawImage(src, 16, 40);

    // 1-inch (25.4mm) calibration bar next to chart header
    const calY = src.height + 56;
    const calPx = Math.round((25.4 / spec.beadWidthMm) * cellW);
    ctx.strokeStyle = '#17171a';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, calY, Math.min(calPx, 240), 14);
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    ctx.fillStyle = '#4b5059';
    ctx.fillText('1 inch (25.4mm) print scale reference', 24 + Math.min(calPx, 240), calY + 11);

    const ly = calY + 30;
    const colW = Math.floor((out.width - 32) / legendCols);
    summary.rows.forEach((row, i) => {
      const col = i % legendCols;
      const r = Math.floor(i / legendCols);
      const x = 16 + col * colW;
      const y = ly + r * 24;
      ctx.fillStyle = row.hex;
      ctx.fillRect(x, y, 14, 14);
      ctx.strokeStyle = '#17171a';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, 14, 14);
      ctx.fillStyle = '#17171a';
      ctx.fillText(`${row.code}: ${row.count} (~${row.estimatedGrams}g)`, x + 20, y + 11);
    });

    out.toBlob((blob) => {
      if (blob) downloadBlob(blob, `pixvael-bead-loom-${grid.columns}x${grid.rows}.png`);
    }, 'image/png');
  }

  function handleExportCsv() {
    const csv = buildLoomMaterialsCsv(summary);
    downloadBlob(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
      `pixvael-miyuki-delica-${grid.columns}x${grid.rows}.csv`,
    );
  }

  async function handleCopyWordChart() {
    const header = `Pixvael Bead Loom Word Chart (${grid.columns} cols × ${grid.rows} rows · ${summary.warpThreadCount} warp threads)\n\n`;
    const body = header + wordChartRows.join('\n');
    try {
      await navigator.clipboard.writeText(body);
      setCopiedChart(true);
      setTimeout(() => setCopiedChart(false), 2000);
    } catch {
      downloadBlob(
        new Blob([body], { type: 'text/plain;charset=utf-8' }),
        `pixvael-bead-loom-rows-${grid.columns}x${grid.rows}.txt`,
      );
    }
  }

  return (
    <section
      id="tool"
      aria-label={copy.studioAria}
      className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]"
    >
      {/* Left Controls Column */}
      <div className="flex flex-col gap-5 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.modeLabel}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(['starter', 'word', 'photo'] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  setEditOverlay(null);
                }}
                className={`min-h-10 rounded-xl border px-2 text-xs font-semibold transition-colors ${
                  mode === m
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-bg text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {copy.modes[m]}
              </button>
            ))}
          </div>

          {mode === 'starter' && (
            <div className="mt-3">
              <label htmlFor="loom-starter" className="text-xs font-medium text-st-ink-2">
                {copy.starterLabel}
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {(['southwest', 'floral', 'chevron', 'checker'] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={starterId === id}
                    onClick={() => {
                      setStarterId(id);
                      setEditOverlay(null);
                    }}
                    className={`min-h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                      starterId === id
                        ? 'border-st-ink bg-st-accent-tint text-st-ink'
                        : 'border-st-line text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.starters[id]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'word' && (
            <div className="mt-3 space-y-2.5">
              <label htmlFor="loom-word-input" className="block text-xs font-medium text-st-ink-2">
                {copy.wordLabel}
              </label>
              <input
                id="loom-word-input"
                type="text"
                maxLength={16}
                value={word}
                onChange={(e) => {
                  setWord(e.target.value);
                  setEditOverlay(null);
                }}
                placeholder={copy.wordPlaceholder}
                className="min-h-10 w-full rounded-xl border border-st-line bg-st-bg px-3 font-mono text-sm uppercase tracking-wider text-st-ink"
              />
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {[
                  { label: copy.textColorLabel, value: textColor, setter: setTextColor },
                  { label: copy.bgColorLabel, value: bgColor, setter: setBgColor },
                  { label: copy.borderColorLabel, value: borderColor, setter: setBorderColor },
                ].map((ctrl) => (
                  <label key={ctrl.label} className="flex flex-col gap-1 text-st-ink-2">
                    <span>{ctrl.label}</span>
                    <select
                      value={ctrl.value}
                      onChange={(e) => {
                        ctrl.setter(Number(e.target.value));
                        setEditOverlay(null);
                      }}
                      className="rounded-lg border border-st-line bg-st-bg px-1.5 py-1.5 font-mono text-[11px] text-st-ink"
                    >
                      {MIYUKI_DELICA_PALETTE.map((c, idx) => (
                        <option key={c.code} value={idx}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </div>
          )}

          {mode === 'photo' && (
            <div className="mt-3 space-y-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handlePhotoUpload(file);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-11 w-full rounded-xl bg-st-invert px-4 text-sm font-semibold text-st-on-invert transition-opacity hover:opacity-90"
              >
                {copy.uploadPhotoBtn}
              </button>
              <label className="flex justify-between text-xs text-st-ink-2">
                <span>{copy.maxColorsLabel}</span>
                <span className="font-mono font-semibold text-st-ink">{maxColors}</span>
              </label>
              <input
                type="range"
                min={2}
                max={16}
                value={maxColors}
                onChange={(e) => {
                  setMaxColors(Number(e.target.value));
                  setEditOverlay(null);
                }}
                className="w-full"
              />
              <label className="flex items-center gap-2 text-xs text-st-ink-2">
                <input
                  type="checkbox"
                  checked={dither}
                  onChange={(e) => {
                    setDither(e.target.checked);
                    setEditOverlay(null);
                  }}
                />
                {copy.ditherLabel}
              </label>
            </div>
          )}
        </div>

        {/* Size & Dimensions */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.beadSizeLabel}
          </p>
          <select
            aria-label={copy.beadSizeLabel}
            value={beadSize}
            onChange={(e) => setBeadSize(e.target.value as BeadLoomSizeId)}
            className="mt-2 min-h-10 w-full rounded-xl border border-st-line bg-st-bg px-3 text-xs font-medium text-st-ink"
          >
            <option value="delica-11">{copy.beadSizes['delica-11']}</option>
            <option value="seed-11">{copy.beadSizes['seed-11']}</option>
          </select>

          <div className="mt-3 space-y-2.5">
            <label className="block text-xs text-st-ink-2">
              <span className="flex justify-between">
                <span>{copy.columnsLabel}</span>
                <span className="font-mono font-semibold text-st-ink">{columns}</span>
              </span>
              <input
                type="range"
                min={mode === 'word' ? 9 : 5}
                max={32}
                value={columns}
                onChange={(e) => {
                  setColumns(clampLoomColumns(Number(e.target.value)));
                  setEditOverlay(null);
                }}
                className="mt-1 w-full"
              />
            </label>
            {mode !== 'word' && (
              <label className="block text-xs text-st-ink-2">
                <span className="flex justify-between">
                  <span>{copy.rowsLabel}</span>
                  <span className="font-mono font-semibold text-st-ink">{rows}</span>
                </span>
                <input
                  type="range"
                  min={16}
                  max={96}
                  step={2}
                  value={rows}
                  onChange={(e) => {
                    setRows(clampLoomRows(Number(e.target.value)));
                    setEditOverlay(null);
                  }}
                  className="mt-1 w-full"
                />
              </label>
            )}
          </div>
        </div>

        {/* Options */}
        <div className="space-y-2 text-xs text-st-ink-2">
          <p className="font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.optionsLabel}
          </p>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showWarp}
              onChange={(e) => setShowWarp(e.target.checked)}
            />
            {copy.showWarpLabel}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={mirrorX}
              onChange={(e) => setMirrorX(e.target.checked)}
            />
            {copy.mirrorXLabel}
          </label>
        </div>

        {/* Miyuki DB Color Brush Palette */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.brushLabel}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveBrush(-1)}
              className={`flex h-7 items-center rounded-md border px-2 font-mono text-[11px] ${
                activeBrush === -1
                  ? 'border-st-ink bg-st-accent-tint font-bold text-st-ink'
                  : 'border-st-line text-st-ink-2'
              }`}
            >
              {copy.emptyBrush}
            </button>
            {MIYUKI_DELICA_PALETTE.map((c, idx) => (
              <button
                key={c.code}
                type="button"
                title={`${c.code} ${c.name}`}
                aria-label={`${c.code} ${c.name}`}
                onClick={() => setActiveBrush(idx)}
                className={`flex h-7 items-center gap-1 rounded-md border px-1.5 font-mono text-[10px] ${
                  activeBrush === idx
                    ? 'border-2 border-st-ink font-bold text-st-ink'
                    : 'border-st-line text-st-ink-2'
                }`}
              >
                <span
                  className="size-3 rounded-xs border border-black/20"
                  style={{ backgroundColor: c.hex }}
                />
                {c.code.replace('DB', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Exports */}
        <div className="flex flex-col gap-2 border-t border-st-line pt-4">
          <button
            type="button"
            onClick={handleExportPng}
            className="min-h-11 rounded-xl bg-st-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover"
          >
            {copy.downloadPng}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-10 rounded-xl border border-st-line bg-st-bg px-4 text-sm font-medium text-st-ink hover:border-st-ink"
          >
            {copy.downloadCsv}
          </button>
          <button
            type="button"
            onClick={handleCopyWordChart}
            className="min-h-10 rounded-xl border border-st-line bg-st-bg px-4 text-sm font-medium text-st-ink hover:border-st-ink"
          >
            {copiedChart ? copy.copiedChart : copy.copyWordChart}
          </button>
        </div>
      </div>

      {/* Right Interactive Canvas, Row Tracker & Shopping List */}
      <div className="flex min-w-0 flex-col gap-6">
        {/* Live Sizing Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            {
              label: copy.summaryWidth,
              value: `${summary.braceletWidthMm} mm`,
              sub: `${summary.braceletWidthInches}"`,
            },
            {
              label: copy.summaryLength,
              value: `${(summary.braceletLengthMm / 10).toFixed(1)} cm`,
              sub: `${summary.braceletLengthInches}"`,
            },
            {
              label: copy.summaryWarps,
              value: `${summary.warpThreadCount}`,
              sub: `${grid.columns} + 1`,
            },
            {
              label: copy.summaryThreads,
              value: `${summary.estimatedWarpMeters}m / ${summary.estimatedWeftMeters}m`,
              sub: 'warp / weft',
            },
            {
              label: copy.summaryTotalBeads,
              value: summary.totalBeads.toLocaleString(),
              sub: `${summary.rows.length} DB`,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-st-line bg-st-surface px-3.5 py-2.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-st-ink-3">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">
                {stat.value}
              </p>
              <p className="font-mono text-[11px] text-st-ink-3">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Active Weaving Row Tracker */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-st-accent-text">
              {copy.weavingTrackerLabel} · {safeActiveRow + 1} / {grid.rows}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={safeActiveRow <= 0}
                onClick={() => setActiveRow((r) => Math.max(0, r - 1))}
                className="min-h-8 rounded-lg border border-st-line bg-st-bg px-3 font-mono text-xs text-st-ink hover:border-st-accent disabled:opacity-40"
              >
                {copy.prevRow}
              </button>
              <button
                type="button"
                disabled={safeActiveRow >= grid.rows - 1}
                onClick={() => setActiveRow((r) => Math.min(grid.rows - 1, r + 1))}
                className="min-h-8 rounded-lg border border-st-line bg-st-bg px-3 font-mono text-xs text-st-ink hover:border-st-accent disabled:opacity-40"
              >
                {copy.nextRow}
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-st-ink-3">{copy.activeRowHint}</p>
          <p className="mt-1 rounded-lg border border-st-line bg-st-sunken px-3 py-2 font-mono text-xs font-semibold text-st-ink">
            {activeFormula}
          </p>
        </div>

        {/* Interactive Loom Grid */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-6">
          <div className="flex max-h-[620px] justify-center overflow-auto rounded-xl border border-st-line bg-white p-3">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="max-w-full cursor-crosshair"
              style={{ imageRendering: 'pixelated' }}
              aria-label={copy.canvasAria}
            />
          </div>
          <p className="mt-2.5 text-xs text-st-ink-3">{copy.paintTip}</p>
        </div>

        {/* Miyuki Delica Shopping Table */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-5">
          <h2 className="text-lg font-bold text-st-ink">{copy.shoppingHeading}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-st-line text-xs uppercase tracking-wider text-st-ink-3">
                  <th className="py-2 pr-3">{copy.colCode}</th>
                  <th className="py-2 pr-3">{copy.colColor}</th>
                  <th className="py-2 pr-3">{copy.colBeads}</th>
                  <th className="py-2 pr-3">{copy.colShare}</th>
                  <th className="py-2">{copy.colGrams}</th>
                </tr>
              </thead>
              <tbody>
                {summary.rows.map((row) => (
                  <tr key={row.code} className="border-b border-st-line/60">
                    <td className="py-2 pr-3 font-mono text-xs font-semibold text-st-ink">
                      {row.code}
                    </td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-2 text-st-ink">
                        <span
                          className="size-4 rounded-xs border border-black/20"
                          style={{ backgroundColor: row.hex }}
                        />
                        {row.name}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-mono font-semibold text-st-ink">
                      {row.count.toLocaleString()}
                    </td>
                    <td className="py-2 pr-3 font-mono text-st-ink-2">{row.percent}%</td>
                    <td className="py-2 font-mono text-st-ink-2">~{row.estimatedGrams} g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Row-by-Row Word Chart */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-st-ink">{copy.wordChartHeading}</h2>
              <p className="text-xs text-st-ink-3">{copy.wordChartSub}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyWordChart}
              className="min-h-9 rounded-lg border border-st-line bg-st-bg px-3 text-xs font-semibold text-st-ink hover:border-st-ink"
            >
              {copiedChart ? copy.copiedChart : copy.copyWordChart}
            </button>
          </div>
          <ol className="mt-3 max-h-64 space-y-1 overflow-y-auto rounded-xl border border-st-line bg-st-bg p-3 font-mono text-xs leading-relaxed text-st-ink-2">
            {(showAllRows ? wordChartRows : wordChartRows.slice(0, 12)).map((line, i) => (
              <li
                key={line + i}
                className={i === safeActiveRow ? 'font-bold text-st-accent-text' : undefined}
              >
                {line}
              </li>
            ))}
          </ol>
          {wordChartRows.length > 12 && (
            <button
              type="button"
              onClick={() => setShowAllRows((v) => !v)}
              className="mt-2 text-xs font-semibold text-st-accent-text underline"
            >
              {showAllRows
                ? copy.showFewerRows
                : `${copy.showAllRows} (${wordChartRows.length})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
