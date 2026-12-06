import type { Locale } from '@/lib/i18n';
import type { MinecraftDyeId } from '@/lib/minecraft-banners';

export type CraftStudioCopy = {
  studioAriaPerler: string;
  step1Source: string;
  uploadBtn: string;
  activePrefix: string;
  step2Pegboard: string;
  presets: Record<'1x1' | '2x1' | '2x2' | '3x3' | 'custom', string>;
  widthLabel: string;
  heightLabel: string;
  step3MaxBeads: string;
  colorsUnit: string;
  ditherLabel: string;
  showPegboardLines: string;
  showRowColNumbers: string;
  step4TouchUp: string;
  emptyBrush: string;
  downloadPng: string;
  downloadCsv: string;
  preparing: string;
  beadSummary: (w: number, h: number, bx: number, by: number) => string;
  totalBeads: string;
  canvasAriaPerler: string;
  tipPerler: string;
  shoppingListHeading: string;
  colColor: string;
  colCode: string;
  colBeads: string;
  colShare: string;
  loadedTemplateBadge: string;
  browseTemplatesLink: string;
};

export const CRAFT_STUDIO_COPY: Record<Locale, CraftStudioCopy> = {
  en: {
    studioAriaPerler: 'Perler bead pattern studio',
    step1Source: '1. Source image',
    uploadBtn: 'Upload image (JPG / PNG / WebP)',
    activePrefix: 'Active',
    step2Pegboard: '2. Pegboard layout',
    presets: {
      '1x1': '1×1 Board (29×29)',
      '2x1': '2×1 Boards (58×29)',
      '2x2': '2×2 Boards (58×58)',
      '3x3': '3×3 Boards (87×87)',
      custom: 'Custom bead grid',
    },
    widthLabel: 'Width',
    heightLabel: 'Height',
    step3MaxBeads: '3. Max bead colors',
    colorsUnit: 'colors',
    ditherLabel: 'Floyd-Steinberg dithering',
    showPegboardLines: 'Show 29×29 pegboard lines',
    showRowColNumbers: 'Show row & column numbers',
    step4TouchUp: '4. Click chart to touch up cells',
    emptyBrush: 'Empty',
    downloadPng: 'Download printable chart PNG',
    downloadCsv: 'Download bead count CSV',
    preparing: 'Preparing chart...',
    beadSummary: (w, h, bx, by) =>
      `${w} × ${h} beads · ${bx}×${by} standard pegboard${bx * by > 1 ? 's' : ''}`,
    totalBeads: 'Total beads',
    canvasAriaPerler: 'Interactive Perler bead pattern grid',
    tipPerler:
      'Tip: Pick a color swatch on the left and click any cell on the chart to clean up single stray beads.',
    shoppingListHeading: 'Perler bead shopping list',
    colColor: 'Color',
    colCode: 'Code',
    colBeads: 'Beads',
    colShare: 'Share',
    loadedTemplateBadge: 'Template loaded 1:1 on 29×29 pegboard',
    browseTemplatesLink: 'Browse 18 free Perler bead templates →',
  },
  ja: {
    studioAriaPerler: 'アイロンビーズ図案スタジオ',
    step1Source: '1. 元画像を選択',
    uploadBtn: '画像をアップロード (JPG / PNG / WebP)',
    activePrefix: '読込中',
    step2Pegboard: '2. プレート構成',
    presets: {
      '1x1': '1×1 プレート (29×29)',
      '2x1': '横 2×1 プレート (58×29)',
      '2x2': '2×2 プレート (58×58)',
      '3x3': '3×3 プレート (87×87)',
      custom: 'カスタムサイズ',
    },
    widthLabel: '幅',
    heightLabel: '高さ',
    step3MaxBeads: '3. 最大ビーズ色数',
    colorsUnit: '色',
    ditherLabel: '誤差拡散ディザリング',
    showPegboardLines: '29×29 プレート境界線を表示',
    showRowColNumbers: '行・列番号を表示',
    step4TouchUp: '4. マスをクリックして微調整',
    emptyBrush: '空白（なし）',
    downloadPng: '印刷用図案 PNG を保存',
    downloadCsv: 'ビーズ集計 CSV を保存',
    preparing: '図案を生成中...',
    beadSummary: (w, h, bx, by) =>
      `${w} × ${h} ビーズ · 29×29プレート ${bx}×${by}枚`,
    totalBeads: '合計ビーズ数',
    canvasAriaPerler: 'アイロンビーズ図案キャンバス',
    tipPerler:
      'ヒント：左パレットで色を選び、図案上のマスをクリックすると1粒単位で色替え・消去できます。',
    shoppingListHeading: '色別ビーズ必要数リスト',
    colColor: 'カラー',
    colCode: '色番',
    colBeads: '必要数',
    colShare: '割合',
    loadedTemplateBadge: '29×29プレートへ等倍配置済み',
    browseTemplatesLink: '無料のアイロンビーズ図案18種を見る →',
  },
  ko: {
    studioAriaPerler: '펄러비즈 도안 스튜디오',
    step1Source: '1. 원본 이미지',
    uploadBtn: '이미지 업로드 (JPG / PNG / WebP)',
    activePrefix: '현재 파일',
    step2Pegboard: '2. 페그보드 크기',
    presets: {
      '1x1': '1×1 판 (29×29)',
      '2x1': '2×1 판 (58×29)',
      '2x2': '2×2 판 (58×58)',
      '3x3': '3×3 판 (87×87)',
      custom: '사용자 지정 크기',
    },
    widthLabel: '가로',
    heightLabel: '세로',
    step3MaxBeads: '3. 최대 비즈 색상',
    colorsUnit: '색',
    ditherLabel: 'Floyd-Steinberg 디더링',
    showPegboardLines: '29×29 페그보드 경계선 표시',
    showRowColNumbers: '행·열 번호 표시',
    step4TouchUp: '4. 도안을 클릭해 비즈 수정',
    emptyBrush: '비우기',
    downloadPng: '인쇄용 도안 PNG 다운로드',
    downloadCsv: '비즈 수량 CSV 다운로드',
    preparing: '도안을 준비하는 중...',
    beadSummary: (w, h, bx, by) => `${w} × ${h} 비즈 · 29×29 판 ${bx}×${by}개`,
    totalBeads: '총 비즈 수',
    canvasAriaPerler: '대화형 펄러비즈 도안 격자',
    tipPerler:
      '팁: 왼쪽에서 색상을 고른 뒤 도안의 칸을 클릭하면 비즈를 1알씩 수정하거나 지울 수 있습니다.',
    shoppingListHeading: '색상별 비즈 준비 목록',
    colColor: '색상',
    colCode: '코드',
    colBeads: '개수',
    colShare: '비율',
    loadedTemplateBadge: '29×29 판에 1:1 도안 적용됨',
    browseTemplatesLink: '무료 펄러비즈 도안 18종 보기 →',
  },
  es: {
    studioAriaPerler: 'Estudio de patrones Hama y Perler',
    step1Source: '1. Imagen de origen',
    uploadBtn: 'Subir imagen (JPG / PNG / WebP)',
    activePrefix: 'Activo',
    step2Pegboard: '2. Formato de placas',
    presets: {
      '1x1': '1×1 placa (29×29)',
      '2x1': '2×1 placas (58×29)',
      '2x2': '2×2 placas (58×58)',
      '3x3': '3×3 placas (87×87)',
      custom: 'Tamaño personalizado',
    },
    widthLabel: 'Ancho',
    heightLabel: 'Alto',
    step3MaxBeads: '3. Colores máximos',
    colorsUnit: 'colores',
    ditherLabel: 'Tramado Floyd-Steinberg',
    showPegboardLines: 'Mostrar divisiones de 29×29',
    showRowColNumbers: 'Mostrar números de fila y columna',
    step4TouchUp: '4. Haz clic para retocar cuentas',
    emptyBrush: 'Vacío',
    downloadPng: 'Descargar plantilla PNG imprimible',
    downloadCsv: 'Descargar lista de cuentas CSV',
    preparing: 'Preparando plantilla...',
    beadSummary: (w, h, bx, by) =>
      `${w} × ${h} cuentas · ${bx}×${by} placa${bx * by > 1 ? 's' : ''} de 29×29`,
    totalBeads: 'Total de cuentas',
    canvasAriaPerler: 'Cuadrícula interactiva de cuentas Hama y Perler',
    tipPerler:
      'Consejo: elige un color a la izquierda y pulsa cualquier casilla para corregir o borrar cuentas sueltas.',
    shoppingListHeading: 'Lista exacta de cuentas por color',
    colColor: 'Color',
    colCode: 'Código',
    colBeads: 'Cuentas',
    colShare: 'Porcentaje',
    loadedTemplateBadge: 'Plantilla cargada 1:1 en placa 29×29',
    browseTemplatesLink: 'Explorar 18 plantillas Hama/Perler gratis →',
  },
  'pt-BR': {
    studioAriaPerler: 'Estúdio de gráficos Perler e Hama',
    step1Source: '1. Imagem de origem',
    uploadBtn: 'Enviar imagem (JPG / PNG / WebP)',
    activePrefix: 'Ativo',
    step2Pegboard: '2. Tamanho das placas',
    presets: {
      '1x1': '1×1 placa (29×29)',
      '2x1': '2×1 placas (58×29)',
      '2x2': '2×2 placas (58×58)',
      '3x3': '3×3 placas (87×87)',
      custom: 'Grade personalizada',
    },
    widthLabel: 'Largura',
    heightLabel: 'Altura',
    step3MaxBeads: '3. Máximo de cores',
    colorsUnit: 'cores',
    ditherLabel: 'Dithering Floyd-Steinberg',
    showPegboardLines: 'Mostrar divisórias 29×29',
    showRowColNumbers: 'Mostrar números de linha e coluna',
    step4TouchUp: '4. Clique no gráfico para retocar',
    emptyBrush: 'Vazio',
    downloadPng: 'Baixar gráfico PNG imprimível',
    downloadCsv: 'Baixar contagem de miçangas CSV',
    preparing: 'Preparando gráfico...',
    beadSummary: (w, h, bx, by) =>
      `${w} × ${h} miçangas · ${bx}×${by} placa${bx * by > 1 ? 's' : ''} 29×29`,
    totalBeads: 'Total de miçangas',
    canvasAriaPerler: 'Grade interativa de miçangas Perler e Hama',
    tipPerler:
      'Dica: escolha uma cor à esquerda e clique em qualquer ponto para ajustar ou apagar miçangas.',
    shoppingListHeading: 'Lista de compras de miçangas',
    colColor: 'Cor',
    colCode: 'Código',
    colBeads: 'Miçangas',
    colShare: 'Proporção',
    loadedTemplateBadge: 'Modelo carregado 1:1 na placa 29×29',
    browseTemplatesLink: 'Ver 18 moldes Perler grátis →',
  },
};

