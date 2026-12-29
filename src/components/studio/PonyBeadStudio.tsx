'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  BEADTIN_PONY_PALETTE,
  PONY_BEAD_SPEC,
  buildPonyMaterialsCsv,
  buildPonyRowWordChart,
  buildStarterPonyPattern,
  buildWordPonyPattern,
  clampPonyColumns,
  clampPonyRows,
  convertRgbaToPonyGrid,
  formatPonyRowFormula,
  summarizePonyMaterials,
  type PonyBeadGrid,
  type PonyBeadGridMode,
  type PonyStarterId,
} from '@/lib/pony-bead';

type PonyMode = 'starter' | 'word' | 'photo';

type PonyBeadCopy = {
  studioAria: string;
  modeLabel: string;
  modes: Record<PonyMode, string>;
  starterLabel: string;
  starters: Record<PonyStarterId, string>;
  wordLabel: string;
  wordPlaceholder: string;
  textColorLabel: string;
  bgColorLabel: string;
  borderColorLabel: string;
  uploadPhotoBtn: string;
  maxColorsLabel: string;
  ditherLabel: string;
  gridSetupLabel: string;
  gridModes: Record<PonyBeadGridMode, string>;
  columnsLabel: string;
  rowsLabel: string;
  optionsLabel: string;
  showNumbersLabel: string;
  mirrorXLabel: string;
  brushLabel: string;
  emptyBrush: string;
  downloadPng: string;
  downloadCsv: string;
  copyWordChart: string;
  copiedChart: string;
  rowTrackerLabel: string;
  prevRow: string;
  nextRow: string;
  activeRowHint: string;
  summarySize: string;
  summaryCord: string;
  summaryTotalBeads: string;
  summaryColors: string;
  canvasAria: string;
  paintTip: string;
  shoppingHeading: string;
  colCode: string;
  colColor: string;
  colFinish: string;
  colBeads: string;
  colShare: string;
  colBags: string;
  wordChartHeading: string;
  wordChartSub: string;
  showAllRows: string;
  showFewerRows: string;
};

