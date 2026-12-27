'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  AIDA_SPECS,
  DMC_FLOSS_PALETTE,
  buildCrossStitchCsv,
  buildCrossStitchTextChart,
  buildCrossStitchTextGrid,
  summarizeCrossStitchMaterials,
  type AidaCountId,
  type CrossStitchBorderId,
  type CrossStitchFontId,
  type CrossStitchGrid,
  type TextAlignment,
} from '@/lib/cross-stitch-font';

type CrossStitchCopy = {
  studioAria: string;
  textLabel: string;
  textPlaceholder: string;
  presetsLabel: string;
  fontLabel: string;
  fonts: Record<CrossStitchFontId, string>;
  layoutLabel: string;
  alignLabel: string;
  alignments: Record<TextAlignment, string>;
  letterSpacingLabel: string;
  lineSpacingLabel: string;
  borderLabel: string;
  borders: Record<CrossStitchBorderId, string>;
  textColorLabel: string;
  borderColorLabel: string;
  aidaLabel: string;
  optionsLabel: string;
  showSymbolsLabel: string;
  showTenGridLabel: string;
  brushLabel: string;
  eraseBrush: string;
  resetEdits: string;
  downloadPng: string;
  downloadCsv: string;
  copyChart: string;
  copiedChart: string;
  summaryGrid: string;
  summaryFinished: string;
  summaryCutSize: string;
  summaryStitches: string;
  canvasAria: string;
  paintTip: string;
  flossHeading: string;
  flossSub: string;
  colSymbol: string;
  colCode: string;
  colColor: string;
  colStitches: string;
  colMeters: string;
  colSkeins: string;
};