export const DYE_NAMES: Record<Locale, Record<MinecraftDyeId, string>> = {
  en: {
    white: 'White',
    light_gray: 'Light Gray',
    gray: 'Gray',
    black: 'Black',
    brown: 'Brown',
    red: 'Red',
    orange: 'Orange',
    yellow: 'Yellow',
    lime: 'Lime',
    green: 'Green',
    cyan: 'Cyan',
    light_blue: 'Light Blue',
    blue: 'Blue',
    purple: 'Purple',
    magenta: 'Magenta',
    pink: 'Pink',
  },
  ja: {
    white: '白色',
    light_gray: '薄灰色',
    gray: '灰色',
    black: '黒色',
    brown: '茶色',
    red: '赤色',
    orange: '橙色',
    yellow: '黄色',
    lime: '黄緑色',
    green: '緑色',
    cyan: '青緑色',
    light_blue: '空色',
    blue: '青色',
    purple: '紫色',
    magenta: '赤紫色',
    pink: '桃色',
  },
  ko: {
    white: '하얀색',
    light_gray: '회백색',
    gray: '회색',
    black: '검은색',
    brown: '갈색',
    red: '빨간색',
    orange: '주황색',
    yellow: '노란색',
    lime: '연두색',
    green: '초록색',
    cyan: '청록색',
    light_blue: '하늘색',
    blue: '파란색',
    purple: '보라색',
    magenta: '자홍색',
    pink: '분홍색',
  },
  es: {
    white: 'Blanco',
    light_gray: 'Gris claro',
    gray: 'Gris',
    black: 'Negro',
    brown: 'Marrón',
    red: 'Rojo',
    orange: 'Naranja',
    yellow: 'Amarillo',
    lime: 'Lima',
    green: 'Verde',
    cyan: 'Cian',
    light_blue: 'Azul claro',
    blue: 'Azul',
    purple: 'Púrpura',
    magenta: 'Magenta',
    pink: 'Rosa',
  },
  'pt-BR': {
    white: 'Branco',
    light_gray: 'Cinza-claro',
    gray: 'Cinza',
    black: 'Preto',
    brown: 'Marrom',
    red: 'Vermelho',
    orange: 'Laranja',
    yellow: 'Amarelo',
    lime: 'Verde-limão',
    green: 'Verde',
    cyan: 'Ciano',
    light_blue: 'Azul-claro',
    blue: 'Azul',
    purple: 'Roxo',
    magenta: 'Magenta',
    pink: 'Rosa',
  },
};

export type BannerLettersCopy = {
  eyebrow: string;
  heading: string;
  badgePatterns: string;
  badgeEditions: string;
  wordLabel: string;
  wordPlaceholder: string;
  swapColors: string;
  letterDye: string;
  bgBanner: string;
  previewHint: string;
  downloadWordPng: string;
  copyAllCmds: (n: number) => string;
  copiedAll: string;
  emptyWordHint: string;
  stepUnit: (n: number) => string;
  loomStepsEyebrow: string;
  letterHeading: (ch: string, n: number) => string;
  baseBadge: (dyeName: string) => string;
  step0Base: string;
  baseBannerLabel: (dyeName: string) => string;
  baseRecipe: string;
  stepPrefix: string;
  dyeSuffix: string;
  javaGiveLabel: string;
  copyGive: string;
  copied: string;
  materialsEyebrow: string;
  materialsHeading: (word: string) => string;
  baseBannersRow: (dyeName: string) => string;
  woolRow: (dyeName: string) => string;
  sticksRow: string;
  totalStepsRow: string;
  duplicateTip: (dyeName: string) => string;
  alphabetEyebrow: string;
  alphabetHeading: string;
  alphabetHint: string;
  spaceLabel: string;
};