const PONY_BEAD_COPY: Record<Locale, PonyBeadCopy> = {
  en: {
    studioAria: 'Pony bead pattern generator studio',
    modeLabel: '1. Pattern source',
    modes: {
      starter: 'Motifs',
      word: 'Name / Word',
      photo: 'Photo',
    },
    starterLabel: 'Starter pony bead pattern',
    starters: {
      'rainbow-heart': 'Rainbow Heart',
      'kandi-smiley': 'Kandi Smiley',
      'pixel-mushroom': 'Pixel Mushroom',
      'checker-plaid': 'Neon Checker',
    },
    wordLabel: 'Word or name (A–Z, 0–9, ♥)',
    wordPlaceholder: 'e.g. KANDI or PLUR',
    textColorLabel: 'Text',
    bgColorLabel: 'Base',
    borderColorLabel: 'Border',
    uploadPhotoBtn: 'Upload photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max BeadTin colors',
    ditherLabel: 'Floyd-Steinberg dithering',
    gridSetupLabel: '2. 9×6mm bead layout & size',
    gridModes: {
      flat: 'Flat Grid (Keychain / Tapestry)',
      brick: 'Brick Stagger (Bracelet / Panel)',
    },
    columnsLabel: 'Width (beads)',
    rowsLabel: 'Height (rows)',
    optionsLabel: '3. Chart options',
    showNumbersLabel: 'Show row/col numbers & 5-bead lines',
    mirrorXLabel: 'Mirror L/R paint symmetry',
    brushLabel: '4. Click grid to paint BeadTin color',
    emptyBrush: 'Empty',
    downloadPng: 'Download printable chart PNG',
    downloadCsv: 'Download BeadTin shopping CSV',
    copyWordChart: 'Copy row-by-row stringing chart',
    copiedChart: '✓ Copied stringing chart',
    rowTrackerLabel: 'Live stringing row tracker',
    prevRow: '← Prev row',
    nextRow: 'Next row →',
    activeRowHint: 'String beads left-to-right for this row:',
    summarySize: 'Finished size (9×6mm)',
    summaryCord: 'Est. stretch cord',
    summaryTotalBeads: 'Total pony beads',
    summaryColors: 'BeadTin colors',
    canvasAria: 'Interactive 9×6mm pony bead pattern grid',
    paintTip:
      'Pick a BeadTin color on the left and click any bead on the grid to edit. The coral box marks your active stringing row.',
    shoppingHeading: 'BeadTin 9×6mm pony bead shopping list',
    colCode: 'Code',
    colColor: 'Color',
    colFinish: 'Finish',
    colBeads: 'Beads',
    colShare: 'Share',
    colBags: '500-pc bags',
    wordChartHeading: 'Row-by-row stringing guide',
    wordChartSub: 'Follow each row from left to right using 0.8–1.0 mm stretch cord or satin rattail.',
    showAllRows: 'Show all rows',
    showFewerRows: 'Show fewer',
  },
  ja: {
    studioAria: 'ポニービーズ図案ジェネレーター',
    modeLabel: '1. 図案の作成方法',
    modes: {
      starter: '見本デザイン',
      word: '文字・名前',
      photo: '写真から変換',
    },
    starterLabel: 'スターター図案',
    starters: {
      'rainbow-heart': 'レインボーハート',
      'kandi-smiley': 'スマイリー',
      'pixel-mushroom': 'ドットキノコ',
      'checker-plaid': 'ネオンチェック',
    },
    wordLabel: '文字入力 (A–Z, 0–9, ♥)',
    wordPlaceholder: '例: KANDI / LOVE',
    textColorLabel: '文字色',
    bgColorLabel: '背景色',
    borderColorLabel: '縁取り色',
    uploadPhotoBtn: '画像をアップロード (JPG / PNG / WebP)',
    maxColorsLabel: '最大ビーズ色数',
    ditherLabel: '誤差拡散ディザリング',
    gridSetupLabel: '2. 9×6mm 配列とサイズ',
    gridModes: {
      flat: 'スクエア配列 (キーホルダー・タペストリー)',
      brick: 'レンガ配列 (ブレスレット・パネル)',
    },
    columnsLabel: '横幅（粒数）',
    rowsLabel: '高さ（段数）',
    optionsLabel: '3. 表示・作図オプション',
    showNumbersLabel: '行・列番号と5マス区切りを表示',
    mirrorXLabel: '左右対称ペイント',
    brushLabel: '4. マスをクリックして配色編集',
    emptyBrush: '空白',
    downloadPng: '印刷用図案 PNG を保存',
    downloadCsv: 'ビーズ必要数 CSV を保存',
    copyWordChart: '段別レシピをコピー',
    copiedChart: '✓ コピーしました',
    rowTrackerLabel: '段別テグス通しガイド',
    prevRow: '← 前の段',
    nextRow: '次の段 →',
    activeRowHint: 'この段の左からの通し順:',
    summarySize: '仕上がり寸法 (9×6mm)',
    summaryCord: '必要コード目安',
    summaryTotalBeads: '合計ビーズ数',
    summaryColors: '使用色数',
    canvasAria: 'インタラクティブ 9×6mm ポニービーズ図案グリッド',
    paintTip: '左のパレットで色を選び、キャンバス上のビーズをクリックして編集できます。',
    shoppingHeading: '9×6mm ポニービーズ色別集計リスト',
    colCode: '色番',
    colColor: 'カラー名',
    colFinish: '質感',
    colBeads: '粒数',
    colShare: '割合',
    colBags: '500粒袋目安',
    wordChartHeading: '段別ビーズ通しテキストガイド',
    wordChartSub: '1段目から左→右の順でテグスやゴム紐に通してください。',
    showAllRows: '全段を表示',
    showFewerRows: '折りたたむ',
  },
  ko: {
    studioAria: '포니비즈 도안 생성기 스튜디오',
    modeLabel: '1. 도안 시작 방식',
    modes: {
      starter: '기본 패턴',
      word: '글자 / 이니셜',
      photo: '사진 변환',
    },
    starterLabel: '기본 포니비즈 도안',
    starters: {
      'rainbow-heart': '레인보우 하트',
      'kandi-smiley': '스마일리',
      'pixel-mushroom': '픽셀 버섯',
      'checker-plaid': '네온 체커',
    },
    wordLabel: '텍스트 입력 (A–Z, 0–9, ♥)',
    wordPlaceholder: '예: KANDI 또는 LOVE',
    textColorLabel: '글자색',
    bgColorLabel: '바탕색',
    borderColorLabel: '테두리색',
    uploadPhotoBtn: '사진 업로드 (JPG / PNG / WebP)',
    maxColorsLabel: '최대 비즈 색상 수',
    ditherLabel: '플로이드-스타인버그 디더링',
    gridSetupLabel: '2. 9×6mm 배열 및 크기',
    gridModes: {
      flat: '직사각 격자 (키링 / 태피스트리)',
      brick: '벽돌 엇갈림 (팔찌 / 패널)',
    },
    columnsLabel: '가로 (비즈 수)',
    rowsLabel: '세로 (줄 수)',
    optionsLabel: '3. 도안 옵션',
    showNumbersLabel: '행/열 번호 및 5칸 선 표시',
    mirrorXLabel: '좌우 대칭 칠하기',
    brushLabel: '4. 격자를 클릭해 색상 편집',
    emptyBrush: '비움',
    downloadPng: '인쇄용 도안 PNG 저장',
    downloadCsv: '비즈 수량 CSV 저장',
    copyWordChart: '줄별 순서표 복사',
    copiedChart: '✓ 순서표 복사됨',
    rowTrackerLabel: '실시간 줄별 꿰기 추적기',
    prevRow: '← 이전 줄',
    nextRow: '다음 줄 →',
    activeRowHint: '현재 줄의 왼쪽→오른쪽 순서:',
    summarySize: '완성 크기 (9×6mm)',
    summaryCord: '예상 우레탄줄',
    summaryTotalBeads: '총 비즈 수',
    summaryColors: '사용 색상',
    canvasAria: '대화형 9×6mm 포니비즈 도안 격자',
    paintTip: '왼쪽 팔레트에서 색상을 고른 뒤 격자의 비즈를 클릭하면 바로 수정됩니다.',
    shoppingHeading: '9×6mm 포니비즈 색상별 수량표',
    colCode: '코드',
    colColor: '색상명',
    colFinish: '마감',
    colBeads: '개수',
    colShare: '비율',
    colBags: '500개입 봉투',
    wordChartHeading: '줄별 비즈 꿰기 가이드',
    wordChartSub: '0.8~1.0mm 우레탄줄로 각 줄을 왼쪽에서 오른쪽으로 꿰어주세요.',
    showAllRows: '전체 줄 보기',
    showFewerRows: '접기',
  },
  es: {
    studioAria: 'Estudio generador de patrones de pony beads',
    modeLabel: '1. Origen del patrón',
    modes: {
      starter: 'Diseños base',
      word: 'Nombre / Texto',
      photo: 'Foto',
    },
    starterLabel: 'Patrón inicial',
    starters: {
      'rainbow-heart': 'Corazón arcoíris',
      'kandi-smiley': 'Carita feliz',
      'pixel-mushroom': 'Hongo pixel',
      'checker-plaid': 'Cuadros neón',
    },
    wordLabel: 'Texto (A–Z, 0–9, ♥)',
    wordPlaceholder: 'Ej. KANDI o PLUR',
    textColorLabel: 'Texto',
    bgColorLabel: 'Fondo',
    borderColorLabel: 'Borde',
    uploadPhotoBtn: 'Subir foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Máximo de colores BeadTin',
    ditherLabel: 'Tramado Floyd-Steinberg',
    gridSetupLabel: '2. Disposición 9×6mm y tamaño',
    gridModes: {
      flat: 'Cuadrícula recta (Llavero / Tapiz)',
      brick: 'Escalonado Brick (Pulsera / Panel)',
    },
    columnsLabel: 'Ancho (cuentas)',
    rowsLabel: 'Alto (filas)',
    optionsLabel: '3. Opciones del gráfico',
    showNumbersLabel: 'Mostrar números y guías cada 5',
    mirrorXLabel: 'Simetría espejo I/D',
    brushLabel: '4. Haz clic para pintar un color',
    emptyBrush: 'Vacío',
    downloadPng: 'Descargar gráfico PNG imprimible',
    downloadCsv: 'Descargar lista BeadTin CSV',
    copyWordChart: 'Copiar guía fila por fila',
    copiedChart: '✓ Guía copiada',
    rowTrackerLabel: 'Seguimiento de fila activa',
    prevRow: '← Fila ant.',
    nextRow: 'Fila sig. →',
    activeRowHint: 'Ensarta de izquierda a derecha en esta fila:',
    summarySize: 'Tamaño final (9×6mm)',
    summaryCord: 'Cordón elástico est.',
    summaryTotalBeads: 'Total de cuentas',
    summaryColors: 'Colores BeadTin',
    canvasAria: 'Cuadrícula interactiva de pony beads 9×6mm',
    paintTip: 'Elige un color BeadTin a la izquierda y haz clic en cualquier cuenta para editarla.',
    shoppingHeading: 'Lista de compra BeadTin 9×6mm',
    colCode: 'Código',
    colColor: 'Color',
    colFinish: 'Acabado',
    colBeads: 'Cuentas',
    colShare: '%',
    colBags: 'Bolsas 500u',
    wordChartHeading: 'Guía de ensartado fila por fila',
    wordChartSub: 'Sigue cada fila de izquierda a derecha con cordón elástico de 0.8–1.0 mm.',
    showAllRows: 'Ver todas las filas',
    showFewerRows: 'Ver menos',
  },
  'pt-BR': {
    studioAria: 'Estúdio gerador de moldes de pony beads',
    modeLabel: '1. Origem do molde',
    modes: {
      starter: 'Modelos base',
      word: 'Nome / Texto',
      photo: 'Foto',
    },
    starterLabel: 'Molde inicial',
    starters: {
      'rainbow-heart': 'Coração arco-íris',
      'kandi-smiley': 'Rostinho feliz',
      'pixel-mushroom': 'Cogumelo pixel',
      'checker-plaid': 'Xadrez neon',
    },
    wordLabel: 'Texto (A–Z, 0–9, ♥)',
    wordPlaceholder: 'Ex: KANDI ou LOVE',
    textColorLabel: 'Texto',
    bgColorLabel: 'Fundo',
    borderColorLabel: 'Borda',
    uploadPhotoBtn: 'Enviar foto (JPG / PNG / WebP)',
    maxColorsLabel: 'Máx. cores BeadTin',
    ditherLabel: 'Pontilhamento Floyd-Steinberg',
    gridSetupLabel: '2. Grade 9×6mm e dimensões',
    gridModes: {
      flat: 'Grade reta (Chaveiro / Painel)',
      brick: 'Escalonado Brick (Pulseira / Faixa)',
    },
    columnsLabel: 'Largura (miçangas)',
    rowsLabel: 'Altura (fileiras)',
    optionsLabel: '3. Opções do gráfico',
    showNumbersLabel: 'Mostrar números e linhas a cada 5',
    mirrorXLabel: 'Espelho horizontal E/D',
    brushLabel: '4. Clique na grade para pintar',
    emptyBrush: 'Vazio',
    downloadPng: 'Baixar gráfico PNG para imprimir',
    downloadCsv: 'Baixar lista BeadTin CSV',
    copyWordChart: 'Copiar guia fileira por fileira',
    copiedChart: '✓ Guia copiado',
    rowTrackerLabel: 'Rastreador de fileira ativa',
    prevRow: '← Fileira ant.',
    nextRow: 'Próx. fileira →',
    activeRowHint: 'Passe as miçangas da esquerda para a direita:',
    summarySize: 'Tamanho final (9×6mm)',
    summaryCord: 'Fio elástico est.',
    summaryTotalBeads: 'Total de miçangas',
    summaryColors: 'Cores BeadTin',
    canvasAria: 'Grade interativa de pony beads 9×6mm',
    paintTip: 'Escolha uma cor BeadTin à esquerda e clique em qualquer miçanga da grade para editar.',
    shoppingHeading: 'Lista de compras BeadTin 9×6mm',
    colCode: 'Código',
    colColor: 'Cor',
    colFinish: 'Acabamento',
    colBeads: 'Qtd.',
    colShare: '%',
    colBags: 'Pacotes 500un',
    wordChartHeading: 'Guia de montagem fileira por fileira',
    wordChartSub: 'Siga cada fileira da esquerda para a direita usando fio de silicone 0,8–1,0 mm.',
    showAllRows: 'Mostrar todas as fileiras',
    showFewerRows: 'Mostrar menos',
  },
  de: {
    studioAria: 'Pony-Beads-Mustergenerator-Studio',
    modeLabel: '1. Musterquelle',
    modes: {
      starter: 'Vorlagen',
      word: 'Name / Wort',
      photo: 'Foto',
    },
    starterLabel: 'Startvorlage',
    starters: {
      'rainbow-heart': 'Regenbogenherz',
      'kandi-smiley': 'Kandi-Smiley',
      'pixel-mushroom': 'Pixel-Pilz',
      'checker-plaid': 'Neon-Schachbrett',
    },
    wordLabel: 'Wort oder Name (A–Z, 0–9, ♥)',
    wordPlaceholder: 'z. B. KANDI oder LOVE',
    textColorLabel: 'Text',
    bgColorLabel: 'Grundfarbe',
    borderColorLabel: 'Rand',
    uploadPhotoBtn: 'Foto hochladen (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. BeadTin-Farben',
    ditherLabel: 'Floyd-Steinberg-Dithering',
    gridSetupLabel: '2. 9×6mm-Raster & Größe',
    gridModes: {
      flat: 'Gerades Raster (Anhänger / Wandbild)',
      brick: 'Versetzt / Brick (Armband / Banner)',
    },
    columnsLabel: 'Breite (Perlen)',
    rowsLabel: 'Höhe (Reihen)',
    optionsLabel: '3. Raster-Optionen',
    showNumbersLabel: 'Zeilen-/Spaltennummern & 5er-Linien',
    mirrorXLabel: 'L/R-Spiegelsymmetrie',
    brushLabel: '4. Zum Bemalen auf Perlen klicken',
    emptyBrush: 'Leer',
    downloadPng: 'Druckbares PNG-Muster laden',
    downloadCsv: 'BeadTin-Einkaufsliste CSV laden',
    copyWordChart: 'Reihenanleitung kopieren',
    copiedChart: '✓ Anleitung kopiert',
    rowTrackerLabel: 'Aktive Reihen-Führung',
    prevRow: '← Vorh. Reihe',
    nextRow: 'Nächste Reihe →',
    activeRowHint: 'Perlen von links nach rechts auffädeln:',
    summarySize: 'Fertigmaß (9×6mm)',
    summaryCord: 'Elastikband ca.',
    summaryTotalBeads: 'Perlen gesamt',
    summaryColors: 'BeadTin-Farben',
    canvasAria: 'Interaktives 9×6mm Pony-Beads-Raster',
    paintTip: 'Links eine BeadTin-Farbe wählen und auf das Raster klicken, um einzelne Perlen zu ändern.',
    shoppingHeading: 'BeadTin 9×6mm Einkaufsliste',
    colCode: 'Code',
    colColor: 'Farbe',
    colFinish: 'Finish',
    colBeads: 'Perlen',
    colShare: 'Anteil',
    colBags: '500er-Beutel',
    wordChartHeading: 'Reihenweise Fädelanleitung',
    wordChartSub: 'Jede Reihe von links nach rechts mit 0,8–1,0 mm Elastikband auffädeln.',
    showAllRows: 'Alle Reihen zeigen',
    showFewerRows: 'Weniger zeigen',
  },
  fr: {
    studioAria: 'Studio générateur de modèles pony beads',
    modeLabel: '1. Source du modèle',
    modes: {
      starter: 'Motifs',
      word: 'Prénom / Mot',
      photo: 'Photo',
    },
    starterLabel: 'Motif de départ',
    starters: {
      'rainbow-heart': 'Cœur arc-en-ciel',
      'kandi-smiley': 'Smiley Kandi',
      'pixel-mushroom': 'Champignon pixel',
      'checker-plaid': 'Damier néon',
    },
    wordLabel: 'Mot ou prénom (A–Z, 0–9, ♥)',
    wordPlaceholder: 'ex. KANDI ou LOVE',
    textColorLabel: 'Texte',
    bgColorLabel: 'Fond',
    borderColorLabel: 'Bordure',
    uploadPhotoBtn: 'Importer une photo (JPG / PNG / WebP)',
    maxColorsLabel: 'Max. couleurs BeadTin',
    ditherLabel: 'Tramage Floyd-Steinberg',
    gridSetupLabel: '2. Format 9×6mm & grille',
    gridModes: {
      flat: 'Grille droite (Porte-clés / Tapisserie)',
      brick: 'Décalé Brick (Bracelet / Bannière)',
    },
    columnsLabel: 'Largeur (perles)',
    rowsLabel: 'Hauteur (rangs)',
    optionsLabel: '3. Options de la grille',
    showNumbersLabel: 'Afficher numéros & repères tous les 5',
    mirrorXLabel: 'Symétrie miroir G/D',
    brushLabel: '4. Cliquer sur la grille pour peindre',
    emptyBrush: 'Vide',
    downloadPng: 'Télécharger la grille PNG imprimable',
    downloadCsv: 'Télécharger la liste BeadTin CSV',
    copyWordChart: 'Copier le guide rang par rang',
    copiedChart: '✓ Guide copié',
    rowTrackerLabel: 'Suivi du rang actif',
    prevRow: '← Rang préc.',
    nextRow: 'Rang suiv. →',
    activeRowHint: 'Enfilez de gauche à droite pour ce rang :',
    summarySize: 'Dimensions (9×6mm)',
    summaryCord: 'Fil élastique est.',
    summaryTotalBeads: 'Total perles',
    summaryColors: 'Couleurs BeadTin',
    canvasAria: 'Grille interactive de pony beads 9×6mm',
    paintTip: 'Choisissez une couleur BeadTin à gauche et cliquez sur une perle pour la modifier.',
    shoppingHeading: 'Liste d’achat BeadTin 9×6mm',
    colCode: 'Code',
    colColor: 'Couleur',
    colFinish: 'Finition',
    colBeads: 'Perles',
    colShare: '%',
    colBags: 'Sachets 500',
    wordChartHeading: 'Guide d’enfilage rang par rang',
    wordChartSub: 'Suivez chaque rang de gauche à droite avec du fil élastique 0,8–1,0 mm.',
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

export function PonyBeadStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = PONY_BEAD_COPY[locale] ?? PONY_BEAD_COPY.en;

  const [mode, setMode] = useState<PonyMode>('starter');
  const [starterId, setStarterId] = useState<PonyStarterId>('rainbow-heart');
  const [word, setWord] = useState('KANDI');
  const [textColor, setTextColor] = useState(0);
  const [bgColor, setBgColor] = useState(1);
  const [borderColor, setBorderColor] = useState(11);
  const [gridMode, setGridMode] = useState<PonyBeadGridMode>('flat');
  const [columns, setColumns] = useState(16);
  const [rows, setRows] = useState(14);
  const [maxColors, setMaxColors] = useState(8);
  const [dither, setDither] = useState(false);
  const [showNumbers, setShowNumbers] = useState(true);
  const [mirrorX, setMirrorX] = useState(false);
  const [activeBrush, setActiveBrush] = useState(11); // BT-075 Hot Pink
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

  const configKey = `${mode}|${starterId}|${word}|${textColor}|${bgColor}|${borderColor}|${gridMode}|${columns}|${rows}|${maxColors}|${dither}|${photoBuffer?.name ?? ''}`;

  const baseGrid = useMemo<PonyBeadGrid>(() => {
    if (mode === 'word') {
      return buildWordPonyPattern({
        word,
        textColorIndex: textColor,
        bgColorIndex: bgColor,
        borderColorIndex: borderColor,
        rows,
      });
    }
    if (mode === 'photo' && photoBuffer) {
      return convertRgbaToPonyGrid({
        rgba: photoBuffer.rgba,
        srcWidth: photoBuffer.width,
        srcHeight: photoBuffer.height,
        columns,
        rows,
        maxColors,
        dither,
        gridMode,
      });
    }
    return buildStarterPonyPattern(starterId, columns, rows, gridMode);
  }, [
    mode,
    starterId,
    word,
    textColor,
    bgColor,
    borderColor,
    gridMode,
    columns,
    rows,
    maxColors,
    dither,
    photoBuffer,
  ]);

  const grid = useMemo<PonyBeadGrid>(() => {
    if (
      editOverlay &&
      editOverlay.key === configKey &&
      editOverlay.cells.length === baseGrid.cells.length
    ) {
      return { ...baseGrid, cells: editOverlay.cells };
    }
    return baseGrid;
  }, [baseGrid, editOverlay, configKey]);

  const safeActiveRow = Math.min(activeRow, Math.max(0, grid.rows - 1));
  const summary = useMemo(() => summarizePonyMaterials(grid), [grid]);
  const wordChartRows = useMemo(() => buildPonyRowWordChart(grid), [grid]);
  const activeFormula = useMemo(
    () => formatPonyRowFormula(grid, safeActiveRow),
    [grid, safeActiveRow],
  );

  // Authentic 6mm wide × 9mm tall (2:3 ratio) pony bead barrel proportions
  const cellW = Math.max(12, Math.min(22, Math.floor(460 / Math.max(grid.columns, 12))));
  const cellH = Math.round(cellW * (PONY_BEAD_SPEC.beadHeightMm / PONY_BEAD_SPEC.beadWidthMm));
  const marginLeft = 36;
  const marginTop = 24;
  const marginRight = 16;
  const marginBottom = 14;
  const staggerPx = grid.gridMode === 'brick' ? Math.round(cellW * 0.5) : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const widthPx = marginLeft + grid.columns * cellW + staggerPx + marginRight;
    const heightPx = marginTop + grid.rows * cellH + marginBottom;
    canvas.width = widthPx;
    canvas.height = heightPx;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, widthPx, heightPx);

    for (let r = 0; r < grid.rows; r += 1) {
      const py = marginTop + r * cellH;
      const rowShift = grid.gridMode === 'brick' && r % 2 === 1 ? staggerPx : 0;
      for (let c = 0; c < grid.columns; c += 1) {
        const px = marginLeft + c * cellW + rowShift;
        const colorIdx = grid.cells[r * grid.columns + c];
        if (colorIdx < 0 || colorIdx >= BEADTIN_PONY_PALETTE.length) {
          ctx.fillStyle = '#f3f3f6';
          ctx.fillRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);
          continue;
        }
        const hex = BEADTIN_PONY_PALETTE[colorIdx].hex;
        ctx.fillStyle = hex;
        ctx.fillRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);

        // Barrel sheen + subtle vertical center string hole
        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.fillRect(px + 2.5, py + 2.5, Math.max(2, Math.floor((cellW - 5) * 0.3)), cellH - 5);
        ctx.fillStyle = 'rgba(23, 23, 26, 0.14)';
        ctx.fillRect(px + Math.floor(cellW / 2) - 1, py + 2, 2, cellH - 4);

        ctx.strokeStyle = 'rgba(23, 23, 26, 0.28)';
        ctx.lineWidth = 0.85;
        ctx.strokeRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);
      }
    }

    if (showNumbers) {
      ctx.strokeStyle = 'rgba(51, 70, 240, 0.38)';
      ctx.lineWidth = 1.2;
      for (let r = 5; r < grid.rows; r += 5) {
        const y = marginTop + r * cellH + 0.5;
        ctx.beginPath();
        ctx.moveTo(marginLeft, y);
        ctx.lineTo(marginLeft + grid.columns * cellW + staggerPx, y);
        ctx.stroke();
      }
      if (grid.gridMode === 'flat') {
        for (let c = 5; c < grid.columns; c += 5) {
          const x = marginLeft + c * cellW + 0.5;
          ctx.beginPath();
          ctx.moveTo(x, marginTop);
          ctx.lineTo(x, marginTop + grid.rows * cellH);
          ctx.stroke();
        }
      }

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
    }

    // Active stringing row highlight
    const activeRowShift = grid.gridMode === 'brick' && safeActiveRow % 2 === 1 ? staggerPx : 0;
    const activeY = marginTop + safeActiveRow * cellH;
    ctx.strokeStyle = '#ff5b3a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(marginLeft + activeRowShift - 1, activeY, grid.columns * cellW + 2, cellH);
  }, [grid, cellW, cellH, staggerPx, showNumbers, safeActiveRow]);

  function handleCanvasClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (event.clientX - rect.left) * scaleX;
    const cy = (event.clientY - rect.top) * scaleY;

    const row = Math.floor((cy - marginTop) / cellH);
    if (row < 0 || row >= grid.rows) return;
    const rowShift = grid.gridMode === 'brick' && row % 2 === 1 ? staggerPx : 0;
    const col = Math.floor((cx - marginLeft - rowShift) / cellW);
    if (col < 0 || col >= grid.columns) return;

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
    out.width = Math.max(src.width + 32, 700);
    out.height = src.height + footerH + 46;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.fillStyle = '#17171a';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText(
      `Pixvael Pony Bead Pattern · ${grid.columns}×${grid.rows} (9×6mm) · ${summary.widthMm}×${summary.heightMm}mm`,
      16,
      26,
    );
    ctx.drawImage(src, 16, 40);

    const calY = src.height + 56;
    const calPx = Math.round((25.4 / PONY_BEAD_SPEC.beadWidthMm) * cellW);
    ctx.strokeStyle = '#17171a';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, calY, Math.min(calPx, 240), 14);
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    ctx.fillStyle = '#4b5059';
    ctx.fillText('1 inch (25.4mm) print scale reference', 24 + Math.min(calPx, 240), calY + 11);

    const ly = calY + 30;
    const colW = Math.floor((out.width - 32) / legendCols);
    summary.rows.forEach((row, i) => {
      const lc = i % legendCols;
      const lr = Math.floor(i / legendCols);
      const x = 16 + lc * colW;
      const y = ly + lr * 24;
      ctx.fillStyle = row.hex;
      ctx.fillRect(x, y, 14, 14);
      ctx.strokeStyle = '#17171a';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, 14, 14);
      ctx.fillStyle = '#17171a';
      ctx.font = '600 11px ui-monospace, Menlo, monospace';
      ctx.fillText(`${row.code} ${row.name} (${row.count})`, x + 20, y + 11);
    });

    out.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, `pixvael-pony-bead-${grid.columns}x${grid.rows}.png`);
      }
    }, 'image/png');
  }

  function handleExportCsv() {
    const csv = buildPonyMaterialsCsv(summary);
    downloadBlob(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
      `pixvael-pony-bead-${grid.columns}x${grid.rows}-beadtin.csv`,
    );
  }

  async function handleCopyWordChart() {
    try {
      await navigator.clipboard.writeText(wordChartRows.join('\n'));
      setCopiedChart(true);
      setTimeout(() => setCopiedChart(false), 1800);
    } catch {
      // Clipboard blocked in sandboxed test environments
    }
  }

  return (
    <section
      id="tool"
      aria-label={copy.studioAria}
      className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start"
    >
      {/* Left controls */}
      <div className="space-y-4 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3">
            {copy.modeLabel}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(['starter', 'word', 'photo'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`min-h-9 rounded-lg border px-2 text-xs font-semibold transition-colors ${
                  mode === m
                    ? 'border-st-ink bg-st-ink text-white'
                    : 'border-st-line bg-st-bg text-st-ink hover:border-st-ink-3'
                }`}
              >
                {copy.modes[m]}
              </button>
            ))}
          </div>
        </div>

        {mode === 'starter' && (
          <div>
            <label className="block font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3">
              {copy.starterLabel}
            </label>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {(['rainbow-heart', 'kandi-smiley', 'pixel-mushroom', 'checker-plaid'] as const).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setStarterId(id);
                      setEditOverlay(null);
                    }}
                    className={`min-h-9 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                      starterId === id
                        ? 'border-st-accent bg-st-accent-soft text-st-accent-text'
                        : 'border-st-line bg-st-bg text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.starters[id]}
                  </button>
                ),
              )}
            </div>
          </div>
        )}

        {mode === 'word' && (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="pony-word-input"
                className="block font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3"
              >
                {copy.wordLabel}
              </label>
              <input
                id="pony-word-input"
                type="text"
                maxLength={10}
                value={word}
                placeholder={copy.wordPlaceholder}
                onChange={(e) => {
                  setWord(e.target.value);
                  setEditOverlay(null);
                }}
                className="mt-1.5 w-full rounded-lg border border-st-line bg-st-bg px-3 py-2 font-mono text-sm text-st-ink focus:border-st-accent focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: copy.textColorLabel, val: textColor, set: setTextColor },
                { label: copy.bgColorLabel, val: bgColor, set: setBgColor },
                { label: copy.borderColorLabel, val: borderColor, set: setBorderColor },
              ].map((ctrl) => (
                <label key={ctrl.label} className="block text-[11px] text-st-ink-3">
                  {ctrl.label}
                  <select
                    value={ctrl.val}
                    onChange={(e) => {
                      ctrl.set(Number(e.target.value));
                      setEditOverlay(null);
                    }}
                    className="mt-1 w-full rounded-md border border-st-line bg-st-bg px-1.5 py-1.5 font-mono text-xs text-st-ink"
                  >
                    {BEADTIN_PONY_PALETTE.map((c, idx) => (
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
          <div className="space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handlePhotoUpload(f);
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-10 w-full rounded-xl border border-dashed border-st-accent bg-st-accent-soft px-3 py-2 text-xs font-semibold text-st-accent-text hover:opacity-90"
            >
              {copy.uploadPhotoBtn}
            </button>
            {photoBuffer && (
              <p className="truncate font-mono text-[11px] text-st-ink-3">{photoBuffer.name}</p>
            )}
            <label className="block text-xs text-st-ink-2">
              <span className="flex justify-between">
                <span>{copy.maxColorsLabel}</span>
                <span className="font-mono font-semibold">{maxColors}</span>
              </span>
              <input
                type="range"
                min={2}
                max={16}
                value={maxColors}
                onChange={(e) => {
                  setMaxColors(Number(e.target.value));
                  setEditOverlay(null);
                }}
                className="mt-1 w-full accent-st-accent"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-st-ink-2">
              <input
                type="checkbox"
                checked={dither}
                onChange={(e) => {
                  setDither(e.target.checked);
                  setEditOverlay(null);
                }}
                className="accent-st-accent"
              />
              {copy.ditherLabel}
            </label>
          </div>
        )}

        <div className="border-t border-st-line pt-4">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3">
            {copy.gridSetupLabel}
          </p>
          {mode !== 'word' && (
            <div className="mt-2 grid grid-cols-1 gap-1.5">
              {(['flat', 'brick'] as const).map((gm) => (
                <button
                  key={gm}
                  type="button"
                  onClick={() => {
                    setGridMode(gm);
                    setEditOverlay(null);
                  }}
                  className={`min-h-8 rounded-lg border px-2.5 text-left text-xs font-medium transition-colors ${
                    gridMode === gm
                      ? 'border-st-ink bg-st-ink text-white'
                      : 'border-st-line bg-st-bg text-st-ink-2 hover:text-st-ink'
                  }`}
                >
                  {copy.gridModes[gm]}
                </button>
              ))}
            </div>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3">
            {mode !== 'word' && (
              <label className="block text-xs text-st-ink-2">
                {copy.columnsLabel}: <span className="font-mono font-bold">{columns}</span>
                <input
                  type="range"
                  min={6}
                  max={40}
                  value={columns}
                  onChange={(e) => {
                    setColumns(clampPonyColumns(Number(e.target.value)));
                    setEditOverlay(null);
                  }}
                  className="mt-1 w-full accent-st-accent"
                />
              </label>
            )}
            <label className="block text-xs text-st-ink-2">
              {copy.rowsLabel}: <span className="font-mono font-bold">{rows}</span>
              <input
                type="range"
                min={mode === 'word' ? 9 : 6}
                max={40}
                value={rows}
                onChange={(e) => {
                  setRows(clampPonyRows(Number(e.target.value)));
                  setEditOverlay(null);
                }}
                className="mt-1 w-full accent-st-accent"
              />
            </label>
          </div>
        </div>

        <div className="space-y-2 border-t border-st-line pt-4">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3">
            {copy.optionsLabel}
          </p>
          <label className="flex items-center gap-2 text-xs text-st-ink-2">
            <input
              type="checkbox"
              checked={showNumbers}
              onChange={(e) => setShowNumbers(e.target.checked)}
              className="accent-st-accent"
            />
            {copy.showNumbersLabel}
          </label>
          <label className="flex items-center gap-2 text-xs text-st-ink-2">
            <input
              type="checkbox"
              checked={mirrorX}
              onChange={(e) => setMirrorX(e.target.checked)}
              className="accent-st-accent"
            />
            {copy.mirrorXLabel}
          </label>
        </div>

        <div className="border-t border-st-line pt-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-st-ink-3">
              {copy.brushLabel}
            </p>
            <button
              type="button"
              onClick={() => setActiveBrush(-1)}
              className={`rounded border px-2 py-0.5 text-[11px] font-medium ${
                activeBrush === -1
                  ? 'border-st-ink bg-st-ink text-white'
                  : 'border-st-line bg-st-bg text-st-ink-2'
              }`}
            >
              {copy.emptyBrush}
            </button>
          </div>
          <div className="mt-2 grid grid-cols-6 gap-1.5">
            {BEADTIN_PONY_PALETTE.map((c, idx) => (
              <button
                key={c.code}
                type="button"
                title={`${c.code} ${c.name} (${c.finish})`}
                onClick={() => setActiveBrush(idx)}
                className={`h-7 rounded-md border transition-transform ${
                  activeBrush === idx
                    ? 'scale-105 border-2 border-st-ink ring-2 ring-st-accent/40'
                    : 'border-black/20 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2 border-t border-st-line pt-4">
          <button
            type="button"
            onClick={handleExportPng}
            className="min-h-10 w-full rounded-xl bg-st-ink px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {copy.downloadPng}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-10 w-full rounded-xl border border-st-line bg-st-bg px-4 text-xs font-semibold text-st-ink hover:border-st-ink"
          >
            {copy.downloadCsv}
          </button>
        </div>
      </div>

      {/* Right workspace */}
      <div className="space-y-5">
        {/* Metrics Bar */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: copy.summarySize,
              value: `${summary.widthMm} × ${summary.heightMm} mm`,
              sub: `${summary.widthInches}″ × ${summary.heightInches}″`,
            },
            {
              label: copy.summaryCord,
              value: `${summary.estimatedCordMeters} m`,
              sub: '0.8–1.0 mm elastic',
            },
            {
              label: copy.summaryTotalBeads,
              value: summary.totalBeads.toLocaleString(),
              sub: `${grid.columns} × ${grid.rows}`,
            },
            {
              label: copy.summaryColors,
              value: `${summary.rows.length} / 24`,
              sub: 'BeadTin 9×6mm',
            },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-st-ink-3">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-st-ink">{stat.value}</p>
              <p className="font-mono text-[11px] text-st-ink-3">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Live Stringing Row Tracker */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-st-accent-text">
              {copy.rowTrackerLabel} · {safeActiveRow + 1} / {grid.rows}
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

        {/* Interactive Pony Bead Canvas */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-6">
          <div className="flex max-h-[600px] justify-center overflow-auto rounded-xl border border-st-line bg-white p-3">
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

        {/* BeadTin Shopping List */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-5">
          <h2 className="text-lg font-bold text-st-ink">{copy.shoppingHeading}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-st-line text-xs uppercase tracking-wider text-st-ink-3">
                  <th className="py-2 pr-3">{copy.colCode}</th>
                  <th className="py-2 pr-3">{copy.colColor}</th>
                  <th className="py-2 pr-3">{copy.colFinish}</th>
                  <th className="py-2 pr-3">{copy.colBeads}</th>
                  <th className="py-2 pr-3">{copy.colShare}</th>
                  <th className="py-2">{copy.colBags}</th>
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
                    <td className="py-2 pr-3 font-mono text-xs text-st-ink-3">{row.finish}</td>
                    <td className="py-2 pr-3 font-mono font-semibold text-st-ink">
                      {row.count.toLocaleString()}
                    </td>
                    <td className="py-2 pr-3 font-mono text-st-ink-2">{row.percent}%</td>
                    <td className="py-2 font-mono text-st-ink-2">{row.estimatedBags500}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Row-by-Row Stringing Guide */}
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
              {showAllRows ? copy.showFewerRows : `${copy.showAllRows} (${wordChartRows.length})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