const CROSS_STITCH_COPY: Record<Locale, CrossStitchCopy> = {
  en: {
    studioAria: 'Cross stitch font generator studio',
    textLabel: '1. Sampler text (multi-line supported)',
    textPlaceholder: 'Type a name, quote, or monogram…',
    presetsLabel: 'Quick presets',
    fontLabel: '2. Cross-stitch alphabet style',
    fonts: {
      'classic-serif': 'Classic Serif (7px)',
      'script-cursive': 'Cursive Script (9px)',
      'bold-block': 'Bold Block (7px)',
      'mini-compact': 'Mini Tag (5px)',
    },
    layoutLabel: '3. Spacing, alignment & border',
    alignLabel: 'Align',
    alignments: { left: 'Left', center: 'Center', right: 'Right' },
    letterSpacingLabel: 'Letter gap',
    lineSpacingLabel: 'Line gap',
    borderLabel: 'Sampler border',
    borders: {
      none: 'None',
      simple: 'Simple frame',
      'corner-hearts': 'Corner hearts',
      scallop: 'Scallop',
    },
    textColorLabel: 'Text DMC',
    borderColorLabel: 'Border DMC',
    aidaLabel: '4. Aida fabric count',
    optionsLabel: '5. Chart & brush',
    showSymbolsLabel: 'Show DMC chart symbols',
    showTenGridLabel: 'Show 10×10 major gridlines',
    brushLabel: 'Click grid to paint or erase stitch',
    eraseBrush: 'Erase',
    resetEdits: 'Reset manual edits',
    downloadPng: 'Download printable chart PNG',
    downloadCsv: 'Download DMC floss CSV',
    copyChart: 'Copy symbol text chart',
    copiedChart: '✓ Copied symbol chart',
    summaryGrid: 'Stitch grid',
    summaryFinished: 'Finished size',
    summaryCutSize: 'Cut fabric (+3" margin)',
    summaryStitches: 'Total stitches',
    canvasAria: 'Interactive cross-stitch alphabet chart',
    paintTip: 'Click any square to add or erase stitches with the active DMC floss color. Thick lines mark every 10 stitches.',
    flossHeading: 'DMC floss shopping & skein list',
    flossSub: '2-strand stitching estimate on selected Aida count (1 standard 8m 6-strand skein ≈ 24m of 2-strand thread).',
    colSymbol: 'Sym',
    colCode: 'DMC',
    colColor: 'Color',
    colStitches: 'Stitches',
    colMeters: 'Est. meters',
    colSkeins: '8m skeins',
  },
  ja: {
    studioAria: 'クロスステッチ文字・フォント図案スタジオ',
    textLabel: '1. 刺繍する文字（改行対応）',
    textPlaceholder: '名前・メッセージ・イニシャルを入力…',
    presetsLabel: '定番サンプル',
    fontLabel: '2. クロスステッチ書体',
    fonts: {
      'classic-serif': 'クラシック明朝 (7目)',
      'script-cursive': '筆記体スクリプト (9目)',
      'bold-block': '太字ブロック (7目)',
      'mini-compact': 'ミニタグ (5目)',
    },
    layoutLabel: '3. 配置・文字間隔・飾り枠',
    alignLabel: '揃え',
    alignments: { left: '左寄せ', center: '中央', right: '右寄せ' },
    letterSpacingLabel: '字間',
    lineSpacingLabel: '行間',
    borderLabel: 'サンプラー枠',
    borders: {
      none: 'なし',
      simple: 'シンプル枠',
      'corner-hearts': '四隅ハート枠',
      scallop: '波型スカラップ',
    },
    textColorLabel: '文字DMC',
    borderColorLabel: '枠DMC',
    aidaLabel: '4. アイーダ布カウント',
    optionsLabel: '5. 図案表示・ペン',
    showSymbolsLabel: 'DMC記号を重ねて表示',
    showTenGridLabel: '10×10 太線グリッド表示',
    brushLabel: 'マスをクリックして刺繍目を追加・消去',
    eraseBrush: '消しゴム',
    resetEdits: '手描き修正をリセット',
    downloadPng: '印刷用クロスステッチPNG保存',
    downloadCsv: 'DMC刺繍糸リストCSV保存',
    copyChart: '記号テキスト図案をコピー',
    copiedChart: '✓ コピーしました',
    summaryGrid: '総ステッチ枠',
    summaryFinished: '仕上がり寸法',
    summaryCutSize: '布カット目安 (余白+7.6cm)',
    summaryStitches: '合計ステッチ数',
    canvasAria: 'インタラクティブ クロスステッチ文字図案',
    paintTip: 'マスをクリックして選択中のDMC糸色で塗り替え・消去できます。太線は10目ごとの区切りです。',
    flossHeading: 'DMC 25番刺繍糸 必要数・カセ目安',
    flossSub: '2本取りでの目安（1カセ8m・6本撚り＝2本取り換算約24m）。',
    colSymbol: '記号',
    colCode: 'DMC番',
    colColor: '糸色',
    colStitches: '目数',
    colMeters: '必要m目安',
    colSkeins: '8mカセ',
  },
  ko: {
    studioAria: '십자수 폰트 도안 스튜디오',
    textLabel: '1. 수놓을 문구 (줄바꿈 지원)',
    textPlaceholder: '이름, 문구, 이니셜을 입력하세요…',
    presetsLabel: '빠른 샘플',
    fontLabel: '2. 십자수 글꼴 스타일',
    fonts: {
      'classic-serif': '클래식 세리프 (7칸)',
      'script-cursive': '필기체 스크립트 (9칸)',
      'bold-block': '볼드 블록 (7칸)',
      'mini-compact': '미니 태그 (5칸)',
    },
    layoutLabel: '3. 정렬·간격·테두리',
    alignLabel: '정렬',
    alignments: { left: '왼쪽', center: '가운데', right: '오른쪽' },
    letterSpacingLabel: '자간',
    lineSpacingLabel: '줄간격',
    borderLabel: '샘플러 테두리',
    borders: {
      none: '없음',
      simple: '심플 프레임',
      'corner-hearts': '모서리 하트',
      scallop: '스캘럽 물결',
    },
    textColorLabel: '글자 DMC',
    borderColorLabel: '테두리 DMC',
    aidaLabel: '4. 아이다 원단 카운트',
    optionsLabel: '5. 도안 보기·브러시',
    showSymbolsLabel: 'DMC 기호 표시',
    showTenGridLabel: '10×10 굵은 격자선 표시',
    brushLabel: '칸을 클릭해 스티치 추가 또는 지우기',
    eraseBrush: '지우개',
    resetEdits: '수동 수정 초기화',
    downloadPng: '인쇄용 도안 PNG 다운로드',
    downloadCsv: 'DMC 실 목록 CSV 다운로드',
    copyChart: '기호 텍스트 도안 복사',
    copiedChart: '✓ 복사됨',
    summaryGrid: '도안 크기',
    summaryFinished: '완성 크기',
    summaryCutSize: '원단 재단 (여유 +7.6cm)',
    summaryStitches: '총 스티치 수',
    canvasAria: '인터랙티브 십자수 알파벳 도안',
    paintTip: '칸을 클릭해 선택한 DMC 색상으로 수정하거나 지울 수 있습니다. 굵은 선은 10칸 기준선입니다.',
    flossHeading: 'DMC 25번 자수실 소요량 목록',
    flossSub: '2겹 수놓기 기준 예상 길이(8m 6겹 1타래 ≈ 2겹 24m).',
    colSymbol: '기호',
    colCode: 'DMC',
    colColor: '색상',
    colStitches: '스티치',
    colMeters: '예상(m)',
    colSkeins: '8m 타래',
  },
  es: {
    studioAria: 'Estudio generador de letras en punto de cruz',
    textLabel: '1. Texto del gráfico (admite varias líneas)',
    textPlaceholder: 'Escribe un nombre, frase o iniciales…',
    presetsLabel: 'Ejemplos rápidos',
    fontLabel: '2. Estilo de tipografía',
    fonts: {
      'classic-serif': 'Serif Clásica (7 pts)',
      'script-cursive': 'Cursiva Script (9 pts)',
      'bold-block': 'Bloque Grueso (7 pts)',
      'mini-compact': 'Mini Etiqueta (5 pts)',
    },
    layoutLabel: '3. Alineación, espaciado y borde',
    alignLabel: 'Alinear',
    alignments: { left: 'Izquierda', center: 'Centro', right: 'Derecha' },
    letterSpacingLabel: 'Entre letras',
    lineSpacingLabel: 'Interlineado',
    borderLabel: 'Borde decorativo',
    borders: {
      none: 'Sin borde',
      simple: 'Marco simple',
      'corner-hearts': 'Corazones en esquinas',
      scallop: 'Festón ondulado',
    },
    textColorLabel: 'DMC Texto',
    borderColorLabel: 'DMC Borde',
    aidaLabel: '4. Cuenta de tela Aida',
    optionsLabel: '5. Opciones y pincel',
    showSymbolsLabel: 'Mostrar símbolos DMC',
    showTenGridLabel: 'Mostrar cuadrícula 10×10',
    brushLabel: 'Haz clic para pintar o borrar puntos',
    eraseBrush: 'Borrar',
    resetEdits: 'Restablecer ediciones',
    downloadPng: 'Descargar gráfico PNG imprimible',
    downloadCsv: 'Descargar lista DMC CSV',
    copyChart: 'Copiar gráfico en texto',
    copiedChart: '✓ Copiado',
    summaryGrid: 'Cuadrícula',
    summaryFinished: 'Tamaño final',
    summaryCutSize: 'Corte de tela (+7.6 cm)',
    summaryStitches: 'Puntos totales',
    canvasAria: 'Gráfico interactivo de abecedario en punto de cruz',
    paintTip: 'Haz clic en cualquier cuadro para pintar con el hilo DMC activo o borrar. Las líneas gruesas marcan bloques de 10×10.',
    flossHeading: 'Lista de hilos DMC y madejas',
    flossSub: 'Cálculo a 2 hebras sobre la tela Aida elegida (1 madeja de 8m y 6 hebras ≈ 24m a 2 hebras).',
    colSymbol: 'Símb',
    colCode: 'DMC',
    colColor: 'Color',
    colStitches: 'Puntos',
    colMeters: 'Metros est.',
    colSkeins: 'Madejas 8m',
  },
  'pt-BR': {
    studioAria: 'Estúdio gerador de letras em ponto cruz',
    textLabel: '1. Texto do gráfico (suporta várias linhas)',
    textPlaceholder: 'Digite um nome, frase ou monograma…',
    presetsLabel: 'Exemplos rápidos',
    fontLabel: '2. Estilo de fonte em ponto cruz',
    fonts: {
      'classic-serif': 'Serifa Clássica (7 pts)',
      'script-cursive': 'Cursiva Script (9 pts)',
      'bold-block': 'Bloco Grosso (7 pts)',
      'mini-compact': 'Mini Tag (5 pts)',
    },
    layoutLabel: '3. Alinhamento, espaçamento e borda',
    alignLabel: 'Alinhar',
    alignments: { left: 'Esquerda', center: 'Centro', right: 'Direita' },
    letterSpacingLabel: 'Espaço letras',
    lineSpacingLabel: 'Entrelinha',
    borderLabel: 'Borda decorativa',
    borders: {
      none: 'Sem borda',
      simple: 'Moldura simples',
      'corner-hearts': 'Corações nos cantos',
      scallop: 'Onda festonê',
    },
    textColorLabel: 'DMC Texto',
    borderColorLabel: 'DMC Borda',
    aidaLabel: '4. Trama do tecido Étamine / Aida',
    optionsLabel: '5. Visualização e pincel',
    showSymbolsLabel: 'Mostrar símbolos DMC',
    showTenGridLabel: 'Mostrar grade 10×10',
    brushLabel: 'Clique na grade para pintar ou apagar',
    eraseBrush: 'Apagar',
    resetEdits: 'Resetar edições manuais',
    downloadPng: 'Baixar gráfico PNG imprimível',
    downloadCsv: 'Baixar lista DMC CSV',
    copyChart: 'Copiar gráfico em texto',
    copiedChart: '✓ Copiado',
    summaryGrid: 'Grade',
    summaryFinished: 'Tamanho bordado',
    summaryCutSize: 'Corte de tecido (+7.6 cm)',
    summaryStitches: 'Total de pontos',
    canvasAria: 'Gráfico interativo de alfabeto em ponto cruz',
    paintTip: 'Clique em qualquer ponto para pintar com a meada DMC selecionada ou apagar. As linhas grossas marcam blocos de 10×10.',
    flossHeading: 'Lista de meadas DMC e consumo',
    flossSub: 'Estimativa com 2 fios na trama escolhida (1 meada padrão de 8m e 6 fios ≈ 24m em 2 fios).',
    colSymbol: 'Símb',
    colCode: 'DMC',
    colColor: 'Cor',
    colStitches: 'Pontos',
    colMeters: 'Metros est.',
    colSkeins: 'Meadas 8m',
  },
  de: {
    studioAria: 'Kreuzstich-Schriftgenerator Studio',
    textLabel: '1. Mustertext (mehrzeilig möglich)',
    textPlaceholder: 'Namen, Spruch oder Monogramm eingeben…',
    presetsLabel: 'Schnellbeispiele',
    fontLabel: '2. Kreuzstich-Schriftstil',
    fonts: {
      'classic-serif': 'Klassische Serif (7 Kr.)',
      'script-cursive': 'Schreibschrift (9 Kr.)',
      'bold-block': 'Fette Block (7 Kr.)',
      'mini-compact': 'Mini-Tag (5 Kr.)',
    },
    layoutLabel: '3. Ausrichtung, Abstand & Rahmen',
    alignLabel: 'Ausrichten',
    alignments: { left: 'Links', center: 'Mitte', right: 'Rechts' },
    letterSpacingLabel: 'Zeichenabstand',
    lineSpacingLabel: 'Zeilenabstand',
    borderLabel: 'Zierrahmen',
    borders: {
      none: 'Kein Rahmen',
      simple: 'Einfacher Rahmen',
      'corner-hearts': 'Eckherzen',
      scallop: 'Bogenkante',
    },
    textColorLabel: 'DMC Text',
    borderColorLabel: 'DMC Rahmen',
    aidaLabel: '4. Aida-Stofffeinheit',
    optionsLabel: '5. Anzeige & Pinsel',
    showSymbolsLabel: 'DMC-Symbole anzeigen',
    showTenGridLabel: '10×10-Zählraster anzeigen',
    brushLabel: 'Auf Raster klicken zum Malen oder Löschen',
    eraseBrush: 'Löschen',
    resetEdits: 'Manuelle Änderungen zurücksetzen',
    downloadPng: 'Druckbares Muster-PNG laden',
    downloadCsv: 'DMC-Garnliste als CSV laden',
    copyChart: 'Text-Zählmuster kopieren',
    copiedChart: '✓ Kopiert',
    summaryGrid: 'Raster',
    summaryFinished: 'Stickgröße',
    summaryCutSize: 'Stoffzuschnitt (+7,6 cm)',
    summaryStitches: 'Stiche gesamt',
    canvasAria: 'Interaktives Kreuzstich-Schriftmuster',
    paintTip: 'Klicke auf ein Kästchen, um mit der gewählten DMC-Farbe zu malen oder zu löschen. Dicke Linien markieren 10×10-Blöcke.',
    flossHeading: 'DMC-Stickgarn-Liste & Verbrauch',
    flossSub: 'Schätzung für 2-fädiges Sticken auf gewähltem Aida (1 Standard-Docke à 8 m mit 6 Fäden ≈ 24 m bei 2 Fäden).',
    colSymbol: 'Symb',
    colCode: 'DMC',
    colColor: 'Farbe',
    colStitches: 'Stiche',
    colMeters: 'Ca. Meter',
    colSkeins: '8m-Docken',
  },
  fr: {
    studioAria: 'Studio générateur de lettres au point de croix',
    textLabel: '1. Texte de la grille (multiligne)',
    textPlaceholder: 'Saisissez un prénom, phrase ou monogramme…',
    presetsLabel: 'Exemples rapides',
    fontLabel: '2. Style de police point de croix',
    fonts: {
      'classic-serif': 'Serif Classique (7 pts)',
      'script-cursive': 'Cursive Script (9 pts)',
      'bold-block': 'Bloc Gras (7 pts)',
      'mini-compact': 'Mini Étiquette (5 pts)',
    },
    layoutLabel: '3. Alignement, espacement & bordure',
    alignLabel: 'Aligner',
    alignments: { left: 'Gauche', center: 'Centre', right: 'Droite' },
    letterSpacingLabel: 'Espacement',
    lineSpacingLabel: 'Interligne',
    borderLabel: 'Bordure décorative',
    borders: {
      none: 'Sans bordure',
      simple: 'Cadre simple',
      'corner-hearts': 'Cœurs aux coins',
      scallop: 'Feston ondulé',
    },
    textColorLabel: 'DMC Texte',
    borderColorLabel: 'DMC Bordure',
    aidaLabel: '4. Trame de toile Aïda',
    optionsLabel: '5. Affichage & pinceau',
    showSymbolsLabel: 'Afficher symboles DMC',
    showTenGridLabel: 'Afficher grille 10×10',
    brushLabel: 'Cliquer sur la grille pour peindre ou gommer',
    eraseBrush: 'Gommer',
    resetEdits: 'Réinitialiser retouches',
    downloadPng: 'Télécharger grille PNG imprimable',
    downloadCsv: 'Télécharger liste DMC CSV',
    copyChart: 'Copier la grille texte',
    copiedChart: '✓ Copié',
    summaryGrid: 'Grille',
    summaryFinished: 'Taille brodée',
    summaryCutSize: 'Coupe toile (+7,6 cm)',
    summaryStitches: 'Points totaux',
    canvasAria: 'Grille interactive d’alphabet au point de croix',
    paintTip: 'Cliquez sur n’importe quel point pour peindre avec le fil DMC choisi ou gommer. Les lignes épaisses marquent les blocs 10×10.',
    flossHeading: 'Liste des fils DMC & métrage',
    flossSub: 'Estimation à 2 brins sur la toile choisie (1 échevette standard de 8 m à 6 brins ≈ 24 m à 2 brins).',
    colSymbol: 'Symb',
    colCode: 'DMC',
    colColor: 'Couleur',
    colStitches: 'Points',
    colMeters: 'Mètres est.',
    colSkeins: 'Échevettes 8m',
  },
};