export const BANNER_LETTERS_COPY: Record<Locale, BannerLettersCopy> = {
  en: {
    eyebrow: '/ minecraft banner letters generator',
    heading: 'Spell any word, pick 2 dyes, and get exact Survival Loom steps.',
    badgePatterns: '≤ 6 Loom patterns',
    badgeEditions: 'Java & Bedrock',
    wordLabel: 'Spell a word (A–Z, 0–9, - + ?)',
    wordPlaceholder: 'Type a word, e.g. MINECRAFT',
    swapColors: '⇄ Swap colors',
    letterDye: 'Letter dye',
    bgBanner: 'Background banner',
    previewHint: 'Live banner preview · click any banner for its Loom recipe',
    downloadWordPng: 'Download word PNG',
    copyAllCmds: (n) => `Copy all ${n} /give`,
    copiedAll: '✓ Copied all /give',
    emptyWordHint: 'Type letters A–Z or digits 0–9 above to preview your banners.',
    stepUnit: (n) => `${n} ${n === 1 ? 'step' : 'steps'}`,
    loomStepsEyebrow: 'Loom crafting steps',
    letterHeading: (ch, n) => `Letter “${ch}” · ${n} Loom ${n === 1 ? 'step' : 'steps'}`,
    baseBadge: (dyeName) => `Base: ${dyeName} Banner`,
    step0Base: 'STEP 0 · BASE',
    baseBannerLabel: (dyeName) => `${dyeName} Banner`,
    baseRecipe: '6 Wool + 1 Stick',
    stepPrefix: 'STEP',
    dyeSuffix: 'Dye',
    javaGiveLabel: 'Java Edition /give command',
    copyGive: 'Copy /give',
    copied: '✓ Copied',
    materialsEyebrow: 'survival shopping list',
    materialsHeading: (word) => `Materials for “${word}”`,
    baseBannersRow: (dyeName) => `Base banners (${dyeName})`,
    woolRow: (dyeName) => `${dyeName} Wool`,
    sticksRow: 'Sticks',
    totalStepsRow: 'Total Loom steps',
    duplicateTip: (dyeName) =>
      `Tip: To duplicate any finished letter banner in Survival, combine it with a blank ${dyeName} banner on a Crafting Table — zero extra dyes needed.`,
    alphabetEyebrow: 'full survival alphabet',
    alphabetHeading: 'All 26 letters (A–Z) & numbers (0–9)',
    alphabetHint: 'Click any character to inspect its Loom steps',
    spaceLabel: 'SPACE',
  },
  ja: {
    eyebrow: '/ マイクラ 旗アルファベットメーカー',
    heading: '文字を入力して2色の染料を選ぶだけで、サバイバル機織り機の手順を即表示。',
    badgePatterns: '機織り機 6手以内',
    badgeEditions: 'Java版 & 統合版対応',
    wordLabel: '文字を入力 (A–Z, 0–9, - + ?)',
    wordPlaceholder: '例: MINECRAFT',
    swapColors: '⇄ 文字色と背景を入替',
    letterDye: '文字の色（染料）',
    bgBanner: '土台の旗の色',
    previewHint: 'プレビュー · 旗をクリックすると織り機レシピを確認できます',
    downloadWordPng: 'まとめ画像 PNG を保存',
    copyAllCmds: (n) => `全 ${n} 件の /give をコピー`,
    copiedAll: '✓ 全 /give をコピー済み',
    emptyWordHint: '上の入力欄に A–Z または 0–9 を入力すると旗が並びます。',
    stepUnit: (n) => `${n} 手順`,
    loomStepsEyebrow: '機織り機のクラフト手順',
    letterHeading: (ch, n) => `文字「${ch}」 · 機織り機 ${n} 手順`,
    baseBadge: (dyeName) => `土台: ${dyeName}の旗`,
    step0Base: '手順 0 · 土台',
    baseBannerLabel: (dyeName) => `${dyeName}の旗`,
    baseRecipe: '羊毛 ×6 + 棒 ×1',
    stepPrefix: '手順',
    dyeSuffix: 'の染料',
    javaGiveLabel: 'Java版 /give コマンド',
    copyGive: '/give をコピー',
    copied: '✓ コピー済み',
    materialsEyebrow: 'サバイバル必要素材リスト',
    materialsHeading: (word) => `「${word}」の必要素材`,
    baseBannersRow: (dyeName) => `土台の旗 (${dyeName})`,
    woolRow: (dyeName) => `${dyeName}の羊毛`,
    sticksRow: '棒',
    totalStepsRow: '機織り機 合計手数',
    duplicateTip: (dyeName) =>
      `豆知識：サバイバルで完成した文字旗を複製するには、作業台で無地の${dyeName}の旗と並べるだけで染料なしコピーできます。`,
    alphabetEyebrow: '全文字レシピ一覧',
    alphabetHeading: 'アルファベット A–Z・数字 0–9 一覧',
    alphabetHint: '文字をクリックすると機織り手順に切り替わります',
    spaceLabel: '空白',
  },
  ko: {
    eyebrow: '/ 마크 현수막 글자 조합기',
    heading: '단어를 입력하고 2가지 염료를 고르면 베틀 제작 순서가 바로 나옵니다.',
    badgePatterns: '베틀 6단계 이내',
    badgeEditions: 'Java & Bedrock',
    wordLabel: '단어 입력 (A–Z, 0–9, - + ?)',
    wordPlaceholder: '예: MINECRAFT',
    swapColors: '⇄ 글자/배경 색 바꾸기',
    letterDye: '글자 염료',
    bgBanner: '바탕 현수막 색',
    previewHint: '실시간 미리보기 · 현수막을 클릭해 베틀 조합법을 확인하세요',
    downloadWordPng: '전체 단어 PNG 저장',
    copyAllCmds: (n) => `${n}개 /give 전체 복사`,
    copiedAll: '✓ 전체 /give 복사됨',
    emptyWordHint: '위 입력창에 영문 A–Z 또는 숫자 0–9를 입력해 주세요.',
    stepUnit: (n) => `${n}단계`,
    loomStepsEyebrow: '베틀 제작 단계',
    letterHeading: (ch, n) => `글자 “${ch}” · 베틀 ${n}단계`,
    baseBadge: (dyeName) => `바탕: ${dyeName} 현수막`,
    step0Base: 'STEP 0 · 바탕',
    baseBannerLabel: (dyeName) => `${dyeName} 현수막`,
    baseRecipe: '양털 6 + 막대기 1',
    stepPrefix: 'STEP',
    dyeSuffix: '염료',
    javaGiveLabel: 'Java Edition /give 명령어',
    copyGive: '/give 복사',
    copied: '✓ 복사됨',
    materialsEyebrow: '서바이벌 준비 재료',
    materialsHeading: (word) => `“${word}” 필요 재료`,
    baseBannersRow: (dyeName) => `바탕 현수막 (${dyeName})`,
    woolRow: (dyeName) => `${dyeName} 양털`,
    sticksRow: '막대기',
    totalStepsRow: '총 베틀 작업 수',
    duplicateTip: (dyeName) =>
      `팁: 서바이벌에서 완성된 글자 현수막을 복제하려면 제작대에서 빈 ${dyeName} 현수막과 합치면 추가 염료 없이 복사됩니다.`,
    alphabetEyebrow: '전체 글자 조합표',
    alphabetHeading: '알파벳 26자 (A–Z) 및 숫자 (0–9)',
    alphabetHint: '원하는 문자를 눌러 베틀 순서를 확인하세요',
    spaceLabel: '공백',
  },
  es: {
    eyebrow: '/ generador de letras en estandartes',
    heading: 'Escribe una palabra, elige 2 tintes y obtén los pasos exactos de telar.',
    badgePatterns: '≤ 6 capas en telar',
    badgeEditions: 'Java y Bedrock',
    wordLabel: 'Escribe una palabra (A–Z, 0–9, - + ?)',
    wordPlaceholder: 'Ej: MINECRAFT',
    swapColors: '⇄ Invertir colores',
    letterDye: 'Tinte de letra',
    bgBanner: 'Estandarte base',
    previewHint: 'Vista previa · pulsa cualquier estandarte para ver su receta',
    downloadWordPng: 'Descargar palabra PNG',
    copyAllCmds: (n) => `Copiar ${n} comandos /give`,
    copiedAll: '✓ Todos copiados',
    emptyWordHint: 'Escribe letras A–Z o números 0–9 arriba para previsualizar.',
    stepUnit: (n) => `${n} ${n === 1 ? 'paso' : 'pasos'}`,
    loomStepsEyebrow: 'Pasos en el telar',
    letterHeading: (ch, n) => `Letra “${ch}” · ${n} ${n === 1 ? 'paso' : 'pasos'}`,
    baseBadge: (dyeName) => `Base: Estandarte ${dyeName}`,
    step0Base: 'PASO 0 · BASE',
    baseBannerLabel: (dyeName) => `Estandarte ${dyeName}`,
    baseRecipe: '6 de lana + 1 palo',
    stepPrefix: 'PASO',
    dyeSuffix: 'tinte',
    javaGiveLabel: 'Comando /give (Java Edition)',
    copyGive: 'Copiar /give',
    copied: '✓ Copiado',
    materialsEyebrow: 'lista de materiales survival',
    materialsHeading: (word) => `Materiales para “${word}”`,
    baseBannersRow: (dyeName) => `Estandartes base (${dyeName})`,
    woolRow: (dyeName) => `Lana ${dyeName}`,
    sticksRow: 'Palos',
    totalStepsRow: 'Pasos totales en telar',
    duplicateTip: (dyeName) =>
      `Consejo: para duplicar un estandarte terminado en Survival, combínalo en la mesa de crafteo con un estandarte ${dyeName} en blanco sin gastar tinte extra.`,
    alphabetEyebrow: 'alfabeto completo survival',
    alphabetHeading: 'Todas las letras (A–Z) y números (0–9)',
    alphabetHint: 'Haz clic en cualquier carácter para ver sus pasos',
    spaceLabel: 'ESPACIO',
  },
  'pt-BR': {
    eyebrow: '/ gerador de letras em estandartes',
    heading: 'Digite uma palavra, escolha 2 corantes e veja os passos exatos no Tear.',
    badgePatterns: '≤ 6 camadas no Tear',
    badgeEditions: 'Java e Bedrock',
    wordLabel: 'Digite uma palavra (A–Z, 0–9, - + ?)',
    wordPlaceholder: 'Ex: MINECRAFT',
    swapColors: '⇄ Inverter cores',
    letterDye: 'Corante da letra',
    bgBanner: 'Estandarte de fundo',
    previewHint: 'Prévia ao vivo · clique em qualquer estandarte para ver a receita',
    downloadWordPng: 'Baixar palavra PNG',
    copyAllCmds: (n) => `Copiar todos os ${n} /give`,
    copiedAll: '✓ Todos /give copiados',
    emptyWordHint: 'Digite letras A–Z ou números 0–9 acima para visualizar.',
    stepUnit: (n) => `${n} ${n === 1 ? 'passo' : 'passos'}`,
    loomStepsEyebrow: 'Passos no Tear',
    letterHeading: (ch, n) => `Letra “${ch}” · ${n} ${n === 1 ? 'passo' : 'passos'}`,
    baseBadge: (dyeName) => `Base: Estandarte ${dyeName}`,
    step0Base: 'PASSO 0 · BASE',
    baseBannerLabel: (dyeName) => `Estandarte ${dyeName}`,
    baseRecipe: '6 Lãs + 1 Graveto',
    stepPrefix: 'PASSO',
    dyeSuffix: 'corante',
    javaGiveLabel: 'Comando /give (Java Edition)',
    copyGive: 'Copiar /give',
    copied: '✓ Copiado',
    materialsEyebrow: 'lista de materiais survival',
    materialsHeading: (word) => `Materiais para “${word}”`,
    baseBannersRow: (dyeName) => `Estandartes base (${dyeName})`,
    woolRow: (dyeName) => `Lã ${dyeName}`,
    sticksRow: 'Gravetos',
    totalStepsRow: 'Total de passos no Tear',
    duplicateTip: (dyeName) =>
      `Dica: para duplicar qualquer letra pronta no Survival, junte o estandarte pronto com um estandarte ${dyeName} liso na Bancada — sem gastar mais corante.`,
    alphabetEyebrow: 'alfabeto survival completo',
    alphabetHeading: 'Todas as 26 letras (A–Z) e números (0–9)',
    alphabetHint: 'Clique em qualquer caractere para ver os passos no Tear',
    spaceLabel: 'ESPAÇO',
  },
};

