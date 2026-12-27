'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  INCH_MM,
  LINE_THEMES,
  PAPER_SIZES,
  YARN_SWATCHES,
  YARN_WEIGHT_PRESETS,
  buildKnittingCsv,
  buildKnittingSvg,
  buildStarterMotif,
  clampChartCount,
  clampGaugeValue,
  clampMarginMm,
  computeKnittingLayout,
  getColLabelForDisplay,
  getRowLabelForDisplay,
  summarizePaintedCells,
  type GaugeUnitMode,
  type KnittingMotifId,
  type LineThemeId,
  type NumberingMode,
  type PaperOrientation,
  type PaperSizeId,
  type ScaleMode,
  type YarnWeightPresetId,
} from '@/lib/knitting-graph-paper';

type KnittingCopy = {
  studioAria: string;
  step1Gauge: string;
  unitModes: Record<GaugeUnitMode, string>;
  yarnPresetLabel: string;
  yarnPresets: Record<YarnWeightPresetId, string>;
  stitchesLabel: string;
  rowsLabel: string;
  step2Paper: string;
  paperSizeLabel: string;
  orientations: Record<PaperOrientation, string>;
  marginLabel: string;
  scaleModeLabel: string;
  scaleModes: Record<ScaleMode, string>;
  targetColsLabel: string;
  targetRowsLabel: string;
  step3ChartOptions: string;
  numberingLabel: string;
  numberingModes: Record<NumberingMode, string>;
  lineThemeLabel: string;
  lineThemes: Record<LineThemeId, string>;
  majorIntervalLabel: string;
  noMajorInterval: string;
  showCenterLabel: string;
  showStitchGlyphLabel: string;
  showNotesHeaderLabel: string;
  projectTitleLabel: string;
  projectTitlePlaceholder: string;
  step4Sketch: string;
  motifs: Record<KnittingMotifId, string>;
  mirrorLabel: string;
  eraserLabel: string;
  clearBtn: string;
  downloadSvg: string;
  downloadPng: (dpi: number) => string;
  downloadCsv: string;
  copySummary: string;
  copiedSummary: string;
  summaryGrid: string;
  summaryCell: string;
  summaryRatio: string;
  summaryKnitSize: string;
  summaryExport: string;
  canvasAria: string;
  canvasTip: string;
  paintSummaryHeading: string;
  paintSummarySub: string;
  emptyPaintNote: string;
  colCode: string;
  colColor: string;
  colStitches: string;
  colShare: string;
  unit4inShort: string;
  unit10cmShort: string;
};