const QUICK_PRESETS = ['Home Sweet\nHome', 'LOVE ♥ 2026', 'Welcome'];

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CrossStitchFontStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = CROSS_STITCH_COPY[locale] ?? CROSS_STITCH_COPY.en;

  const [text, setText] = useState('Home Sweet\nHome');
  const [fontId, setFontId] = useState<CrossStitchFontId>('classic-serif');
  const [alignment, setAlignment] = useState<TextAlignment>('center');
  const [letterSpacing, setLetterSpacing] = useState(1);
  const [lineSpacing, setLineSpacing] = useState(2);
  const [borderId, setBorderId] = useState<CrossStitchBorderId>('corner-hearts');
  const [textColor, setTextColor] = useState(0); // DMC 310 Black
  const [borderColor, setBorderColor] = useState(2); // DMC 321 Christmas Red
  const [aidaCount, setAidaCount] = useState<AidaCountId>('14ct');
  const [showSymbols, setShowSymbols] = useState(true);
  const [showTenGrid, setShowTenGrid] = useState(true);
  const [activeBrush, setActiveBrush] = useState<number>(0);
  const [editOverlay, setEditOverlay] = useState<Int16Array | null>(null);
  const [copiedChart, setCopiedChart] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const baseGrid = useMemo(
    () =>
      buildCrossStitchTextGrid({
        text,
        fontId,
        textColorIndex: textColor,
        borderColorIndex: borderColor,
        borderId,
        alignment,
        letterSpacing,
        lineSpacing,
      }),
    [text, fontId, textColor, borderColor, borderId, alignment, letterSpacing, lineSpacing],
  );

  const grid: CrossStitchGrid = useMemo(() => {
    if (editOverlay && editOverlay.length === baseGrid.cells.length) {
      return { ...baseGrid, cells: editOverlay };
    }
    return baseGrid;
  }, [baseGrid, editOverlay]);

  const summary = useMemo(
    () => summarizeCrossStitchMaterials(grid, aidaCount),
    [grid, aidaCount],
  );

  const cellPx = useMemo(() => {
    if (grid.width > 80) return 11;
    if (grid.width > 56) return 14;
    return 18;
  }, [grid.width]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = grid.width * cellPx;
    const h = grid.height * cellPx;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm Aida fabric background
    ctx.fillStyle = '#fbf7ee';
    ctx.fillRect(0, 0, w, h);

    // Draw stitches
    for (let y = 0; y < grid.height; y += 1) {
      for (let x = 0; x < grid.width; x += 1) {
        const idx = grid.cells[y * grid.width + x];
        const px = x * cellPx;
        const py = y * cellPx;
        if (idx >= 0 && grid.palette[idx]) {
          const color = grid.palette[idx];
          ctx.fillStyle = color.hex;
          ctx.fillRect(px + 1, py + 1, cellPx - 1, cellPx - 1);

          if (showSymbols && cellPx >= 12) {
            ctx.fillStyle = isLightHex(color.hex) ? '#18181c' : '#ffffff';
            ctx.font = `bold ${Math.max(8, Math.floor(cellPx * 0.56))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(color.symbol, px + cellPx / 2 + 0.5, py + cellPx / 2 + 1);
          }
        }
      }
    }

    // Minor 1-stitch grid
    ctx.strokeStyle = 'rgba(130, 118, 98, 0.25)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= grid.width; x += 1) {
      ctx.beginPath();
      ctx.moveTo(x * cellPx + 0.5, 0);
      ctx.lineTo(x * cellPx + 0.5, h);
      ctx.stroke();
    }
    for (let y = 0; y <= grid.height; y += 1) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellPx + 0.5);
      ctx.lineTo(w, y * cellPx + 0.5);
      ctx.stroke();
    }

    // Major 10×10 cross-stitch chart gridlines
    if (showTenGrid) {
      ctx.strokeStyle = 'rgba(40, 36, 30, 0.55)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= grid.width; x += 10) {
        ctx.beginPath();
        ctx.moveTo(x * cellPx + 0.5, 0);
        ctx.lineTo(x * cellPx + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y <= grid.height; y += 10) {
        ctx.beginPath();
        ctx.moveTo(0, y * cellPx + 0.5);
        ctx.lineTo(w, y * cellPx + 0.5);
        ctx.stroke();
      }
    }
  }, [grid, cellPx, showSymbols, showTenGrid]);

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * grid.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * grid.height);
    if (x < 0 || x >= grid.width || y < 0 || y >= grid.height) return;

    const next = new Int16Array(grid.cells);
    const offset = y * grid.width + x;
    next[offset] = next[offset] === activeBrush ? -1 : activeBrush;
    setEditOverlay(next);
  }

  function handleDownloadPng() {
    const exportCell = 22;
    const marginLeft = 36;
    const marginTop = 44;
    const marginRight = 24;
    const legendRows = Math.max(1, Math.ceil(summary.rows.length / 3));
    const legendHeight = 40 + legendRows * 22;

    const out = document.createElement('canvas');
    out.width = marginLeft + grid.width * exportCell + marginRight;
    out.height = marginTop + grid.height * exportCell + legendHeight;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    // Header summary
    ctx.fillStyle = '#18181c';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(
      `Pixvael Cross Stitch Chart · ${grid.width}×${grid.height} stitches (${AIDA_SPECS[aidaCount].label}: ${summary.finishedWidthIn}"×${summary.finishedHeightIn}" / ${summary.finishedWidthCm}×${summary.finishedHeightCm} cm)`,
      marginLeft,
      24,
    );

    // Draw cells + symbols
    for (let y = 0; y < grid.height; y += 1) {
      for (let x = 0; x < grid.width; x += 1) {
        const idx = grid.cells[y * grid.width + x];
        const px = marginLeft + x * exportCell;
        const py = marginTop + y * exportCell;
        if (idx >= 0 && grid.palette[idx]) {
          const color = grid.palette[idx];
          ctx.fillStyle = color.hex;
          ctx.fillRect(px, py, exportCell, exportCell);
          ctx.fillStyle = isLightHex(color.hex) ? '#18181c' : '#ffffff';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(color.symbol, px + exportCell / 2, py + exportCell / 2 + 1);
        }
      }
    }

    // Gridlines + 10x10 rulers
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (let x = 0; x <= grid.width; x += 1) {
      const isMajor = x % 10 === 0;
      ctx.strokeStyle = isMajor ? '#222222' : '#d6d2c8';
      ctx.lineWidth = isMajor ? 1.5 : 0.75;
      ctx.beginPath();
      ctx.moveTo(marginLeft + x * exportCell + 0.5, marginTop);
      ctx.lineTo(marginLeft + x * exportCell + 0.5, marginTop + grid.height * exportCell);
      ctx.stroke();
      if (isMajor && x > 0) {
        ctx.fillStyle = '#555555';
        ctx.font = '10px monospace';
        ctx.fillText(String(x), marginLeft + x * exportCell, marginTop - 6);
      }
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = 0; y <= grid.height; y += 1) {
      const isMajor = y % 10 === 0;
      ctx.strokeStyle = isMajor ? '#222222' : '#d6d2c8';
      ctx.lineWidth = isMajor ? 1.5 : 0.75;
      ctx.beginPath();
      ctx.moveTo(marginLeft, marginTop + y * exportCell + 0.5);
      ctx.lineTo(marginLeft + grid.width * exportCell, marginTop + y * exportCell + 0.5);
      ctx.stroke();
      if (isMajor && y > 0) {
        ctx.fillStyle = '#555555';
        ctx.font = '10px monospace';
        ctx.fillText(String(y), marginLeft - 6, marginTop + y * exportCell);
      }
    }

    // DMC Legend footer
    const legendTop = marginTop + grid.height * exportCell + 24;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const colWidth = Math.max(210, Math.floor((out.width - marginLeft - marginRight) / 3));
    summary.rows.forEach((row, i) => {
      const col = i % 3;
      const rIdx = Math.floor(i / 3);
      const lx = marginLeft + col * colWidth;
      const ly = legendTop + rIdx * 22;
      ctx.fillStyle = row.hex;
      ctx.fillRect(lx, ly - 7, 14, 14);
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 0.75;
      ctx.strokeRect(lx, ly - 7, 14, 14);
      ctx.fillStyle = isLightHex(row.hex) ? '#18181c' : '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(row.symbol, lx + 3, ly + 1);

      ctx.fillStyle = '#18181c';
      ctx.font = '11px monospace';
      ctx.fillText(
        `DMC ${row.code} ${row.name} (${row.stitches})`,
        lx + 20,
        ly + 1,
      );
    });

    out.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, `pixvael-cross-stitch-font-${grid.width}x${grid.height}.png`);
      }
    });
  }

  function handleDownloadCsv() {
    const csv = buildCrossStitchCsv(summary);
    downloadBlob(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
      `pixvael-dmc-floss-${grid.width}x${grid.height}.csv`,
    );
  }

  async function handleCopyChart() {
    const symbolGrid = buildCrossStitchTextChart(grid);
    const legend = summary.rows
      .map((r) => `${r.symbol} = DMC ${r.code} (${r.name}) — ${r.stitches} stitches`)
      .join('\n');
    const body = `${symbolGrid}\n\n${legend}\n`;
    try {
      await navigator.clipboard.writeText(body);
      setCopiedChart(true);
      setTimeout(() => setCopiedChart(false), 2000);
    } catch {
      downloadBlob(
        new Blob([body], { type: 'text/plain;charset=utf-8' }),
        `pixvael-cross-stitch-chart-${grid.width}x${grid.height}.txt`,
      );
    }
  }

  return (
    <section
      id="tool"
      aria-label={copy.studioAria}
      className="grid gap-6 lg:grid-cols-[350px_minmax(0,1fr)]"
    >
      {/* Left Controls */}
      <div className="flex flex-col gap-5 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <label
            htmlFor="cross-stitch-text-input"
            className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3"
          >
            {copy.textLabel}
          </label>
          <textarea
            id="cross-stitch-text-input"
            rows={3}
            maxLength={120}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setEditOverlay(null);
            }}
            placeholder={copy.textPlaceholder}
            className="mt-2 w-full rounded-xl border border-st-line bg-st-bg px-3 py-2 text-sm text-st-ink"
          />
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-st-ink-3">{copy.presetsLabel}:</span>
            {QUICK_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setText(preset);
                  setEditOverlay(null);
                }}
                className="rounded-lg border border-st-line bg-st-bg px-2 py-1 text-[11px] font-medium text-st-ink-2 hover:text-st-ink"
              >
                {preset.replace('\n', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.fontLabel}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {(['classic-serif', 'script-cursive', 'bold-block', 'mini-compact'] as const).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={fontId === f}
                  onClick={() => {
                    setFontId(f);
                    setEditOverlay(null);
                  }}
                  className={`min-h-10 rounded-xl border px-2 text-xs font-semibold transition-colors ${
                    fontId === f
                      ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                      : 'border-st-line bg-st-bg text-st-ink-2 hover:text-st-ink'
                  }`}
                >
                  {copy.fonts[f]}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.layoutLabel}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(['left', 'center', 'right'] as const).map((al) => (
              <button
                key={al}
                type="button"
                aria-pressed={alignment === al}
                onClick={() => {
                  setAlignment(al);
                  setEditOverlay(null);
                }}
                className={`min-h-9 rounded-lg border text-xs font-medium transition-colors ${
                  alignment === al
                    ? 'border-st-ink bg-st-accent-tint text-st-ink'
                    : 'border-st-line text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {copy.alignments[al]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="flex flex-col gap-1 text-st-ink-2">
              <span className="flex justify-between">
                <span>{copy.letterSpacingLabel}</span>
                <span className="font-mono text-st-ink">{letterSpacing}</span>
              </span>
              <input
                type="range"
                min={0}
                max={4}
                value={letterSpacing}
                onChange={(e) => {
                  setLetterSpacing(Number(e.target.value));
                  setEditOverlay(null);
                }}
              />
            </label>
            <label className="flex flex-col gap-1 text-st-ink-2">
              <span className="flex justify-between">
                <span>{copy.lineSpacingLabel}</span>
                <span className="font-mono text-st-ink">{lineSpacing}</span>
              </span>
              <input
                type="range"
                min={1}
                max={5}
                value={lineSpacing}
                onChange={(e) => {
                  setLineSpacing(Number(e.target.value));
                  setEditOverlay(null);
                }}
              />
            </label>
          </div>

          <div>
            <p className="mb-1.5 text-xs text-st-ink-2">{copy.borderLabel}</p>
            <div className="grid grid-cols-2 gap-1.5">
              {(['none', 'simple', 'corner-hearts', 'scallop'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  aria-pressed={borderId === b}
                  onClick={() => {
                    setBorderId(b);
                    setEditOverlay(null);
                  }}
                  className={`min-h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                    borderId === b
                      ? 'border-st-ink bg-st-accent-tint text-st-ink'
                      : 'border-st-line text-st-ink-2 hover:text-st-ink'
                  }`}
                >
                  {copy.borders[b]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {[
              { label: copy.textColorLabel, value: textColor, setter: setTextColor },
              { label: copy.borderColorLabel, value: borderColor, setter: setBorderColor },
            ].map((ctrl) => (
              <label key={ctrl.label} className="flex flex-col gap-1 text-st-ink-2">
                <span>{ctrl.label}</span>
                <select
                  value={ctrl.value}
                  onChange={(e) => {
                    const nextIdx = Number(e.target.value);
                    ctrl.setter(nextIdx);
                    setActiveBrush(nextIdx);
                    setEditOverlay(null);
                  }}
                  className="rounded-lg border border-st-line bg-st-bg px-2 py-1.5 font-mono text-[11px] text-st-ink"
                >
                  {DMC_FLOSS_PALETTE.map((c, idx) => (
                    <option key={c.code} value={idx}>
                      {c.code} · {c.name}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.aidaLabel}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {(['11ct', '14ct', '16ct', '18ct', '22ct'] as const).map((cnt) => (
              <button
                key={cnt}
                type="button"
                aria-pressed={aidaCount === cnt}
                onClick={() => setAidaCount(cnt)}
                className={`min-h-9 rounded-lg border px-2 text-xs font-semibold transition-colors ${
                  aidaCount === cnt
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-bg text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {AIDA_SPECS[cnt].label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.optionsLabel}
          </p>
          <label className="flex items-center gap-2 text-xs text-st-ink-2">
            <input
              type="checkbox"
              checked={showSymbols}
              onChange={(e) => setShowSymbols(e.target.checked)}
            />
            {copy.showSymbolsLabel}
          </label>
          <label className="flex items-center gap-2 text-xs text-st-ink-2">
            <input
              type="checkbox"
              checked={showTenGrid}
              onChange={(e) => setShowTenGrid(e.target.checked)}
            />
            {copy.showTenGridLabel}
          </label>

          <p className="pt-1 text-xs font-medium text-st-ink-2">{copy.brushLabel}</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={activeBrush === -1}
              onClick={() => setActiveBrush(-1)}
              className={`rounded-lg border px-2 py-1 text-[11px] font-medium ${
                activeBrush === -1
                  ? 'border-st-ink bg-st-accent-tint text-st-ink'
                  : 'border-st-line text-st-ink-2'
              }`}
            >
              {copy.eraseBrush}
            </button>
            {DMC_FLOSS_PALETTE.map((c, idx) => (
              <button
                key={c.code}
                type="button"
                title={`DMC ${c.code} ${c.name}`}
                aria-label={`DMC ${c.code} ${c.name}`}
                aria-pressed={activeBrush === idx}
                onClick={() => setActiveBrush(idx)}
                className={`h-6 w-6 rounded border transition-transform ${
                  activeBrush === idx ? 'scale-110 border-2 border-st-ink' : 'border-st-line'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          {editOverlay && (
            <button
              type="button"
              onClick={() => setEditOverlay(null)}
              className="mt-1 text-xs font-medium text-st-accent-text underline"
            >
              {copy.resetEdits}
            </button>
          )}
        </div>
      </div>

      {/* Right Preview, Exports & Floss List */}
      <div className="flex flex-col gap-5">
        {/* Metrics Bar */}
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-st-line bg-st-surface p-4 sm:grid-cols-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-st-ink-3">{copy.summaryGrid}</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              {summary.widthStitches} × {summary.heightStitches}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-st-ink-3">
              {copy.summaryFinished}
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              {summary.finishedWidthIn}&quot;×{summary.finishedHeightIn}&quot; ({summary.finishedWidthCm}×
              {summary.finishedHeightCm}cm)
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-st-ink-3">
              {copy.summaryCutSize}
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              {summary.fabricCutWidthIn}&quot;×{summary.fabricCutHeightIn}&quot; ({summary.fabricCutWidthCm}×
              {summary.fabricCutHeightCm}cm)
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-st-ink-3">
              {copy.summaryStitches}
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              {summary.totalStitches.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Interactive Chart */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <p className="text-xs text-st-ink-3">{copy.paintTip}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="min-h-9 rounded-xl bg-st-invert px-3.5 text-xs font-semibold text-st-on-invert transition-opacity hover:opacity-90"
              >
                {copy.downloadPng}
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="min-h-9 rounded-xl border border-st-line bg-st-bg px-3 text-xs font-semibold text-st-ink hover:border-st-ink"
              >
                {copy.downloadCsv}
              </button>
              <button
                type="button"
                onClick={handleCopyChart}
                className="min-h-9 rounded-xl border border-st-line bg-st-bg px-3 text-xs font-semibold text-st-ink hover:border-st-ink"
              >
                {copiedChart ? copy.copiedChart : copy.copyChart}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-st-line bg-[#f4efe4] p-3">
            <canvas
              ref={canvasRef}
              aria-label={copy.canvasAria}
              onClick={handleCanvasClick}
              className="mx-auto block cursor-crosshair"
            />
          </div>
        </div>

        {/* DMC Floss Shopping Table */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-5">
          <h2 className="text-base font-semibold text-st-ink">{copy.flossHeading}</h2>
          <p className="mt-1 text-xs text-st-ink-3">{copy.flossSub}</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-st-line text-[11px] uppercase text-st-ink-3">
                  <th className="py-2 pr-3">{copy.colSymbol}</th>
                  <th className="py-2 pr-3">{copy.colCode}</th>
                  <th className="py-2 pr-3">{copy.colColor}</th>
                  <th className="py-2 pr-3 text-right">{copy.colStitches}</th>
                  <th className="py-2 pr-3 text-right">{copy.colMeters}</th>
                  <th className="py-2 text-right">{copy.colSkeins}</th>
                </tr>
              </thead>
              <tbody>
                {summary.rows.map((row) => (
                  <tr key={row.code} className="border-b border-st-line/60">
                    <td className="py-2 pr-3">
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-st-line text-[11px] font-bold"
                        style={{
                          backgroundColor: row.hex,
                          color: isLightHex(row.hex) ? '#18181c' : '#ffffff',
                        }}
                      >
                        {row.symbol}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-mono font-semibold text-st-ink">
                      DMC {row.code}
                    </td>
                    <td className="py-2 pr-3 text-st-ink-2">{row.name}</td>
                    <td className="py-2 pr-3 text-right font-mono text-st-ink">
                      {row.stitches} ({row.percent}%)
                    </td>
                    <td className="py-2 pr-3 text-right font-mono text-st-ink-2">
                      {row.estimatedMeters} m
                    </td>
                    <td className="py-2 text-right font-mono font-semibold text-st-ink">
                      {row.skeins}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