export type MinecraftConverterCopy = {
  eyebrows: {
    mapArt: string;
    generator: string;
    maker: string;
    converter: string;
    planner: string;
    pixel: string;
  };
  headings: {
    mapArt: string;
    generator: string;
    maker: string;
    converter: string;
    planner: string;
    pixel: string;
  };
  badgeLocal: string;
  badgeNoUpload: string;
  uploadTitleMapArt: string;
  uploadTitleMinecraft: string;
  uploadTitlePixel: string;
  uploadDescMapArt: string;
  uploadDescMinecraft: string;
  uploadDescPixel: string;
  chooseFile: string;
  buildSettingsAria: string;
  buildWidth: string;
  blocksUnit: (n: number) => string;
  blockPalette: string;
  javaEdition: string;
  bedrockEdition: string;
  editionAria: string;
  versionAria: string;
  survivalOnlyTitle: string;
  survivalOnlyPreDesc: (n: number) => string;
  preuploadFooter: string;
  tryTemplate: string;
  noFileNeeded: string;
  samples: Record<'minecraft' | 'hero' | 'cat' | 'portrait', string>;
  previewPrefix: string;
  sessionRestored: string;
  rendering: string;
  blocksDims: (c: number, r: number) => string;
  gridIdleHint: string;
  cellComplete: string;
  cellNotBuilt: string;
  progressSummary: (done: number, total: number) => string;
  controlsLabel: string;
  controlDesc: {
    mapArt: string;
    generator: string;
    maker: string;
    converter: string;
    planner: string;
    pixel: string;
  };
  paletteDescMapArt: string;
  paletteDescSurvival: (n: number) => string;
  paletteDescFull: (n: number) => string;
  survivalOnlySkipHint: string;
  showBuildGrid: string;
  showBuildGridHint: string;
  buildSection: string;
  zoneLabel: (idx: number, total: number, x1: number, x2: number, y1: number, y2: number) => string;
  prevSectionAria: string;
  nextSectionAria: string;
  buildProgress: string;
  buildProgressHint: string;
  clear: string;
  downloadPng: string;
  downloadBlueprintPng: string;
  downloadMaterialsCsv: string;
  exportSchematicTitle: string;
  exportSchematicHint: string;
  verticalMural: string;
  flatMapArt: string;
  downloadSchematic: string;
  downloadLitematic: string;
  downloadMcstructure: string;
  newImage: string;
  projectTitle: string;
  projectHint: string;
  saveProject: string;
  openProject: string;
  openProjectAria: string;
  blockEditorLabel: string;
  sectionBuildModeLabel: string;
  zoneBannerHeading: (idx: number, x1: number, x2: number, y1: number, y2: number) => string;
  zoneBuiltCount: (done: number, total: number) => string;
  editorToolsTitle: string;
  editorToolsHint: string;
  editedSavedCount: (n: number) => string;
  tools: Record<'paint' | 'pick' | 'restore' | 'build', string>;
  undo: string;
  redo: string;
  reset: string;
  zoneMaterials: string;
  completeSection: string;
  undoSection: string;
  nextUnfinishedZone: string;
  downloadThisZone: string;
  materialListEyebrow: string;
  gridHeadline: (c: number, r: number) => string;
  artworkPixels: string;
  buildFootprint: string;
  nonAirBlocks: string;
  uniqueMaterials: string;
  estimatedStacks: string;
  step01: string;
  step02: string;
  step03: string;
  inputLabel: string;
  outputLabel: string;
  crispPng: string;
  privacyLabel: string;
  localProcessing: string;
};