const KNITTING_COPY: Record<Locale, KnittingCopy> = {
  en: {
    studioAria: 'Knitting graph paper generator studio',
    step1Gauge: '1. Stitch & row gauge',
    unitModes: { swatch4in: 'Per 4 in (US)', swatch10cm: 'Per 10 cm (Metric)' },
    yarnPresetLabel: 'Yarn weight preset',
    yarnPresets: {
      lace: 'Lace',
      fingering: 'Fingering',
      sport: 'Sport',
      dk: 'DK (≈4:5)',
      worsted: 'Worsted',
      bulky: 'Bulky',
      super_bulky: 'Super Bulky',
      square: '1:1 Square',
    },
    stitchesLabel: 'Stitches (width)',
    rowsLabel: 'Rows (height)',
    step2Paper: '2. Paper & scale',
    paperSizeLabel: 'Paper size',
    orientations: { portrait: 'Portrait', landscape: 'Landscape' },
    marginLabel: 'Margin (mm)',
    scaleModeLabel: 'Grid scale mode',
    scaleModes: { true_scale: '100% True Size', fit_count: 'Fit Chart Count' },
    targetColsLabel: 'Chart stitches',
    targetRowsLabel: 'Chart rows',
    step3ChartOptions: '3. Chart style & numbering',
    numberingLabel: 'Row / stitch numbering',
    numberingModes: {
      flat: 'Flat (RS/WS)',
      round: 'In the Round',
      top_left: 'Top-Left',
      none: 'Blank (None)',
    },
    lineThemeLabel: 'Line color',
    lineThemes: { slate: 'Slate', charcoal: 'Charcoal', sage: 'Sage', rose: 'Rose' },
    majorIntervalLabel: 'Bold gridlines',
    noMajorInterval: 'Off',
    showCenterLabel: 'Center fold lines',
    showStitchGlyphLabel: 'Subtle V-stitch overlay',
    showNotesHeaderLabel: 'Project title & gauge header',
    projectTitleLabel: 'Sheet title (optional)',
    projectTitlePlaceholder: 'e.g. Cable Sweater Front',
    step4Sketch: '4. Preview & sketch on grid',
    motifs: {
      blank: 'Blank',
      heart: 'Heart',
      cable_diamond: 'Diamond',
      fair_isle_star: 'Fair Isle',
    },
    mirrorLabel: 'Mirror L/R',
    eraserLabel: 'Erase',
    clearBtn: 'Clear',
    downloadSvg: 'Download true-scale vector SVG',
    downloadPng: (dpi) => `Download ${dpi} DPI print PNG`,
    downloadCsv: 'Download CSV spec',
    copySummary: 'Copy gauge summary',
    copiedSummary: '✓ Copied',
    summaryGrid: 'Chart grid',
    summaryCell: 'Stitch cell (W×H)',
    summaryRatio: 'Ratio (sts:rows)',
    summaryKnitSize: 'Actual knit size',
    summaryExport: 'Print export',
    canvasAria: 'Interactive rectangular knitting graph paper preview',
    canvasTip:
      'Click any cell to sketch with wool colors and preview how motifs stretch under your exact stitch-to-row gauge. SVG prints at exact 100% millimeter scale.',
    paintSummaryHeading: 'Sketched Yarn Color Summary',
    paintSummarySub: 'Live stitch counts for cells painted directly on your gauge grid.',
    emptyPaintNote: 'Blank graph paper mode — click any cell or pick a sample motif above to test proportions.',
    colCode: 'Code',
    colColor: 'Yarn Color',
    colStitches: 'Stitches',
    colShare: 'Share',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  ja: {
    studioAria: '編み物用方眼紙ジェネレーター',
    step1Gauge: '1. ゲージ（目数・段数）',
    unitModes: { swatch4in: '4インチ基準 (US)', swatch10cm: '10cm角基準' },
    yarnPresetLabel: '糸の太さプリセット',
    yarnPresets: {
      lace: '極細',
      fingering: '中細',
      sport: '合太',
      dk: '並太軽(約4:5)',
      worsted: '並太',
      bulky: '極太',
      super_bulky: '超極太',
      square: '1:1 正方形',
    },
    stitchesLabel: '横（目数）',
    rowsLabel: '縦（段数）',
    step2Paper: '2. 用紙サイズ・縮尺',
    paperSizeLabel: '用紙サイズ',
    orientations: { portrait: '縦向き', landscape: '横向き' },
    marginLabel: '余白 (mm)',
    scaleModeLabel: 'グリッド縮尺',
    scaleModes: { true_scale: '100% 実寸大', fit_count: '目数指定フィット' },
    targetColsLabel: '指定目数',
    targetRowsLabel: '指定段数',
    step3ChartOptions: '3. 罫線・番号オプション',
    numberingLabel: '目数・段数番号',
    numberingModes: {
      flat: '平編み(表/裏)',
      round: '輪編み(右揃え)',
      top_left: '左上起点',
      none: 'なし(白紙)',
    },
    lineThemeLabel: '線の色',
    lineThemes: { slate: 'スレート', charcoal: 'チャコール', sage: 'セージ', rose: 'ローズ' },
    majorIntervalLabel: '太線間隔',
    noMajorInterval: 'なし',
    showCenterLabel: '中央補助線（赤破線）',
    showStitchGlyphLabel: '薄いメリヤスV目ガイド',
    showNotesHeaderLabel: 'タイトル・ゲージヘッダー',
    projectTitleLabel: '作品タイトル（任意）',
    projectTitlePlaceholder: '例：アラン模様セーター前身頃',
    step4Sketch: '4. 比率テスト＆配色メモ',
    motifs: {
      blank: '白紙',
      heart: 'ハート',
      cable_diamond: 'ダイヤ',
      fair_isle_star: '編み込み',
    },
    mirrorLabel: '左右対称',
    eraserLabel: '消しゴム',
    clearBtn: '全消去',
    downloadSvg: '実寸ベクター SVG を保存',
    downloadPng: (dpi) => `${dpi} DPI 印刷用 PNG を保存`,
    downloadCsv: 'ゲージ仕様 CSV を保存',
    copySummary: 'ゲージ情報をコピー',
    copiedSummary: '✓ コピー済',
    summaryGrid: 'グリッド目数',
    summaryCell: '1マス寸法 (横×縦)',
    summaryRatio: '目:段 比率',
    summaryKnitSize: '編み上がり実寸',
    summaryExport: '印刷解像度',
    canvasAria: '編み物用長方形方眼紙プレビュー',
    canvasTip:
      'マスをクリックして配色を試すと、実際のメリヤス比率で模様がどう見えるか確認できます。SVGはmm実寸100%で印刷できます。',
    paintSummaryHeading: '記入済み配色カウント',
    paintSummarySub: '方眼紙上に塗り分けた目数のリアルタイム集計です。',
    emptyPaintNote: '白紙方眼紙モードです。サンプル模様やセルクリックで比率をプレビューできます。',
    colCode: '記号',
    colColor: '色名',
    colStitches: '目数',
    colShare: '割合',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  ko: {
    studioAria: '뜨개질 모눈종이 생성기',
    step1Gauge: '1. 게이지 (코·단 수)',
    unitModes: { swatch4in: '4인치 기준 (US)', swatch10cm: '10cm 기준' },
    yarnPresetLabel: '실 굵기 프리셋',
    yarnPresets: {
      lace: '레이스',
      fingering: '핑거링',
      sport: '스포츠',
      dk: 'DK (≈4:5)',
      worsted: '워스티드',
      bulky: '벌키',
      super_bulky: '슈퍼 벌키',
      square: '1:1 정사각',
    },
    stitchesLabel: '코 수 (가로)',
    rowsLabel: '단 수 (세로)',
    step2Paper: '2. 용지 및 배율',
    paperSizeLabel: '용지 크기',
    orientations: { portrait: '세로', landscape: '가로' },
    marginLabel: '여백 (mm)',
    scaleModeLabel: '격자 배율 모드',
    scaleModes: { true_scale: '100% 실제 크기', fit_count: '코·단 수 맞춤' },
    targetColsLabel: '차트 코 수',
    targetRowsLabel: '차트 단 수',
    step3ChartOptions: '3. 차트 스타일 및 번호',
    numberingLabel: '코·단 번호 방식',
    numberingModes: {
      flat: '평면뜨기 (겉/안)',
      round: '원형뜨기 (오른쪽)',
      top_left: '좌상단 기준',
      none: '없음 (빈 모눈)',
    },
    lineThemeLabel: '선 색상',
    lineThemes: { slate: '슬레이트', charcoal: '차콜', sage: '세이지', rose: '로즈' },
    majorIntervalLabel: '굵은 격자 간격',
    noMajorInterval: '끄기',
    showCenterLabel: '중심 기준선',
    showStitchGlyphLabel: '은은한 V코 가이드',
    showNotesHeaderLabel: '제목 및 게이지 헤더',
    projectTitleLabel: '도안 제목 (선택)',
    projectTitlePlaceholder: '예: 케이블 스웨터 앞판',
    step4Sketch: '4. 비율 미리보기 & 배색 메모',
    motifs: {
      blank: '빈 종이',
      heart: '하트',
      cable_diamond: '다이아몬드',
      fair_isle_star: '페어아일',
    },
    mirrorLabel: '좌우 대칭',
    eraserLabel: '지우개',
    clearBtn: '초기화',
    downloadSvg: '실제 크기 벡터 SVG 저장',
    downloadPng: (dpi) => `${dpi} DPI 인쇄용 PNG 저장`,
    downloadCsv: '게이지 명세 CSV 저장',
    copySummary: '게이지 요약 복사',
    copiedSummary: '✓ 복사됨',
    summaryGrid: '차트 격자',
    summaryCell: '한 코 크기 (가×세)',
    summaryRatio: '코:단 비율',
    summaryKnitSize: '실제 편물 크기',
    summaryExport: '인쇄 해상도',
    canvasAria: '직사각형 뜨개질 모눈종이 미리보기',
    canvasTip:
      '칸을 클릭해 실 색상을 칠해보면 실제 게이지 비율에서 무늬가 어떻게 보이는지 바로 확인할 수 있습니다. SVG는 100% mm 실측으로 인쇄됩니다.',
    paintSummaryHeading: '배색 코 수 요약',
    paintSummarySub: '모눈종이 위에 직접 칠한 색상의 실시간 코 수입니다.',
    emptyPaintNote: '빈 모눈종이 모드입니다. 위 예시 무늬를 누르거나 칸을 클릭해 비율을 확인해 보세요.',
    colCode: '코드',
    colColor: '색상',
    colStitches: '코 수',
    colShare: '비율',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  es: {
    studioAria: 'Generador de papel milimetrado para tejido',
    step1Gauge: '1. Muestra (puntos y vueltas)',
    unitModes: { swatch4in: 'Por 4" (US)', swatch10cm: 'Por 10 cm' },
    yarnPresetLabel: 'Grosor de lana',
    yarnPresets: {
      lace: 'Lace',
      fingering: 'Fingering',
      sport: 'Sport',
      dk: 'DK (≈4:5)',
      worsted: 'Worsted',
      bulky: 'Bulky',
      super_bulky: 'Super Bulky',
      square: '1:1 Cuadrado',
    },
    stitchesLabel: 'Puntos (ancho)',
    rowsLabel: 'Vueltas (alto)',
    step2Paper: '2. Papel y escala',
    paperSizeLabel: 'Tamaño de papel',
    orientations: { portrait: 'Vertical', landscape: 'Horizontal' },
    marginLabel: 'Margen (mm)',
    scaleModeLabel: 'Modo de escala',
    scaleModes: { true_scale: '100% Tamaño real', fit_count: 'Ajustar al gráfico' },
    targetColsLabel: 'Puntos del gráfico',
    targetRowsLabel: 'Vueltas del gráfico',
    step3ChartOptions: '3. Estilo y numeración',
    numberingLabel: 'Numeración de filas/puntos',
    numberingModes: {
      flat: 'Plano (LD/LR)',
      round: 'En circular',
      top_left: 'Arriba-izquierda',
      none: 'Sin números',
    },
    lineThemeLabel: 'Color de líneas',
    lineThemes: { slate: 'Pizarra', charcoal: 'Carbón', sage: 'Salvia', rose: 'Rosa' },
    majorIntervalLabel: 'Líneas gruesas',
    noMajorInterval: 'No',
    showCenterLabel: 'Líneas centrales',
    showStitchGlyphLabel: 'Guía sutil en V',
    showNotesHeaderLabel: 'Encabezado con título y muestra',
    projectTitleLabel: 'Título del proyecto (opcional)',
    projectTitlePlaceholder: 'ej. Delantero de jersey',
    step4Sketch: '4. Vista previa y boceto',
    motifs: {
      blank: 'Blanco',
      heart: 'Corazón',
      cable_diamond: 'Rombo',
      fair_isle_star: 'Fair Isle',
    },
    mirrorLabel: 'Espejo I/D',
    eraserLabel: 'Borrar',
    clearBtn: 'Limpiar',
    downloadSvg: 'Descargar SVG vectorial a escala',
    downloadPng: (dpi) => `Descargar PNG ${dpi} DPI`,
    downloadCsv: 'Descargar CSV',
    copySummary: 'Copiar muestra',
    copiedSummary: '✓ Copiado',
    summaryGrid: 'Cuadrícula',
    summaryCell: 'Celda (A×H)',
    summaryRatio: 'Proporción (p:v)',
    summaryKnitSize: 'Medida real tejida',
    summaryExport: 'Exportación',
    canvasAria: 'Vista previa de papel cuadriculado rectangular para tejer',
    canvasTip:
      'Haz clic en las celdas para probar colores y comprobar cómo se estira el motivo con tu muestra exacta. El SVG se imprime al 100% en milímetros.',
    paintSummaryHeading: 'Resumen de puntos pintados',
    paintSummarySub: 'Conteo automático por color de lana sobre tu cuadrícula.',
    emptyPaintNote: 'Modo hoja en blanco: pulsa una celda o elige un motivo arriba para probar las proporciones.',
    colCode: 'Código',
    colColor: 'Color',
    colStitches: 'Puntos',
    colShare: '%',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  'pt-BR': {
    studioAria: 'Gerador de papel quadriculado para tricô',
    step1Gauge: '1. Amostra (pontos e carreiras)',
    unitModes: { swatch4in: 'Por 4" (US)', swatch10cm: 'Por 10 cm' },
    yarnPresetLabel: 'Espessura do fio',
    yarnPresets: {
      lace: 'Lace',
      fingering: 'Fingering',
      sport: 'Sport',
      dk: 'DK (≈4:5)',
      worsted: 'Worsted',
      bulky: 'Bulky',
      super_bulky: 'Super Bulky',
      square: '1:1 Quadrado',
    },
    stitchesLabel: 'Pontos (largura)',
    rowsLabel: 'Carreiras (altura)',
    step2Paper: '2. Papel e escala',
    paperSizeLabel: 'Tamanho do papel',
    orientations: { portrait: 'Retrato', landscape: 'Paisagem' },
    marginLabel: 'Margem (mm)',
    scaleModeLabel: 'Modo de escala',
    scaleModes: { true_scale: '100% Tamanho real', fit_count: 'Ajustar gráfico' },
    targetColsLabel: 'Pontos do gráfico',
    targetRowsLabel: 'Carreiras do gráfico',
    step3ChartOptions: '3. Estilo e numeração',
    numberingLabel: 'Numeração de carreiras/pontos',
    numberingModes: {
      flat: 'Plano (LD/LA)',
      round: 'Circular',
      top_left: 'Topo-esquerda',
      none: 'Sem números',
    },
    lineThemeLabel: 'Cor das linhas',
    lineThemes: { slate: 'Ardósia', charcoal: 'Grafite', sage: 'Sálvia', rose: 'Rosé' },
    majorIntervalLabel: 'Linhas fortes',
    noMajorInterval: 'Off',
    showCenterLabel: 'Linhas centrais',
    showStitchGlyphLabel: 'Guia sutil em V',
    showNotesHeaderLabel: 'Cabeçalho de título e amostra',
    projectTitleLabel: 'Título do projeto (opcional)',
    projectTitlePlaceholder: 'ex. Frente de suéter',
    step4Sketch: '4. Prévia e rascunho',
    motifs: {
      blank: 'Em branco',
      heart: 'Coração',
      cable_diamond: 'Losango',
      fair_isle_star: 'Fair Isle',
    },
    mirrorLabel: 'Espelho E/D',
    eraserLabel: 'Apagar',
    clearBtn: 'Limpar',
    downloadSvg: 'Baixar SVG vetorial em escala real',
    downloadPng: (dpi) => `Baixar PNG ${dpi} DPI`,
    downloadCsv: 'Baixar CSV',
    copySummary: 'Copiar amostra',
    copiedSummary: '✓ Copiado',
    summaryGrid: 'Grade',
    summaryCell: 'Célula (L×A)',
    summaryRatio: 'Proporção (p:c)',
    summaryKnitSize: 'Tamanho real tricotado',
    summaryExport: 'Exportação',
    canvasAria: 'Prévia de papel quadriculado retangular para tricô',
    canvasTip:
      'Clique em qualquer célula para rabiscar cores e ver como o motivo fica na proporção real da sua amostra. O SVG imprime em 100% milímetros reais.',
    paintSummaryHeading: 'Resumo de pontos pintados',
    paintSummarySub: 'Contagem em tempo real por cor de fio na sua grade.',
    emptyPaintNote: 'Modo folha em branco: clique em qualquer célula ou escolha um motivo acima para testar proporções.',
    colCode: 'Código',
    colColor: 'Cor',
    colStitches: 'Pontos',
    colShare: '%',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  de: {
    studioAria: 'Strick-Millimeterpapier-Generator',
    step1Gauge: '1. Maschenprobe (Maschen & Reihen)',
    unitModes: { swatch4in: 'Auf 4" (US)', swatch10cm: 'Auf 10 cm' },
    yarnPresetLabel: 'Garnstärke-Vorlage',
    yarnPresets: {
      lace: 'Lace',
      fingering: 'Fingering',
      sport: 'Sport',
      dk: 'DK (≈4:5)',
      worsted: 'Worsted',
      bulky: 'Bulky',
      super_bulky: 'Super Bulky',
      square: '1:1 Quadrat',
    },
    stitchesLabel: 'Maschen (Breite)',
    rowsLabel: 'Reihen (Höhe)',
    step2Paper: '2. Papier & Maßstab',
    paperSizeLabel: 'Papierformat',
    orientations: { portrait: 'Hochformat', landscape: 'Querformat' },
    marginLabel: 'Rand (mm)',
    scaleModeLabel: 'Skalierung',
    scaleModes: { true_scale: '100 % Originalgröße', fit_count: 'Muster einpassen' },
    targetColsLabel: 'Muster-Maschen',
    targetRowsLabel: 'Muster-Reihen',
    step3ChartOptions: '3. Stil & Nummerierung',
    numberingLabel: 'Reihen-/Maschennummern',
    numberingModes: {
      flat: 'Flach (Hin/Rück)',
      round: 'In Runden',
      top_left: 'Oben-links',
      none: 'Keine Zahlen',
    },
    lineThemeLabel: 'Linienfarbe',
    lineThemes: { slate: 'Schiefer', charcoal: 'Anthrazit', sage: 'Salbei', rose: 'Rosé' },
    majorIntervalLabel: 'Starke Linien',
    noMajorInterval: 'Aus',
    showCenterLabel: 'Mittellinien',
    showStitchGlyphLabel: 'Dezente V-Hilfe',
    showNotesHeaderLabel: 'Titel- & Probenkopf',
    projectTitleLabel: 'Projekttitel (optional)',
    projectTitlePlaceholder: 'z. B. Pullover-Vorderteil',
    step4Sketch: '4. Vorschau & Skizze',
    motifs: {
      blank: 'Leer',
      heart: 'Herz',
      cable_diamond: 'Raute',
      fair_isle_star: 'Fair Isle',
    },
    mirrorLabel: 'L/R spiegeln',
    eraserLabel: 'Radierer',
    clearBtn: 'Leeren',
    downloadSvg: 'Maßstabsgetreues SVG laden',
    downloadPng: (dpi) => `PNG ${dpi} DPI laden`,
    downloadCsv: 'CSV laden',
    copySummary: 'Probe kopieren',
    copiedSummary: '✓ Kopiert',
    summaryGrid: 'Raster',
    summaryCell: 'Zelle (B×H)',
    summaryRatio: 'Verhältnis (M:R)',
    summaryKnitSize: 'Gestrickte Größe',
    summaryExport: 'Export',
    canvasAria: 'Rechteckige Strick-Millimeterpapier-Vorschau',
    canvasTip:
      'Klicke auf beliebige Kästchen, um Farben zu skizzieren und dein Motiv im echten Maschenproben-Verhältnis zu prüfen. SVG druckt exakt in Millimetern.',
    paintSummaryHeading: 'Übersicht gemalter Maschen',
    paintSummarySub: 'Live-Zählung pro Garnfarbe in deinem Muster.',
    emptyPaintNote: 'Leeres Blatt: Klicke auf Kästchen oder wähle oben ein Motiv zum Testen der Proportionen.',
    colCode: 'Code',
    colColor: 'Farbe',
    colStitches: 'Maschen',
    colShare: '%',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
  fr: {
    studioAria: 'Générateur de papier quadrillé pour tricot',
    step1Gauge: '1. Échantillon (mailles & rangs)',
    unitModes: { swatch4in: 'Pour 4" (US)', swatch10cm: 'Pour 10 cm' },
    yarnPresetLabel: 'Épaisseur de fil',
    yarnPresets: {
      lace: 'Dentelle (Lace)',
      fingering: 'Fingering',
      sport: 'Sport',
      dk: 'DK (≈4:5)',
      worsted: 'Worsted',
      bulky: 'Bulky',
      super_bulky: 'Super Bulky',
      square: '1:1 Carré',
    },
    stitchesLabel: 'Mailles (largeur)',
    rowsLabel: 'Rangs (hauteur)',
    step2Paper: '2. Papier & échelle',
    paperSizeLabel: 'Format papier',
    orientations: { portrait: 'Portrait', landscape: 'Paysage' },
    marginLabel: 'Marge (mm)',
    scaleModeLabel: 'Mode d’échelle',
    scaleModes: { true_scale: '100 % Taille réelle', fit_count: 'Ajuster la grille' },
    targetColsLabel: 'Mailles de grille',
    targetRowsLabel: 'Rangs de grille',
    step3ChartOptions: '3. Style & numérotation',
    numberingLabel: 'Numérotation rangs/mailles',
    numberingModes: {
      flat: 'À plat (End/Env)',
      round: 'En rond',
      top_left: 'Haut-gauche',
      none: 'Sans numéros',
    },
    lineThemeLabel: 'Couleur des lignes',
    lineThemes: { slate: 'Ardoise', charcoal: 'Anthracite', sage: 'Sauge', rose: 'Rosé' },
    majorIntervalLabel: 'Lignes fortes',
    noMajorInterval: 'Off',
    showCenterLabel: 'Axes centraux',
    showStitchGlyphLabel: 'Repère V discret',
    showNotesHeaderLabel: 'En-tête titre & échantillon',
    projectTitleLabel: 'Titre du projet (optionnel)',
    projectTitlePlaceholder: 'ex. Devant de pull',
    step4Sketch: '4. Aperçu & esquisse',
    motifs: {
      blank: 'Vierge',
      heart: 'Cœur',
      cable_diamond: 'Losange',
      fair_isle_star: 'Jacquard',
    },
    mirrorLabel: 'Miroir G/D',
    eraserLabel: 'Gomme',
    clearBtn: 'Effacer',
    downloadSvg: 'Télécharger SVG vectoriel taille réelle',
    downloadPng: (dpi) => `Télécharger PNG ${dpi} DPI`,
    downloadCsv: 'Télécharger CSV',
    copySummary: 'Copier échantillon',
    copiedSummary: '✓ Copié',
    summaryGrid: 'Grille',
    summaryCell: 'Case (L×H)',
    summaryRatio: 'Ratio (m:r)',
    summaryKnitSize: 'Taille tricotée réelle',
    summaryExport: 'Export',
    canvasAria: 'Aperçu de papier quadrillé rectangulaire pour tricot',
    canvasTip:
      'Cliquez sur n’importe quelle case pour esquisser des couleurs et tester le rendu selon les proportions réelles de votre échantillon. Le SVG s’imprime à l’échelle exacte en mm.',
    paintSummaryHeading: 'Résumé des mailles peintes',
    paintSummarySub: 'Décompte en direct par couleur de fil sur votre grille.',
    emptyPaintNote: 'Mode feuille vierge : cliquez sur une case ou choisissez un motif ci-dessus pour tester les proportions.',
    colCode: 'Code',
    colColor: 'Couleur',
    colStitches: 'Mailles',
    colShare: '%',
    unit4inShort: '4 in',
    unit10cmShort: '10 cm',
  },
};

export function KnittingGraphPaperStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = KNITTING_COPY[locale] ?? KNITTING_COPY.en;

  const [unitMode, setUnitMode] = useState<GaugeUnitMode>('swatch10cm');
  const [yarnPreset, setYarnPreset] = useState<YarnWeightPresetId>('dk');
  const [stitchesPerSwatch, setStitchesPerSwatch] = useState(22);
  const [rowsPerSwatch, setRowsPerSwatch] = useState(28);
  const [paperSize, setPaperSize] = useState<PaperSizeId>('letter');
  const [orientation, setOrientation] = useState<PaperOrientation>('portrait');
  const [marginMm, setMarginMm] = useState(12.7);
  const [scaleMode, setScaleMode] = useState<ScaleMode>('true_scale');
  const [targetColumns, setTargetColumns] = useState(36);
  const [targetRows, setTargetRows] = useState(44);
  const [numberingMode, setNumberingMode] = useState<NumberingMode>('flat');
  const [lineTheme, setLineTheme] = useState<LineThemeId>('slate');
  const [majorInterval, setMajorInterval] = useState(5);
  const [showCenterLines, setShowCenterLines] = useState(true);
  const [showStitchGlyph, setShowStitchGlyph] = useState(false);
  const [showNotesHeader, setShowNotesHeader] = useState(true);
  const [projectTitle, setProjectTitle] = useState('');
  const [motif, setMotif] = useState<KnittingMotifId>('blank');
  const [brushIndex, setBrushIndex] = useState(2); // Terracotta default
  const [mirrorLR, setMirrorLR] = useState(true);
  const [copied, setCopied] = useState(false);

  const layout = useMemo(
    () =>
      computeKnittingLayout({
        unitMode,
        stitchesPerSwatch,
        rowsPerSwatch,
        paperSize,
        orientation,
        marginMm,
        scaleMode,
        targetColumns,
        targetRows,
        numberingMode,
        showNotesHeader,
      }),
    [
      unitMode,
      stitchesPerSwatch,
      rowsPerSwatch,
      paperSize,
      orientation,
      marginMm,
      scaleMode,
      targetColumns,
      targetRows,
      numberingMode,
      showNotesHeader,
    ],
  );

  const generationKey = `${motif}:${layout.columns}x${layout.rows}`;
  const [edits, setEdits] = useState<{ key: string; cells: Map<number, number> }>({
    key: '',
    cells: new Map(),
  });

  const cells = useMemo<Int8Array>(() => {
    const base = buildStarterMotif(motif, layout.columns, layout.rows);
    if (edits.key !== generationKey || edits.cells.size === 0) return base;
    const merged = new Int8Array(base);
    edits.cells.forEach((val, idx) => {
      if (idx >= 0 && idx < merged.length) merged[idx] = val;
    });
    return merged;
  }, [motif, layout.columns, layout.rows, edits, generationKey]);

  const paintSummary = useMemo(() => summarizePaintedCells(cells), [cells]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawSheetToCanvas = (
    canvas: HTMLCanvasElement,
    pxPerMm: number,
  ) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = Math.round(layout.paperWidthMm * pxPerMm);
    canvas.height = Math.round(layout.paperHeightMm * pxPerMm);

    const theme = LINE_THEMES[lineTheme];
    const swatchUnit = unitMode === 'swatch4in' ? copy.unit4inShort : copy.unit10cmShort;
    const titleText =
      projectTitle.trim() ||
      `Pixvael Knitting Graph Paper · ${stitchesPerSwatch} sts × ${rowsPerSwatch} rows / ${swatchUnit}`;

    // Paper white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header
    if (showNotesHeader) {
      const hy = (layout.marginMm + 5) * pxPerMm;
      ctx.fillStyle = theme.text;
      ctx.font = `700 ${Math.max(9, Math.round(3.6 * pxPerMm))}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(titleText, layout.marginMm * pxPerMm, hy);

      const meta = `Gauge: ${stitchesPerSwatch} sts × ${rowsPerSwatch} rows / ${swatchUnit}  |  Ratio ${layout.stitchToRowLabel}  |  ${layout.columns}×${layout.rows} (${layout.actualKnitWidthCm}×${layout.actualKnitHeightCm} cm)  |  Scale ${layout.scaleFactorPercent}%`;
      ctx.fillStyle = theme.major;
      ctx.font = `${Math.max(7, Math.round(2.35 * pxPerMm))}px ui-monospace, monospace`;
      ctx.fillText(meta, layout.marginMm * pxPerMm, hy + 4.4 * pxPerMm);

      ctx.strokeStyle = theme.minor;
      ctx.lineWidth = Math.max(0.5, 0.25 * pxPerMm);
      ctx.beginPath();
      ctx.moveTo(layout.marginMm * pxPerMm, hy + 6.4 * pxPerMm);
      ctx.lineTo((layout.paperWidthMm - layout.marginMm) * pxPerMm, hy + 6.4 * pxPerMm);
      ctx.stroke();
    }

    const gx = layout.gridXmm * pxPerMm;
    const gy = layout.gridYmm * pxPerMm;
    const gw = layout.gridWidthMm * pxPerMm;
    const gh = layout.gridHeightMm * pxPerMm;
    const cw = layout.cellWidthMm * pxPerMm;
    const ch = layout.cellHeightMm * pxPerMm;

    // Painted cells + optional subtle V-stitch overlay
    for (let y = 0; y < layout.rows; y++) {
      for (let x = 0; x < layout.columns; x++) {
        const val = cells[y * layout.columns + x];
        if (val >= 0 && val < YARN_SWATCHES.length) {
          ctx.fillStyle = YARN_SWATCHES[val].hex;
          ctx.fillRect(gx + x * cw, gy + y * ch, cw, ch);
        }
        if (showStitchGlyph && layout.cellWidthMm >= 2.6 && layout.cellHeightMm >= 2.0) {
          const cx = gx + (x + 0.5) * cw;
          const cyTop = gy + y * ch + ch * 0.25;
          const cyBot = gy + y * ch + ch * 0.78;
          const dx = cw * 0.24;
          ctx.save();
          ctx.globalAlpha = 0.3;
          ctx.strokeStyle = theme.minor;
          ctx.lineWidth = Math.max(0.5, 0.14 * pxPerMm);
          ctx.beginPath();
          ctx.moveTo(cx - dx, cyTop);
          ctx.lineTo(cx, cyBot);
          ctx.lineTo(cx + dx, cyTop);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Minor gridlines
    ctx.strokeStyle = theme.minor;
    ctx.lineWidth = Math.max(0.5, 0.15 * pxPerMm);
    for (let x = 0; x <= layout.columns; x++) {
      ctx.beginPath();
      ctx.moveTo(gx + x * cw, gy);
      ctx.lineTo(gx + x * cw, gy + gh);
      ctx.stroke();
    }
    for (let y = 0; y <= layout.rows; y++) {
      ctx.beginPath();
      ctx.moveTo(gx, gy + y * ch);
      ctx.lineTo(gx + gw, gy + y * ch);
      ctx.stroke();
    }

    // Major interval lines counted from knitting origin
    if (majorInterval > 0) {
      ctx.strokeStyle = theme.major;
      ctx.lineWidth = Math.max(1, 0.35 * pxPerMm);
      for (let x = 0; x <= layout.columns; x++) {
        const countFromOrigin = numberingMode === 'top_left' ? x : layout.columns - x;
        if (countFromOrigin > 0 && countFromOrigin < layout.columns && countFromOrigin % majorInterval === 0) {
          ctx.beginPath();
          ctx.moveTo(gx + x * cw, gy);
          ctx.lineTo(gx + x * cw, gy + gh);
          ctx.stroke();
        }
      }
      for (let y = 0; y <= layout.rows; y++) {
        const countFromOrigin = numberingMode === 'top_left' ? y : layout.rows - y;
        if (countFromOrigin > 0 && countFromOrigin < layout.rows && countFromOrigin % majorInterval === 0) {
          ctx.beginPath();
          ctx.moveTo(gx, gy + y * ch);
          ctx.lineTo(gx + gw, gy + y * ch);
          ctx.stroke();
        }
      }
    }

    // Center fold crosshairs
    if (showCenterLines) {
      ctx.save();
      ctx.strokeStyle = theme.center;
      ctx.lineWidth = Math.max(1, 0.38 * pxPerMm);
      ctx.setLineDash([1.4 * pxPerMm, 1.0 * pxPerMm]);
      ctx.beginPath();
      ctx.moveTo(gx + gw / 2, gy);
      ctx.lineTo(gx + gw / 2, gy + gh);
      ctx.moveTo(gx, gy + gh / 2);
      ctx.lineTo(gx + gw, gy + gh / 2);
      ctx.stroke();
      ctx.restore();
    }

    // Outer border
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = Math.max(1.2, 0.45 * pxPerMm);
    ctx.strokeRect(gx, gy, gw, gh);

    // Axis numbering
    if (numberingMode !== 'none') {
      const fontPx = Math.max(6, Math.round(Math.max(1.5, Math.min(2.4, layout.cellHeightMm * 0.56)) * pxPerMm));
      const stepX = layout.columns > 55 ? 5 : majorInterval > 0 ? Math.min(5, majorInterval) : 1;
      const stepY = layout.rows > 65 ? 5 : 1;

      ctx.fillStyle = theme.text;
      ctx.font = `${fontPx}px ui-monospace, monospace`;
      ctx.textBaseline = 'middle';

      for (let y = 0; y < layout.rows; y++) {
        const rowInfo = getRowLabelForDisplay(y, layout.rows, numberingMode);
        if (stepY > 1 && rowInfo.num % stepY !== 0 && rowInfo.num !== 1 && rowInfo.num !== layout.rows) {
          continue;
        }
        const cy = gy + (y + 0.5) * ch;
        if (rowInfo.side === 'right') {
          ctx.textAlign = 'left';
          ctx.fillText(String(rowInfo.num), gx + gw + 1.3 * pxPerMm, cy);
        } else if (rowInfo.side === 'left') {
          ctx.textAlign = 'right';
          ctx.fillText(String(rowInfo.num), gx - 1.3 * pxPerMm, cy);
        }
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (let x = 0; x < layout.columns; x++) {
        const colNum = getColLabelForDisplay(x, layout.columns, numberingMode);
        if (stepX > 1 && colNum % stepX !== 0 && colNum !== 1 && colNum !== layout.columns) {
          continue;
        }
        ctx.fillText(String(colNum), gx + (x + 0.5) * cw, gy + gh + 1.1 * pxPerMm);
      }
    }

    // Bottom 1-inch & 5 cm calibration bars
    const ry = (layout.paperHeightMm - layout.marginMm - 6.2) * pxPerMm;
    const rx = layout.marginMm * pxPerMm;
    const barH = 2.6 * pxPerMm;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = Math.max(0.8, 0.3 * pxPerMm);
    ctx.strokeRect(rx, ry, INCH_MM * pxPerMm, barH);
    ctx.beginPath();
    ctx.moveTo(rx + (INCH_MM / 2) * pxPerMm, ry);
    ctx.lineTo(rx + (INCH_MM / 2) * pxPerMm, ry + barH);
    ctx.stroke();

    ctx.fillStyle = theme.text;
    ctx.font = `${Math.max(6, Math.round(2.2 * pxPerMm))}px ui-monospace, monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('1 in (25.4 mm)', rx + (INCH_MM + 1.6) * pxPerMm, ry + barH / 2);

    const rx5 = layout.marginMm + 60;
    if (rx5 + 58 < layout.paperWidthMm - layout.marginMm) {
      ctx.strokeRect(rx5 * pxPerMm, ry, 50 * pxPerMm, barH);
      for (let cm = 1; cm < 5; cm++) {
        ctx.beginPath();
        ctx.moveTo((rx5 + cm * 10) * pxPerMm, ry);
        ctx.lineTo((rx5 + cm * 10) * pxPerMm, ry + barH);
        ctx.stroke();
      }
      ctx.fillText('5 cm', (rx5 + 51.6) * pxPerMm, ry + barH / 2);
    }

    ctx.fillStyle = theme.minor;
    ctx.textAlign = 'right';
    ctx.fillText(
      'print at 100% scale',
      (layout.paperWidthMm - layout.marginMm) * pxPerMm,
      ry + barH / 2,
    );
  };

  // Interactive preview render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const previewPxPerMm = orientation === 'portrait' ? 3.2 : 2.6;
    drawSheetToCanvas(canvas, previewPxPerMm);
  });

  const handleYarnPreset = (id: YarnWeightPresetId) => {
    setYarnPreset(id);
    const preset = YARN_WEIGHT_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    if (unitMode === 'swatch4in') {
      setStitchesPerSwatch(preset.stitchesPer4In);
      setRowsPerSwatch(preset.rowsPer4In);
    } else {
      setStitchesPerSwatch(preset.stitchesPer10Cm);
      setRowsPerSwatch(preset.rowsPer10Cm);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mmX = ((e.clientX - rect.left) / rect.width) * layout.paperWidthMm;
    const mmY = ((e.clientY - rect.top) / rect.height) * layout.paperHeightMm;
    const gx = Math.floor((mmX - layout.gridXmm) / layout.cellWidthMm);
    const gy = Math.floor((mmY - layout.gridYmm) / layout.cellHeightMm);
    if (gx < 0 || gx >= layout.columns || gy < 0 || gy >= layout.rows) return;

    setEdits((prev) => {
      const next = prev.key === generationKey ? new Map(prev.cells) : new Map<number, number>();
      next.set(gy * layout.columns + gx, brushIndex);
      if (mirrorLR) {
        const mx = layout.columns - 1 - gx;
        next.set(gy * layout.columns + mx, brushIndex);
      }
      return { key: generationKey, cells: next };
    });
  };

  const handleDownloadSvg = () => {
    const svg = buildKnittingSvg({
      layout,
      unitMode,
      stitchesPerSwatch,
      rowsPerSwatch,
      majorInterval,
      showCenterLines,
      showStitchGlyph,
      showNotesHeader,
      projectTitle,
      lineTheme,
      numberingMode,
      cells,
    });
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pixvael-knitting-graph-${stitchesPerSwatch}x${rowsPerSwatch}-${paperSize}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const out = document.createElement('canvas');
    const exportPxPerMm = layout.exportDpi / INCH_MM;
    drawSheetToCanvas(out, exportPxPerMm);
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `pixvael-knitting-graph-${stitchesPerSwatch}x${rowsPerSwatch}-${paperSize}-${layout.exportDpi}dpi.png`;
    a.click();
  };

  const handleDownloadCsv = () => {
    const csv = buildKnittingCsv({
      layout,
      unitMode,
      stitchesPerSwatch,
      rowsPerSwatch,
      projectTitle,
      cells,
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pixvael-knitting-gauge-${stitchesPerSwatch}x${rowsPerSwatch}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    const unit = unitMode === 'swatch4in' ? '4 in' : '10 cm';
    const text = [
      projectTitle.trim() || 'Knitting Graph Paper Spec',
      `Gauge: ${stitchesPerSwatch} sts × ${rowsPerSwatch} rows per ${unit}`,
      `Ratio (sts:rows): ${layout.stitchToRowLabel} (cell ${layout.trueCellWidthMm}×${layout.trueCellHeightMm} mm)`,
      `Paper: ${PAPER_SIZES[paperSize].label} ${orientation} · Scale ${layout.scaleFactorPercent}%`,
      `Grid: ${layout.columns} sts × ${layout.rows} rows (${layout.actualKnitWidthCm}×${layout.actualKnitHeightCm} cm / ${layout.actualKnitWidthIn}×${layout.actualKnitHeightIn} in)`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section aria-label={copy.studioAria} className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
        {/* Controls panel */}
        <div className="space-y-5 rounded-xl border border-st-line bg-st-surface p-5">
          {/* 1. Gauge */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.step1Gauge}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['swatch10cm', 'swatch4in'] as GaugeUnitMode[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnitMode(u)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    unitMode === u
                      ? 'border-st-accent bg-st-accent text-white'
                      : 'border-st-line bg-st-sunken text-st-ink hover:bg-st-surface'
                  }`}
                >
                  {copy.unitModes[u]}
                </button>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-xs text-st-ink-2">{copy.yarnPresetLabel}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {YARN_WEIGHT_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleYarnPreset(p.id)}
                    className={`rounded border px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
                      yarnPreset === p.id
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.yarnPresets[p.id]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs text-st-ink-2">
                {copy.stitchesLabel}
                <input
                  type="number"
                  min={4}
                  max={80}
                  step={0.5}
                  value={stitchesPerSwatch}
                  onChange={(e) => setStitchesPerSwatch(clampGaugeValue(Number(e.target.value)))}
                  className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                />
              </label>
              <label className="text-xs text-st-ink-2">
                {copy.rowsLabel}
                <input
                  type="number"
                  min={4}
                  max={80}
                  step={0.5}
                  value={rowsPerSwatch}
                  onChange={(e) => setRowsPerSwatch(clampGaugeValue(Number(e.target.value)))}
                  className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                />
              </label>
            </div>
          </div>

          {/* 2. Paper & Scale */}
          <div className="space-y-3 border-t border-st-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.step2Paper}
            </p>
            <div>
              <p className="mb-1.5 text-xs text-st-ink-2">{copy.paperSizeLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['letter', 'a4', 'a3', 'tabloid'] as PaperSizeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaperSize(id)}
                    className={`rounded border px-2 py-1.5 text-xs font-mono transition-colors ${
                      paperSize === id
                        ? 'border-st-accent bg-st-accent/15 font-semibold text-st-ink'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {PAPER_SIZES[id].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['portrait', 'landscape'] as PaperOrientation[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOrientation(o)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    orientation === o
                      ? 'border-st-ink bg-st-ink text-white'
                      : 'border-st-line bg-st-sunken text-st-ink hover:bg-st-surface'
                  }`}
                >
                  {copy.orientations[o]}
                </button>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-xs text-st-ink-2">{copy.scaleModeLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['true_scale', 'fit_count'] as ScaleMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setScaleMode(m)}
                    className={`rounded border px-2 py-1.5 text-xs font-medium transition-colors ${
                      scaleMode === m
                        ? 'border-st-accent bg-st-accent/15 font-semibold text-st-ink'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.scaleModes[m]}
                  </button>
                ))}
              </div>
            </div>

            {scaleMode === 'fit_count' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs text-st-ink-2">
                  {copy.targetColsLabel}
                  <input
                    type="number"
                    min={6}
                    max={120}
                    value={targetColumns}
                    onChange={(e) => setTargetColumns(clampChartCount(Number(e.target.value), 36))}
                    className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                  />
                </label>
                <label className="text-xs text-st-ink-2">
                  {copy.targetRowsLabel}
                  <input
                    type="number"
                    min={6}
                    max={120}
                    value={targetRows}
                    onChange={(e) => setTargetRows(clampChartCount(Number(e.target.value), 44))}
                    className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2 py-1.5 font-mono text-xs text-st-ink"
                  />
                </label>
              </div>
            )}

            <label className="block text-xs text-st-ink-2">
              <span className="flex justify-between font-medium text-st-ink">
                <span>{copy.marginLabel}</span>
                <span className="font-mono">{marginMm} mm</span>
              </span>
              <input
                type="range"
                min={6}
                max={25}
                step={0.5}
                value={marginMm}
                onChange={(e) => setMarginMm(clampMarginMm(Number(e.target.value)))}
                className="mt-1 w-full"
              />
            </label>
          </div>

          {/* 3. Style & Numbering */}
          <div className="space-y-3 border-t border-st-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
              {copy.step3ChartOptions}
            </p>
            <div>
              <p className="mb-1.5 text-xs text-st-ink-2">{copy.numberingLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['flat', 'round', 'top_left', 'none'] as NumberingMode[]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNumberingMode(n)}
                    className={`rounded border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                      numberingMode === n
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.numberingModes[n]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="mb-1 text-xs text-st-ink-2">{copy.lineThemeLabel}</p>
                <div className="flex gap-1.5">
                  {(['slate', 'charcoal', 'sage', 'rose'] as LineThemeId[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      title={copy.lineThemes[t]}
                      onClick={() => setLineTheme(t)}
                      style={{ backgroundColor: LINE_THEMES[t].major }}
                      className={`h-6 w-6 rounded-full border transition-transform ${
                        lineTheme === t
                          ? 'scale-110 ring-2 ring-st-accent ring-offset-1'
                          : 'border-white/50 hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs text-st-ink-2">{copy.majorIntervalLabel}</p>
                <div className="flex gap-1">
                  {[0, 5, 10].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMajorInterval(v)}
                      className={`flex-1 rounded border px-1.5 py-1 text-[11px] font-mono ${
                        majorInterval === v
                          ? 'border-st-accent bg-st-accent/15 font-semibold text-st-ink'
                          : 'border-st-line bg-st-sunken text-st-ink-2'
                      }`}
                    >
                      {v === 0 ? copy.noMajorInterval : `${v}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs text-st-ink">
                <input
                  type="checkbox"
                  checked={showCenterLines}
                  onChange={(e) => setShowCenterLines(e.target.checked)}
                />
                {copy.showCenterLabel}
              </label>
              <label className="flex items-center gap-2 text-xs text-st-ink">
                <input
                  type="checkbox"
                  checked={showStitchGlyph}
                  onChange={(e) => setShowStitchGlyph(e.target.checked)}
                />
                {copy.showStitchGlyphLabel}
              </label>
              <label className="flex items-center gap-2 text-xs text-st-ink">
                <input
                  type="checkbox"
                  checked={showNotesHeader}
                  onChange={(e) => setShowNotesHeader(e.target.checked)}
                />
                {copy.showNotesHeaderLabel}
              </label>
            </div>

            {showNotesHeader && (
              <label className="block text-xs text-st-ink-2">
                {copy.projectTitleLabel}
                <input
                  type="text"
                  maxLength={60}
                  value={projectTitle}
                  placeholder={copy.projectTitlePlaceholder}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="mt-1 w-full rounded border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink"
                />
              </label>
            )}
          </div>

          {/* 4. Sketch & motif preview */}
          <div className="space-y-2.5 border-t border-st-line pt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-st-ink-2">
                {copy.step4Sketch}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMotif('blank');
                  setEdits({ key: '', cells: new Map() });
                }}
                className="rounded border border-st-line bg-st-sunken px-2 py-0.5 text-[11px] text-st-ink-2 hover:text-st-ink"
              >
                {copy.clearBtn}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(['blank', 'heart', 'cable_diamond', 'fair_isle_star'] as KnittingMotifId[]).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setMotif(id);
                      setEdits({ key: '', cells: new Map() });
                    }}
                    className={`rounded border px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
                      motif === id
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.motifs[id]}
                  </button>
                ),
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setBrushIndex(-1)}
                className={`rounded border px-2 py-1 text-[11px] ${
                  brushIndex === -1
                    ? 'border-st-ink bg-st-ink text-white'
                    : 'border-st-line bg-st-sunken text-st-ink-2'
                }`}
              >
                {copy.eraserLabel}
              </button>
              {YARN_SWATCHES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  title={`${s.code} ${s.label}`}
                  onClick={() => setBrushIndex(idx)}
                  style={{ backgroundColor: s.hex }}
                  className={`h-6 w-6 rounded border transition-transform ${
                    brushIndex === idx
                      ? 'scale-110 border-st-accent ring-2 ring-st-accent'
                      : 'border-st-line hover:scale-105'
                  }`}
                />
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs text-st-ink">
              <input
                type="checkbox"
                checked={mirrorLR}
                onChange={(e) => setMirrorLR(e.target.checked)}
              />
              {copy.mirrorLabel}
            </label>
          </div>

          {/* Export actions */}
          <div className="space-y-2 border-t border-st-line pt-4">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="w-full rounded-lg bg-st-accent px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              {copy.downloadSvg}
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full rounded-lg border border-st-ink bg-st-ink px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              {copy.downloadPng(layout.exportDpi)}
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
                onClick={handleCopySummary}
                className="rounded-lg border border-st-line bg-st-sunken px-3 py-2 text-xs font-medium text-st-ink hover:bg-st-surface"
              >
                {copied ? copy.copiedSummary : copy.copySummary}
              </button>
            </div>
          </div>
        </div>

        {/* Preview & summary */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryGrid}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {layout.columns}×{layout.rows}
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">
                {layout.columns * layout.rows} sts
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryCell}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {layout.trueCellWidthMm}×{layout.trueCellHeightMm} mm
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryRatio}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {layout.stitchToRowLabel}
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">
                W:H {layout.widthToHeightRatio}:1
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryKnitSize}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {layout.actualKnitWidthCm}×{layout.actualKnitHeightCm} cm
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">
                {layout.actualKnitWidthIn}×{layout.actualKnitHeightIn} in
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3">
              <p className="text-[11px] text-st-ink-2">{copy.summaryExport}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {layout.scaleFactorPercent}% · {layout.exportDpi} DPI
              </p>
              <p className="font-mono text-[11px] text-st-ink-2">{PAPER_SIZES[paperSize].id.toUpperCase()}</p>
            </div>
          </div>

          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="flex max-h-[680px] items-center justify-center overflow-auto rounded-lg bg-st-sunken p-4">
              <canvas
                ref={canvasRef}
                aria-label={copy.canvasAria}
                onClick={handleCanvasClick}
                className="max-w-full cursor-crosshair rounded border border-st-line bg-white shadow-md"
              />
            </div>
            <p className="mt-2.5 text-xs text-st-ink-2">{copy.canvasTip}</p>
          </div>

          <div className="rounded-xl border border-st-line bg-st-surface p-5">
            <div className="mb-3">
              <h2 className="text-base font-semibold text-st-ink">{copy.paintSummaryHeading}</h2>
              <p className="text-xs text-st-ink-2">{copy.paintSummarySub}</p>
            </div>
            {paintSummary.filledCount === 0 ? (
              <p className="text-xs text-st-ink-2">{copy.emptyPaintNote}</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-st-line text-[11px] uppercase text-st-ink-2">
                  <tr>
                    <th className="py-2 pr-2">{copy.colCode}</th>
                    <th className="py-2 pr-2">{copy.colColor}</th>
                    <th className="py-2 pr-2 text-right">{copy.colStitches}</th>
                    <th className="py-2 text-right">{copy.colShare}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-st-line/60">
                  {paintSummary.bySwatch.map((item) => (
                    <tr
                      key={item.swatch.id}
                      onClick={() => setBrushIndex(item.index)}
                      className="cursor-pointer transition-colors hover:bg-st-sunken"
                    >
                      <td className="py-1.5 pr-2 font-mono font-semibold text-st-ink">
                        <span
                          style={{ backgroundColor: item.swatch.hex }}
                          className="mr-2 inline-block h-3.5 w-3.5 rounded border border-st-line align-middle"
                        />
                        {item.swatch.code}
                      </td>
                      <td className="py-1.5 pr-2 text-st-ink-2">{item.swatch.label}</td>
                      <td className="py-1.5 pr-2 text-right font-mono text-st-ink">
                        {item.count}
                      </td>
                      <td className="py-1.5 text-right font-mono text-st-ink-2">
                        {item.percent}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