export const MINECRAFT_CONVERTER_COPY: Record<Locale, MinecraftConverterCopy> = {
  en: {
    eyebrows: {
      mapArt: '/ minecraft map art generator',
      generator: '/ minecraft pixel art generator',
      maker: '/ minecraft block editor',
      converter: '/ minecraft conversion lab',
      planner: '/ minecraft build planner',
      pixel: '/ open tool',
    },
    headings: {
      mapArt: 'Create a 128 × 128 Java map art plan with native exports.',
      generator: 'Generate from an image, edit any block, export a .schematic to paste in game.',
      maker: 'Generate a base, repaint blocks, and export the finished blueprint.',
      converter: 'Compare four build sizes, then open the next tool with the winning plan.',
      planner: 'Set the build grid, count blocks, and keep the section plan moving.',
      pixel: 'Drop an image, tune the blocks, export PNG.',
    },
    badgeLocal: 'local canvas',
    badgeNoUpload: 'no upload',
    uploadTitleMapArt: 'Choose an image for map art',
    uploadTitleMinecraft: 'Choose a build image',
    uploadTitlePixel: 'Upload image',
    uploadDescMapArt: 'Drop a clear JPG, PNG, or WebP. Pixvael crops it to a square 128 × 128 Java map canvas locally.',
    uploadDescMinecraft: 'Drop a clear JPG, PNG, or WebP. Pixvael will map it to Minecraft blocks and build a material list locally.',
    uploadDescPixel: 'Drop a JPG, PNG, or WebP here. The conversion runs in your browser, so the source image stays on your machine.',
    chooseFile: 'Choose file',
    buildSettingsAria: 'Build settings',
    buildWidth: 'Build width',
    blocksUnit: (n) => `${n} blocks`,
    blockPalette: 'Block palette',
    javaEdition: 'Java Edition',
    bedrockEdition: 'Bedrock Edition',
    editionAria: 'Minecraft edition',
    versionAria: 'Filter blocks by Minecraft version',
    survivalOnlyTitle: 'Survival blocks only',
    survivalOnlyPreDesc: (n) => `Wool, oak planks, stone & sandstone (${n} easy-to-farm blocks).`,
    preuploadFooter: 'Includes block-by-block editor, survival stacks & native .litematic / .mcstructure / .schematic export.',
    tryTemplate: 'Try a template — click to load instantly',
    noFileNeeded: 'No file needed · runs locally',
    samples: {
      minecraft: 'Minecraft scene',
      hero: 'Game hero',
      cat: 'Cat',
      portrait: 'Portrait',
    },
    previewPrefix: 'preview',
    sessionRestored: 'session restored',
    rendering: 'rendering...',
    blocksDims: (c, r) => `${c} x ${r} blocks`,
    gridIdleHint: 'Hover, tap, or use arrow keys to inspect. Click, Enter, or Space marks a block complete.',
    cellComplete: 'complete',
    cellNotBuilt: 'not built',
    progressSummary: (done, total) => `${done.toLocaleString()} / ${total.toLocaleString()} complete`,
    controlsLabel: 'controls',
    controlDesc: {
      mapArt: 'Crop the square framing, inspect the Java map palette, then export the 128 × 128 flat footprint.',
      generator: 'Set the width and block version, repaint any cell that misses, then export the .schematic, blueprint, and material list.',
      maker: 'Choose the canvas width, then repaint the cells that do not match the build you want.',
      converter: 'Compare four generated sizes below, then open the maker if a result needs cleanup or the planner if it is ready.',
      planner: 'Choose the build width. Height, block colors, and material counts update automatically, and you can jump to the other Minecraft tools when needed.',
      pixel: 'Push the block size for chunkier art, then limit the palette for a stronger retro read.',
    },
    paletteDescMapArt: 'Java map palette: wool and terracotta colors with a fixed flat-map canvas.',
    paletteDescSurvival: (n) => `${n} easy survival blocks (wool, oak planks, stone, sandstone).`,
    paletteDescFull: (n) => `${n} wool, terracotta, concrete, and stone colors. Older versions keep every color buildable by shifting to wool and terracotta.`,
    survivalOnlySkipHint: '(skip concrete, terracotta & deepslate)',
    showBuildGrid: 'Show build grid',
    showBuildGridHint: 'Every eighth line is brighter for easier counting.',
    buildSection: 'Build section',
    zoneLabel: (idx, total, x1, x2, y1, y2) => `Zone ${idx} of ${total} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    prevSectionAria: 'Previous build section',
    nextSectionAria: 'Next build section',
    buildProgress: 'Build progress',
    buildProgressHint: 'Saved locally for this image and grid size.',
    clear: 'Clear',
    downloadPng: 'Download PNG',
    downloadBlueprintPng: 'Download blueprint PNG',
    downloadMaterialsCsv: 'Download materials CSV',
    exportSchematicTitle: 'Export .schematic',
    exportSchematicHint: 'Paste with WorldEdit, or convert in Litematica.',
    verticalMural: 'Vertical mural',
    flatMapArt: 'Flat map art',
    downloadSchematic: 'Download .schematic',
    downloadLitematic: 'Download .litematic',
    downloadMcstructure: 'Download .mcstructure (Bedrock)',
    newImage: 'New image',
    projectTitle: 'Project',
    projectHint: 'Save the source image, edits, and build progress to a file, then reopen it here any time.',
    saveProject: 'Save project',
    openProject: 'Open project',
    openProjectAria: 'Open a Pixvael project file',
    blockEditorLabel: 'block editor',
    sectionBuildModeLabel: 'section build mode',
    zoneBannerHeading: (idx, x1, x2, y1, y2) => `Zone ${idx} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    zoneBuiltCount: (done, total) => `${done} / ${total} built`,
    editorToolsTitle: 'Editor tools',
    editorToolsHint: 'Paint replaces a block. Pick samples a cell. Restore returns it to the generated color.',
    editedSavedCount: (n) => `${n} edited · saved locally`,
    tools: { paint: 'paint', pick: 'pick', restore: 'restore', build: 'build' },
    undo: 'Undo',
    redo: 'Redo',
    reset: 'Reset',
    zoneMaterials: 'Zone materials',
    completeSection: 'Complete section',
    undoSection: 'Undo section',
    nextUnfinishedZone: 'Next unfinished zone',
    downloadThisZone: 'Download this zone',
    materialListEyebrow: 'material list',
    gridHeadline: (c, r) => `${c} x ${r} grid`,
    artworkPixels: 'Artwork Pixels',
    buildFootprint: 'Build Footprint',
    nonAirBlocks: 'Non-Air Blocks',
    uniqueMaterials: 'Unique Materials',
    estimatedStacks: 'Estimated Stacks',
    step01: 'Grid dimensions update with build width.',
    step02: 'PNG and material CSV are ready to export.',
    step03: 'Image processing stays on this device.',
    inputLabel: 'input',
    outputLabel: 'output',
    crispPng: 'crisp PNG',
    privacyLabel: 'privacy',
    localProcessing: 'local image processing',
  },
  ja: {
    eyebrows: {
      mapArt: '/ マイクラ 地図アート生成',
      generator: '/ マイクラ ドット絵メーカー',
      maker: '/ マイクラ ブロックエディター',
      converter: '/ マイクラ 変換ラボ',
      planner: '/ マイクラ 建築プランナー',
      pixel: '/ ドット絵変換',
    },
    headings: {
      mapArt: '128×128 Java版 地図アート設計図と .litematic を生成します。',
      generator: '画像からマイクラ設計図を生成・ブロック微調整して .litematic / .schematic に書き出し。',
      maker: '下絵を生成し、ブロックを塗り替えて完成設計図を書き出します。',
      converter: '4つのサイズを比較して最適なマイクラ設計図を作成します。',
      planner: '建築グリッド・ブロック必要数・セクション進行をまとめて管理します。',
      pixel: '画像をドロップしてドット絵に変換・PNG保存。',
    },
    badgeLocal: 'ローカル処理',
    badgeNoUpload: '画像送信なし',
    uploadTitleMapArt: '地図アート用の画像を選択',
    uploadTitleMinecraft: 'マイクラ建築用の画像を選択',
    uploadTitlePixel: '画像をアップロード',
    uploadDescMapArt: 'JPG・PNG・WebP をドロップすると、ブラウザ内で 128×128 地図キャンバスに変換します。',
    uploadDescMinecraft: 'JPG・PNG・WebP をドロップすると、マイクラの実ブロックへ自動変換して必要素材数を集計します。',
    uploadDescPixel: 'JPG・PNG・WebP をドロップしてください。変換は端末内で完結しサーバーへ送信されません。',
    chooseFile: '画像を選ぶ',
    buildSettingsAria: '設計図の基本設定',
    buildWidth: 'ブロック幅',
    blocksUnit: (n) => `${n} ブロック`,
    blockPalette: 'ブロックパレット',
    javaEdition: 'Java版 (Java Edition)',
    bedrockEdition: '統合版 (Bedrock)',
    editionAria: 'マインクラフトのエディション',
    versionAria: 'マイクラのバージョンでブロック絞り込み',
    survivalOnlyTitle: 'サバイバル向けブロックのみ',
    survivalOnlyPreDesc: (n) => `羊毛・オーク木材・石・砂岩など集めやすい ${n} ブロックに限定。`,
    preuploadFooter: '1マスずつのブロック編集、スタック計算、.litematic / .mcstructure / .schematic 書き出しに対応。',
    tryTemplate: 'サンプル画像ですぐ試す',
    noFileNeeded: 'ファイル不要・即時生成',
    samples: {
      minecraft: 'マイクラ風景',
      hero: 'ドットキャラ',
      cat: 'ネコ',
      portrait: 'ポートレート',
    },
    previewPrefix: 'プレビュー',
    sessionRestored: '前回の画像を復元',
    rendering: '生成中...',
    blocksDims: (c, r) => `${c} × ${r} ブロック`,
    gridIdleHint: 'カーソルや矢印キーでブロック名を確認。クリックまたは Space で建築済みマークを付けられます。',
    cellComplete: '建築済み',
    cellNotBuilt: '未建築',
    progressSummary: (done, total) => `${done.toLocaleString()} / ${total.toLocaleString()} 完了`,
    controlsLabel: '設計図コントロール',
    controlDesc: {
      mapArt: '正方形トリミングと地図パレットを確認し、128×128 平面設計図を書き出します。',
      generator: '幅とマイクラバージョンを選び、気になるマスを塗り替えてから設計図・Litematicaを出力できます。',
      maker: 'キャンバス幅を選び、思い通りの配色にブロックを塗り替えて仕上げます。',
      converter: '4つのサイズを比較してから、編集画面や建築プランナーへ進めます。',
      planner: '建築幅を決めると高さ・ブロック配色・必要スタック数が自動更新されます。',
      pixel: 'ブロックサイズと色数を調整してレトロなドット絵を作ります。',
    },
    paletteDescMapArt: 'Java版 地図アート用パレット（羊毛・テラコッタ中心、128×128固定）。',
    paletteDescSurvival: (n) => `集めやすいサバイバル素材 ${n} 種（羊毛・木材・石・砂岩）。`,
    paletteDescFull: (n) => `羊毛・テラコッタ・コンクリート・石系 ${n} 色。旧バージョン選択時は入手可能なブロックへ自動置換します。`,
    survivalOnlySkipHint: '（コンクリート・テラコッタ・深層岩を除く）',
    showBuildGrid: '建築グリッド線を表示',
    showBuildGridHint: '8マスごとの太線でサバイバル建築の位置を数えやすくします。',
    buildSection: '建築ゾーン管理',
    zoneLabel: (idx, total, x1, x2, y1, y2) => `ゾーン ${idx} / ${total} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    prevSectionAria: '前の建築ゾーン',
    nextSectionAria: '次の建築ゾーン',
    buildProgress: '建築の進捗',
    buildProgressHint: 'この画像・サイズごとにブラウザへ自動保存されます。',
    clear: 'リセット',
    downloadPng: 'ドット絵 PNG を保存',
    downloadBlueprintPng: '座標付き設計図 PNG を保存',
    downloadMaterialsCsv: '必要ブロック CSV を保存',
    exportSchematicTitle: 'ゲーム導入用ファイルを出力',
    exportSchematicHint: 'Litematica・WorldEdit・統合版ストラクチャーでそのまま読み込めます。',
    verticalMural: '縦置き（壁画）',
    flatMapArt: '横置き（床・地図）',
    downloadSchematic: '.schematic を保存',
    downloadLitematic: '.litematic を保存 (Litematica)',
    downloadMcstructure: '.mcstructure を保存 (統合版)',
    newImage: '別の画像を選ぶ',
    projectTitle: 'プロジェクト保存',
    projectHint: '編集したブロックと進捗を JSON ファイルに保存し、後から続きを再開できます。',
    saveProject: '保存 (.json)',
    openProject: '読込',
    openProjectAria: 'Pixvael プロジェクトファイルを開く',
    blockEditorLabel: 'ブロックエディター',
    sectionBuildModeLabel: 'ゾーン建築モード',
    zoneBannerHeading: (idx, x1, x2, y1, y2) => `ゾーン ${idx} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    zoneBuiltCount: (done, total) => `${done} / ${total} 設置済み`,
    editorToolsTitle: 'ブロック編集ツール',
    editorToolsHint: '塗る（Paint）でブロック置換え、スポイト（Pick）で色取得、戻す（Restore）で生成色へ復元。',
    editedSavedCount: (n) => `${n} マス変更済み · 自動保存`,
    tools: { paint: '塗る', pick: 'スポイト', restore: '元に戻す', build: '完了記録' },
    undo: '戻す',
    redo: 'やり直す',
    reset: '初期化',
    zoneMaterials: 'このゾーンの素材',
    completeSection: 'このゾーンを完了にする',
    undoSection: 'このゾーンを未完了に戻す',
    nextUnfinishedZone: '次の未完了ゾーンへ',
    downloadThisZone: 'このゾーンの設計図を保存',
    materialListEyebrow: '必要ブロック一覧',
    gridHeadline: (c, r) => `${c} × ${r} グリッド`,
    artworkPixels: 'ドット解像度',
    buildFootprint: '建築サイズ',
    nonAirBlocks: '使用ブロック合計',
    uniqueMaterials: 'ブロック種類',
    estimatedStacks: '目安スタック数 (×64)',
    step01: 'ブロック幅に応じて縦横サイズがリアルタイム更新されます。',
    step02: '.litematic / .schematic / 座標付き設計図 PNG をすぐ保存できます。',
    step03: '画像と編集データはすべて端末内のみで処理されます。',
    inputLabel: '対応形式',
    outputLabel: '出力形式',
    crispPng: '無劣化 PNG / .litematic',
    privacyLabel: '安全性',
    localProcessing: 'ブラウザローカル完結',
  },
  ko: {
    eyebrows: {
      mapArt: '/ 마크 지도 아트 생성기',
      generator: '/ 마크 도트 변환기',
      maker: '/ 마크 블록 에디터',
      converter: '/ 마크 변환 비교실',
      planner: '/ 마크 건축 플래너',
      pixel: '/ 픽셀 변환기',
    },
    headings: {
      mapArt: '128×128 Java 지도 아트 설계도와 .litematic 파일을 생성하세요.',
      generator: '이미지를 마인크래프트 블록으로 변환하고 수정 후 .litematic / .schematic로 내보냅니다.',
      maker: '도안을 생성한 뒤 블록을 직접 다시 칠하고 설계도를 다운로드하세요.',
      converter: '4가지 크기를 한눈에 비교하고 가장 좋은 도안을 선택하세요.',
      planner: '건축 격자 크기, 블록 수량, 구역별 진행 상황을 한 번에 관리합니다.',
      pixel: '이미지를 올려 도트 아트로 변환하고 PNG로 저장하세요.',
    },
    badgeLocal: '로컬 처리',
    badgeNoUpload: '서버 업로드 없음',
    uploadTitleMapArt: '지도 아트용 이미지 선택',
    uploadTitleMinecraft: '마크 도트용 이미지 선택',
    uploadTitlePixel: '이미지 업로드',
    uploadDescMapArt: 'JPG, PNG, WebP를 올리면 브라우저 안에서 128×128 Java 지도 도안으로 변환합니다.',
    uploadDescMinecraft: 'JPG, PNG, WebP 파일을 놓으면 실제 마크 블록으로 매핑하고 재료 목록을 계산합니다.',
    uploadDescPixel: 'JPG, PNG, WebP 이미지를 올려주세요. 모든 변환은 내 기기에서만 실행됩니다.',
    chooseFile: '파일 선택',
    buildSettingsAria: '건축 설정',
    buildWidth: '가로 블록 수',
    blocksUnit: (n) => `${n}블록`,
    blockPalette: '블록 팔레트',
    javaEdition: 'Java Edition',
    bedrockEdition: 'Bedrock Edition',
    editionAria: '마인크래프트 에디션',
    versionAria: '마인크래프트 버전별 블록 필터',
    survivalOnlyTitle: '서바이벌 쉬운 블록만',
    survivalOnlyPreDesc: (n) => `양털, 참나무 판자, 돌, 사암 등 구하기 쉬운 ${n}종 블록만 사용합니다.`,
    preuploadFooter: '칸별 블록 수정, 64개 세트(Stack) 계산, .litematic / .mcstructure / .schematic 내보내기 포함.',
    tryTemplate: '예시 이미지로 바로 테스트',
    noFileNeeded: '업로드 없이 즉시 실행',
    samples: {
      minecraft: '마크 풍경',
      hero: '게임 캐릭터',
      cat: '고양이',
      portrait: '인물 사진',
    },
    previewPrefix: '미리보기',
    sessionRestored: '이전 작업 복원됨',
    rendering: '생성 중...',
    blocksDims: (c, r) => `${c} × ${r} 블록`,
    gridIdleHint: '마우스나 방향키로 블록 이름을 확인하고, 클릭 또는 Space로 설치 완료 표시를 하세요.',
    cellComplete: '설치 완료',
    cellNotBuilt: '미설치',
    progressSummary: (done, total) => `${done.toLocaleString()} / ${total.toLocaleString()} 완료`,
    controlsLabel: '도안 설정',
    controlDesc: {
      mapArt: '정사각형 자르기와 지도 팔레트를 조절한 뒤 128×128 평면 도안을 저장하세요.',
      generator: '가로 길이와 마크 버전을 정하고 어색한 블록을 수정한 뒤 .litematic·설계도를 내보내세요.',
      maker: '도트 크기를 고르고 원하는 색의 블록으로 칸을 다시 칠하세요.',
      converter: '4가지 해상도 결과를 비교하고 수정 또는 건축 화면으로 이동하세요.',
      planner: '가로 블록 수를 바꾸면 세로 길이와 블록 재료 목록이 자동으로 갱신됩니다.',
      pixel: '도트 크기와 팔레트 색 수를 조절해 선명한 픽셀 아트를 만듭니다.',
    },
    paletteDescMapArt: 'Java 지도 팔레트: 양털·테라코타 중심 128×128 평면 지도 전용.',
    paletteDescSurvival: (n) => `구하기 쉬운 서바이벌 블록 ${n}종(양털, 판자, 돌, 사암).`,
    paletteDescFull: (n) => `양털, 테라코타, 콘크리트, 돌 계열 ${n}종 색상. 구버전 선택 시 사용 가능한 블록으로 자동 대체됩니다.`,
    survivalOnlySkipHint: '(콘크리트·테라코타·심층암 제외)',
    showBuildGrid: '건축 격자선 표시',
    showBuildGridHint: '8칸마다 굵은 선이 표시되어 블록을 세기 쉽습니다.',
    buildSection: '구역별 건축 가이드',
    zoneLabel: (idx, total, x1, x2, y1, y2) => `구역 ${idx} / ${total} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    prevSectionAria: '이전 건축 구역',
    nextSectionAria: '다음 건축 구역',
    buildProgress: '건축 진행률',
    buildProgressHint: '현재 이미지와 격자 크기 기준으로 브라우저에 자동 저장됩니다.',
    clear: '초기화',
    downloadPng: '도트 이미지 PNG 저장',
    downloadBlueprintPng: '좌표 설계도 PNG 저장',
    downloadMaterialsCsv: '재료 목록 CSV 저장',
    exportSchematicTitle: '게임 적용 파일 내보내기',
    exportSchematicHint: 'Litematica, WorldEdit 또는 베드락 구조 블록에서 바로 불러올 수 있습니다.',
    verticalMural: '세로 벽화',
    flatMapArt: '가로 바닥 (지도)',
    downloadSchematic: '.schematic 저장',
    downloadLitematic: '.litematic 저장 (라이트매티카)',
    downloadMcstructure: '.mcstructure 저장 (베드락)',
    newImage: '새 이미지 불러오기',
    projectTitle: '프로젝트',
    projectHint: '원본 이미지와 수정한 블록·진행 내역을 저장했다가 언제든 다시 이어서 작업하세요.',
    saveProject: '프로젝트 저장',
    openProject: '프로젝트 열기',
    openProjectAria: 'Pixvael 프로젝트 파일 열기',
    blockEditorLabel: '블록 에디터',
    sectionBuildModeLabel: '구역 건축 모드',
    zoneBannerHeading: (idx, x1, x2, y1, y2) => `구역 ${idx} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    zoneBuiltCount: (done, total) => `${done} / ${total} 완료`,
    editorToolsTitle: '편집 도구',
    editorToolsHint: '칠하기(Paint)로 블록 교체, 스포이드(Pick)로 색상 추출, 복원(Restore)으로 원색 복구.',
    editedSavedCount: (n) => `${n}칸 수정됨 · 로컬 저장`,
    tools: { paint: '칠하기', pick: '스포이드', restore: '복원', build: '완료 체크' },
    undo: '실행 취소',
    redo: '다시 실행',
    reset: '원본 복구',
    zoneMaterials: '현재 구역 재료',
    completeSection: '현재 구역 완료 처리',
    undoSection: '구역 완료 취소',
    nextUnfinishedZone: '다음 미완료 구역으로',
    downloadThisZone: '이 구역 설계도 저장',
    materialListEyebrow: '전체 블록 재료표',
    gridHeadline: (c, r) => `${c} × ${r} 도안`,
    artworkPixels: '도트 해상도',
    buildFootprint: '건축 크기',
    nonAirBlocks: '총 블록 수',
    uniqueMaterials: '블록 종류',
    estimatedStacks: '예상 세트 수 (×64)',
    step01: '가로 폭 변경 시 높이와 블록 개수가 즉시 갱신됩니다.',
    step02: '.litematic·.schematic·좌표 설계도 PNG를 바로 내보낼 수 있습니다.',
    step03: '모든 이미지 처리는 내 브라우저 안에서만 동작합니다.',
    inputLabel: '입력',
    outputLabel: '출력',
    crispPng: 'PNG / .litematic',
    privacyLabel: '개인정보',
    localProcessing: '100% 브라우저 로컬 처리',
  },
  es: {
    eyebrows: {
      mapArt: '/ generador de map art minecraft',
      generator: '/ generador pixel art minecraft',
      maker: '/ editor de bloques minecraft',
      converter: '/ laboratorio de tamaños minecraft',
      planner: '/ planificador de construcción',
      pixel: '/ herramienta abierta',
    },
    headings: {
      mapArt: 'Crea un plano de map art Java 128 × 128 con exportación nativa.',
      generator: 'Convierte una imagen, edita cada bloque y exporta .litematic o .schematic.',
      maker: 'Genera una base, repinta bloques y descarga el plano final.',
      converter: 'Compara cuatro tamaños de construcción y elige el mejor.',
      planner: 'Define la cuadrícula, cuenta bloques y avanza zona por zona.',
      pixel: 'Sube una imagen, ajusta los bloques y exporta PNG.',
    },
    badgeLocal: 'canvas local',
    badgeNoUpload: 'sin subidas',
    uploadTitleMapArt: 'Elige una imagen para map art',
    uploadTitleMinecraft: 'Elige una imagen para Minecraft',
    uploadTitlePixel: 'Subir imagen',
    uploadDescMapArt: 'Suelta un JPG, PNG o WebP. Se recorta en local a un lienzo cuadrado Java de 128 × 128.',
    uploadDescMinecraft: 'Suelta un JPG, PNG o WebP. Pixvael lo mapea a bloques reales y calcula materiales al instante.',
    uploadDescPixel: 'Suelta aquí un JPG, PNG o WebP. Todo ocurre en tu navegador sin enviar archivos.',
    chooseFile: 'Elegir archivo',
    buildSettingsAria: 'Ajustes de construcción',
    buildWidth: 'Ancho en bloques',
    blocksUnit: (n) => `${n} bloques`,
    blockPalette: 'Paleta de bloques',
    javaEdition: 'Java Edition',
    bedrockEdition: 'Bedrock Edition',
    editionAria: 'Edición de Minecraft',
    versionAria: 'Filtrar bloques por versión',
    survivalOnlyTitle: 'Solo bloques Survival fáciles',
    survivalOnlyPreDesc: (n) => `Lana, madera de roble, piedra y arenisca (${n} bloques fáciles de conseguir).`,
    preuploadFooter: 'Incluye editor celda a celda, stacks de Survival y exportación .litematic / .mcstructure / .schematic.',
    tryTemplate: 'Prueba con un ejemplo al instante',
    noFileNeeded: 'Sin archivos · ejecución local',
    samples: {
      minecraft: 'Escena Minecraft',
      hero: 'Personaje',
      cat: 'Gato',
      portrait: 'Retrato',
    },
    previewPrefix: 'vista previa',
    sessionRestored: 'sesión restaurada',
    rendering: 'procesando...',
    blocksDims: (c, r) => `${c} x ${r} bloques`,
    gridIdleHint: 'Pasa el cursor o usa las flechas para inspeccionar. Clic o Espacio marca un bloque hecho.',
    cellComplete: 'colocado',
    cellNotBuilt: 'pendiente',
    progressSummary: (done, total) => `${done.toLocaleString()} / ${total.toLocaleString()} hechos`,
    controlsLabel: 'controles',
    controlDesc: {
      mapArt: 'Ajusta el encuadre cuadrado, revisa la paleta Java y exporta el mapa plano de 128 × 128.',
      generator: 'Elige el ancho y versión, corrige bloques sueltos y exporta .litematic, .schematic y lista de materiales.',
      maker: 'Define el ancho del lienzo y repinta cualquier bloque que quieras mejorar.',
      converter: 'Compara los cuatro tamaños debajo y abre la versión ganadora.',
      planner: 'Ajusta el ancho para recalcular bloques y avanzar por zonas de 8×8 o 16×16.',
      pixel: 'Aumenta el tamaño de bloque y reduce la paleta para un acabado retro nítido.',
    },
    paletteDescMapArt: 'Paleta de mapa Java: lana y terracota en lienzo plano de 128 × 128.',
    paletteDescSurvival: (n) => `${n} bloques básicos de Survival (lana, tablones, piedra y arenisca).`,
    paletteDescFull: (n) => `${n} tonos de lana, terracota, hormigón y piedra compatibles con la versión elegida.`,
    survivalOnlySkipHint: '(omite hormigón, terracota y pizarra)',
    showBuildGrid: 'Mostrar cuadrícula guía',
    showBuildGridHint: 'Resalta cada 8 bloques para contar más rápido.',
    buildSection: 'Zona de construcción',
    zoneLabel: (idx, total, x1, x2, y1, y2) => `Zona ${idx} de ${total} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    prevSectionAria: 'Zona anterior',
    nextSectionAria: 'Zona siguiente',
    buildProgress: 'Progreso guardado',
    buildProgressHint: 'Guardado en local para esta imagen y tamaño.',
    clear: 'Limpiar',
    downloadPng: 'Descargar PNG',
    downloadBlueprintPng: 'Descargar plano PNG',
    downloadMaterialsCsv: 'Descargar materiales CSV',
    exportSchematicTitle: 'Exportar al juego',
    exportSchematicHint: 'Compatible con WorldEdit, Litematica y Bedrock Structure Blocks.',
    verticalMural: 'Mural vertical',
    flatMapArt: 'Suelo / Mapa plano',
    downloadSchematic: 'Descargar .schematic',
    downloadLitematic: 'Descargar .litematic',
    downloadMcstructure: 'Descargar .mcstructure (Bedrock)',
    newImage: 'Nueva imagen',
    projectTitle: 'Proyecto',
    projectHint: 'Guarda la imagen, los cambios y el progreso para reabrirlos luego.',
    saveProject: 'Guardar proyecto',
    openProject: 'Abrir proyecto',
    openProjectAria: 'Abrir archivo de proyecto Pixvael',
    blockEditorLabel: 'editor de bloques',
    sectionBuildModeLabel: 'construcción por zonas',
    zoneBannerHeading: (idx, x1, x2, y1, y2) => `Zona ${idx} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    zoneBuiltCount: (done, total) => `${done} / ${total} colocados`,
    editorToolsTitle: 'Herramientas de bloque',
    editorToolsHint: 'Pintar cambia el bloque, Gotero copia un bloque y Restaurar devuelve el color inicial.',
    editedSavedCount: (n) => `${n} editados · guardado local`,
    tools: { paint: 'pintar', pick: 'gotero', restore: 'restaurar', build: 'marcar' },
    undo: 'Deshacer',
    redo: 'Rehacer',
    reset: 'Restablecer',
    zoneMaterials: 'Materiales de la zona',
    completeSection: 'Completar zona',
    undoSection: 'Desmarcar zona',
    nextUnfinishedZone: 'Siguiente zona pendiente',
    downloadThisZone: 'Descargar esta zona',
    materialListEyebrow: 'lista de materiales',
    gridHeadline: (c, r) => `Cuadrícula ${c} × ${r}`,
    artworkPixels: 'Píxeles del diseño',
    buildFootprint: 'Área total',
    nonAirBlocks: 'Bloques sólidos',
    uniqueMaterials: 'Materiales únicos',
    estimatedStacks: 'Stacks estimados',
    step01: 'Las dimensiones se actualizan según el ancho.',
    step02: 'PNG, .litematic y lista CSV listos para exportar.',
    step03: 'Todo el procesamiento permanece en tu dispositivo.',
    inputLabel: 'entrada',
    outputLabel: 'salida',
    crispPng: 'PNG nítido / .litematic',
    privacyLabel: 'privacidad',
    localProcessing: 'procesamiento 100% local',
  },
  'pt-BR': {
    eyebrows: {
      mapArt: '/ gerador de map art minecraft',
      generator: '/ gerador de pixel art minecraft',
      maker: '/ editor de blocos minecraft',
      converter: '/ comparador de tamanhos minecraft',
      planner: '/ planejador de construção',
      pixel: '/ ferramenta aberta',
    },
    headings: {
      mapArt: 'Crie um mapa plano Java 128 × 128 com exportação nativa.',
      generator: 'Gere a partir de uma imagem, edite qualquer bloco e exporte .litematic ou .schematic.',
      maker: 'Gere uma base, repinte blocos e exporte a planta final.',
      converter: 'Compare quatro tamanhos e leve o melhor resultado.',
      planner: 'Defina a grade, conte blocos e acompanhe cada setor.',
      pixel: 'Envie uma imagem, ajuste os pixels e baixe o PNG.',
    },
    badgeLocal: 'canvas local',
    badgeNoUpload: 'sem upload',
    uploadTitleMapArt: 'Escolha uma imagem para map art',
    uploadTitleMinecraft: 'Escolha uma imagem para Minecraft',
    uploadTitlePixel: 'Enviar imagem',
    uploadDescMapArt: 'Solte um JPG, PNG ou WebP. O recorte quadrado 128 × 128 acontece direto no navegador.',
    uploadDescMinecraft: 'Solte um JPG, PNG ou WebP. O Pixvael mapeia blocos reais e calcula a lista de materiais na hora.',
    uploadDescPixel: 'Solte um JPG, PNG ou WebP aqui. O processamento roda no seu dispositivo.',
    chooseFile: 'Escolher arquivo',
    buildSettingsAria: 'Configurações da construção',
    buildWidth: 'Largura em blocos',
    blocksUnit: (n) => `${n} blocos`,
    blockPalette: 'Paleta de blocos',
    javaEdition: 'Java Edition',
    bedrockEdition: 'Bedrock Edition',
    editionAria: 'Edição do Minecraft',
    versionAria: 'Filtrar blocos por versão do Minecraft',
    survivalOnlyTitle: 'Apenas blocos fáceis de Survival',
    survivalOnlyPreDesc: (n) => `Lã, tábuas de carvalho, pedra e arenito (${n} blocos fáceis de farmar).`,
    preuploadFooter: 'Inclui editor bloco a bloco, cálculo de stacks e exportação .litematic / .mcstructure / .schematic.',
    tryTemplate: 'Teste um exemplo — clique para carregar',
    noFileNeeded: 'Sem arquivo · roda localmente',
    samples: {
      minecraft: 'Cenário Minecraft',
      hero: 'Herói pixel',
      cat: 'Gato',
      portrait: 'Retrato',
    },
    previewPrefix: 'prévia',
    sessionRestored: 'sessão restaurada',
    rendering: 'processando...',
    blocksDims: (c, r) => `${c} x ${r} blocos`,
    gridIdleHint: 'Passe o mouse ou use as setas para inspecionar. Clique ou Espaço marca o bloco como pronto.',
    cellComplete: 'pronto',
    cellNotBuilt: 'pendente',
    progressSummary: (done, total) => `${done.toLocaleString()} / ${total.toLocaleString()} prontos`,
    controlsLabel: 'controles',
    controlDesc: {
      mapArt: 'Ajuste o recorte quadrado, confira a paleta Java e exporte o mapa plano 128 × 128.',
      generator: 'Escolha largura e versão, corrija blocos soltos e exporte .litematic, planta e lista de materiais.',
      maker: 'Defina a largura da grade e repinte os blocos que desejar.',
      converter: 'Compare quatro tamanhos abaixo e abra o plano escolhido.',
      planner: 'Defina a largura e acompanhe blocos e setores automaticamente.',
      pixel: 'Ajuste o tamanho dos blocos e simplifique a paleta para um visual retrô nítido.',
    },
    paletteDescMapArt: 'Paleta Java de mapa: lã e terracota em grade plana fixa de 128 × 128.',
    paletteDescSurvival: (n) => `${n} blocos fáceis de Survival (lã, carvalho, pedra e arenito).`,
    paletteDescFull: (n) => `${n} cores de lã, terracota, concreto e pedra compatíveis com a versão escolhida.`,
    survivalOnlySkipHint: '(ignorar concreto, terracota e ardósia)',
    showBuildGrid: 'Mostrar grade guia',
    showBuildGridHint: 'Destaca a linha a cada 8 blocos para facilitar a contagem.',
    buildSection: 'Setor da construção',
    zoneLabel: (idx, total, x1, x2, y1, y2) => `Zona ${idx} de ${total} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    prevSectionAria: 'Setor anterior',
    nextSectionAria: 'Próximo setor',
    buildProgress: 'Progresso da obra',
    buildProgressHint: 'Salvo localmente para esta imagem e grade.',
    clear: 'Limpar',
    downloadPng: 'Baixar PNG',
    downloadBlueprintPng: 'Baixar planta PNG',
    downloadMaterialsCsv: 'Baixar materiais CSV',
    exportSchematicTitle: 'Exportar para o jogo',
    exportSchematicHint: 'Cole com WorldEdit, use no Litematica ou importe no Bedrock.',
    verticalMural: 'Mural vertical',
    flatMapArt: 'Chão / Map Art',
    downloadSchematic: 'Baixar .schematic',
    downloadLitematic: 'Baixar .litematic',
    downloadMcstructure: 'Baixar .mcstructure (Bedrock)',
    newImage: 'Nova imagem',
    projectTitle: 'Projeto',
    projectHint: 'Salve a imagem, edições e progresso em um arquivo para continuar depois.',
    saveProject: 'Salvar projeto',
    openProject: 'Abrir projeto',
    openProjectAria: 'Abrir arquivo de projeto Pixvael',
    blockEditorLabel: 'editor de blocos',
    sectionBuildModeLabel: 'construção por zonas',
    zoneBannerHeading: (idx, x1, x2, y1, y2) => `Zona ${idx} · X ${x1}–${x2} · Y ${y1}–${y2}`,
    zoneBuiltCount: (done, total) => `${done} / ${total} prontos`,
    editorToolsTitle: 'Ferramentas do editor',
    editorToolsHint: 'Pintar troca o bloco, Conta-gotas copia e Restaurar volta à cor gerada.',
    editedSavedCount: (n) => `${n} editados · salvo localmente`,
    tools: { paint: 'pintar', pick: 'copiar', restore: 'restaurar', build: 'marcar' },
    undo: 'Desfazer',
    redo: 'Refazer',
    reset: 'Resetar',
    zoneMaterials: 'Materiais desta zona',
    completeSection: 'Concluir setor',
    undoSection: 'Desfazer setor',
    nextUnfinishedZone: 'Próxima zona pendente',
    downloadThisZone: 'Baixar este setor',
    materialListEyebrow: 'lista de materiais',
    gridHeadline: (c, r) => `Grade ${c} × ${r}`,
    artworkPixels: 'Pixels da arte',
    buildFootprint: 'Área total',
    nonAirBlocks: 'Blocos sólidos',
    uniqueMaterials: 'Materiais únicos',
    estimatedStacks: 'Stacks estimados',
    step01: 'A grade se ajusta automaticamente à largura.',
    step02: 'PNG, .litematic e CSV prontos para baixar.',
    step03: 'Todo o processamento fica no seu aparelho.',
    inputLabel: 'entrada',
    outputLabel: 'saída',
    crispPng: 'PNG nítido / .litematic',
    privacyLabel: 'privacidade',
    localProcessing: 'processamento 100% local',
  },
};
