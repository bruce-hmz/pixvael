'use client';

import { useMemo, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  MINECRAFT_CIRCLE_BLOCKS,
  buildCircleBlueprintCsv,
  clampDimension,
  generateCircleBlueprint,
  type CircleFillMode,
  type MinecraftShape,
} from '@/lib/minecraft-circle';

type CircleStudioCopy = {
  studioAria: string;
  shapeLabel: string;
  shapes: Record<MinecraftShape, string>;
  dimensionsLabel: string;
  diameterLabel: string;
  widthLabel: string;
  heightLabel: string;
  fillModeLabel: string;
  fillModes: Record<CircleFillMode, string>;
  thicknessLabel: string;
  blockLabel: string;
  optionsLabel: string;
  showCenterLabel: string;
  showGridNumbersLabel: string;
  highlightQuadrantLabel: string;
  showGhostLayerLabel: string;
  layerControlLabel: string;
  prevLayer: string;
  nextLayer: string;
  layerOf: string;
  downloadPng: string;
  downloadCsv: string;
  copySegments: string;
  copiedSegments: string;
  summaryTotalBlocks: string;
  summaryLayerBlocks: string;
  summaryStacks: string;
  summaryCenter: string;
  oddCenter: string;
  evenCenter: string;
  mixedCenter: string;
  stacksFormat: (stacks: number, rem: number) => string;
  segmentHeading: string;
  segmentHint: string;
  hoverCoord: string;
  canvasAria: string;
  layerTableHeading: string;
  colLayer: string;
  colBlocks: string;
  colStacks: string;
  colSegments: string;
  jumpToLayer: string;
};

const CIRCLE_COPY: Record<Locale, CircleStudioCopy> = {
  en: {
    studioAria: 'Minecraft circle and sphere generator studio',
    shapeLabel: '1. Blueprint shape',
    shapes: {
      circle: 'Circle (2D)',
      ellipse: 'Oval / Ellipse (2D)',
      sphere: 'Sphere (3D Layers)',
      dome: 'Dome (3D)',
    },
    dimensionsLabel: '2. Size (3–64 blocks)',
    diameterLabel: 'Diameter (blocks)',
    widthLabel: 'Width (X)',
    heightLabel: 'Depth (Z)',
    fillModeLabel: '3. Wall & fill style',
    fillModes: {
      thin: 'Thin Outline (1-block)',
      thick: 'Thick Border (no diagonal gaps)',
      filled: 'Filled Solid',
      ring: 'Custom Ring Thickness',
    },
    thicknessLabel: 'Wall thickness (blocks)',
    blockLabel: '4. Preview block',
    optionsLabel: '5. Builder guides',
    showCenterLabel: 'Show center crosshairs',
    showGridNumbersLabel: 'Show 5-block grid & coordinates',
    highlightQuadrantLabel: 'Highlight 1/4 quadrant for counting',
    showGhostLayerLabel: 'Show previous layer ghost (3D)',
    layerControlLabel: '3D Layer slice (bottom to top)',
    prevLayer: '← Layer down',
    nextLayer: 'Layer up →',
    layerOf: 'Layer',
    downloadPng: 'Download PNG blueprint',
    downloadCsv: 'Download CSV material list',
    copySegments: 'Copy quadrant segments',
    copiedSegments: '✓ Copied segments',
    summaryTotalBlocks: 'Total blocks',
    summaryLayerBlocks: 'Current layer',
    summaryStacks: '64-Stacks needed',
    summaryCenter: 'Center alignment',
    oddCenter: '1×1 single center block',
    evenCenter: '2×2 quad center',
    mixedCenter: '1×2 / 2×1 axis center',
    stacksFormat: (s, r) => (s > 0 ? `${s} stacks + ${r}` : `${r} blocks`),
    segmentHeading: 'Top-right quadrant segment guide',
    segmentHint: 'Count these block runs along one quarter arc and mirror 4×:',
    hoverCoord: 'Cursor offset from center:',
    canvasAria: 'Interactive Minecraft circle blueprint grid',
    layerTableHeading: '3D Layer-by-layer build table',
    colLayer: 'Layer (Y)',
    colBlocks: 'Blocks',
    colStacks: '64-Stacks',
    colSegments: 'Quadrant runs',
    jumpToLayer: 'View',
  },
  ja: {
    studioAria: 'マイクラ 円・楕円・球体ジェネレーター',
    shapeLabel: '1. 図形タイプ',
    shapes: {
      circle: '円 (2D)',
      ellipse: '楕円 (2D)',
      sphere: '球体 (3D 層別)',
      dome: 'ドーム (3D 半球)',
    },
    dimensionsLabel: '2. サイズ (3〜64ブロック)',
    diameterLabel: '直径 (ブロック)',
    widthLabel: '横幅 (X)',
    heightLabel: '奥行 (Z)',
    fillModeLabel: '3. 輪郭・塗りつぶし',
    fillModes: {
      thin: '標準アウトライン (1ブロック)',
      thick: '太線 (斜め隙間なし)',
      filled: '塗りつぶし',
      ring: 'リング厚み指定',
    },
    thicknessLabel: '壁の厚み (ブロック)',
    blockLabel: '4. プレビューブロック',
    optionsLabel: '5. 建築ガイド',
    showCenterLabel: '中心クロスヘアを表示',
    showGridNumbersLabel: '5マス線と座標を表示',
    highlightQuadrantLabel: '1/4象限をハイライト (数えやすい)',
    showGhostLayerLabel: '1段下のゴーストを表示 (3D)',
    layerControlLabel: '3D レイヤー (下から上)',
    prevLayer: '← 下の段',
    nextLayer: '上の段 →',
    layerOf: '段目',
    downloadPng: '設計図 PNG を保存',
    downloadCsv: '資材リスト CSV を保存',
    copySegments: '象限ブロック列をコピー',
    copiedSegments: '✓ コピーしました',
    summaryTotalBlocks: '合計ブロック数',
    summaryLayerBlocks: '現在の段',
    summaryStacks: '必要スタック (64個)',
    summaryCenter: '中心タイプ',
    oddCenter: '1×1 単一ブロック中心',
    evenCenter: '2×2 4ブロック中心',
    mixedCenter: '1×2 / 2×1 軸中心',
    stacksFormat: (s, r) => (s > 0 ? `${s}スタック + ${r}個` : `${r}個`),
    segmentHeading: '右上1/4象限の連続ブロック数',
    segmentHint: 'この並びを4方向に反転して置くと正確に組めます:',
    hoverCoord: '中心からの座標:',
    canvasAria: 'マイクラ円設計図グリッド',
    layerTableHeading: '3D 段別ブロック一覧表',
    colLayer: '段 (Y)',
    colBlocks: 'ブロック数',
    colStacks: '64スタック',
    colSegments: '象限パターン',
    jumpToLayer: '表示',
  },
  ko: {
    studioAria: '마인크래프트 원 및 구체 생성기',
    shapeLabel: '1. 도형 선택',
    shapes: {
      circle: '원 (2D)',
      ellipse: '타원 (2D)',
      sphere: '구체 (3D 층별)',
      dome: '돔 / 반구 (3D)',
    },
    dimensionsLabel: '2. 크기 (3–64블록)',
    diameterLabel: '지름 (블록)',
    widthLabel: '가로 (X)',
    heightLabel: '세로 (Z)',
    fillModeLabel: '3. 테두리 및 채우기',
    fillModes: {
      thin: '얇은 테두리 (1블록)',
      thick: '두꺼운 테두리 (대각선 빈틈 없음)',
      filled: '안쪽 채우기',
      ring: '링 두께 지정',
    },
    thicknessLabel: '벽 두께 (블록)',
    blockLabel: '4. 블록 재질 미리보기',
    optionsLabel: '5. 건축 가이드',
    showCenterLabel: '중심 십자선 표시',
    showGridNumbersLabel: '5칸 눈금 및 좌표 표시',
    highlightQuadrantLabel: '1/4 사분면 강조 (개수 세기)',
    showGhostLayerLabel: '이전 층 고스트 표시 (3D)',
    layerControlLabel: '3D 층 이동 (아래 → 위)',
    prevLayer: '← 아래 층',
    nextLayer: '위 층 →',
    layerOf: '층',
    downloadPng: '설계도 PNG 저장',
    downloadCsv: '재료 목록 CSV 저장',
    copySegments: '사분면 구간 복사',
    copiedSegments: '✓ 복사 완료',
    summaryTotalBlocks: '총 블록 수',
    summaryLayerBlocks: '현재 층 블록',
    summaryStacks: '필요 스택 (64개)',
    summaryCenter: '중심 정렬',
    oddCenter: '1×1 단일 중심 블록',
    evenCenter: '2×2 4블록 중심',
    mixedCenter: '1×2 / 2×1 축 중심',
    stacksFormat: (s, r) => (s > 0 ? `${s}스택 + ${r}개` : `${r}개`),
    segmentHeading: '우측 상단 1/4 구간 블록 개수',
    segmentHint: '한쪽 1/4 호의 연속 길이를 세어 4방향 대칭으로 쌓으세요:',
    hoverCoord: '중심 기준 좌표:',
    canvasAria: '대화형 마인크래프트 원 설계도',
    layerTableHeading: '3D 층별 블록 수량표',
    colLayer: '층 (Y)',
    colBlocks: '블록',
    colStacks: '64스택',
    colSegments: '사분면 패턴',
    jumpToLayer: '보기',
  },
  es: {
    studioAria: 'Estudio generador de círculos y esferas de Minecraft',
    shapeLabel: '1. Forma del plano',
    shapes: {
      circle: 'Círculo (2D)',
      ellipse: 'Óvalo / Elipse (2D)',
      sphere: 'Esfera (Capas 3D)',
      dome: 'Cúpula / Domo (3D)',
    },
    dimensionsLabel: '2. Tamaño (3–64 bloques)',
    diameterLabel: 'Diámetro (bloques)',
    widthLabel: 'Ancho (X)',
    heightLabel: 'Profundidad (Z)',
    fillModeLabel: '3. Estilo de borde y relleno',
    fillModes: {
      thin: 'Contorno fino (1 bloque)',
      thick: 'Borde grueso (sin huecos)',
      filled: 'Sólido relleno',
      ring: 'Anillo con grosor',
    },
    thicknessLabel: 'Grosor del muro (bloques)',
    blockLabel: '4. Bloque de vista previa',
    optionsLabel: '5. Guías de construcción',
    showCenterLabel: 'Mostrar ejes centrales',
    showGridNumbersLabel: 'Mostrar cuadrícula de 5 y coordenadas',
    highlightQuadrantLabel: 'Resaltar 1/4 cuadrante para contar',
    showGhostLayerLabel: 'Mostrar capa anterior tenue (3D)',
    layerControlLabel: 'Capa 3D (de abajo hacia arriba)',
    prevLayer: '← Bajar capa',
    nextLayer: 'Subir capa →',
    layerOf: 'Capa',
    downloadPng: 'Descargar plano PNG',
    downloadCsv: 'Descargar lista CSV',
    copySegments: 'Copiar tramos del cuadrante',
    copiedSegments: '✓ Tramos copiados',
    summaryTotalBlocks: 'Bloques totales',
    summaryLayerBlocks: 'Capa actual',
    summaryStacks: 'Stacks de 64',
    summaryCenter: 'Alineación central',
    oddCenter: 'Centro único 1×1',
    evenCenter: 'Centro cuádruple 2×2',
    mixedCenter: 'Centro 1×2 / 2×1',
    stacksFormat: (s, r) => (s > 0 ? `${s} stacks + ${r}` : `${r} bloques`),
    segmentHeading: 'Guía de tramos del cuadrante superior derecho',
    segmentHint: 'Cuenta estas series en un cuarto de arco y refléjalas 4×:',
    hoverCoord: 'Posición desde el centro:',
    canvasAria: 'Cuadrícula interactiva de círculos Minecraft',
    layerTableHeading: 'Tabla de construcción por capas 3D',
    colLayer: 'Capa (Y)',
    colBlocks: 'Bloques',
    colStacks: 'Stacks (64)',
    colSegments: 'Tramos',
    jumpToLayer: 'Ver',
  },
  'pt-BR': {
    studioAria: 'Estúdio gerador de círculos e esferas do Minecraft',
    shapeLabel: '1. Forma da planta',
    shapes: {
      circle: 'Círculo (2D)',
      ellipse: 'Oval / Elipse (2D)',
      sphere: 'Esfera (Camadas 3D)',
      dome: 'Domo / Cúpula (3D)',
    },
    dimensionsLabel: '2. Tamanho (3–64 blocos)',
    diameterLabel: 'Diâmetro (blocos)',
    widthLabel: 'Largura (X)',
    heightLabel: 'Profundidade (Z)',
    fillModeLabel: '3. Borda e preenchimento',
    fillModes: {
      thin: 'Contorno fino (1 bloco)',
      thick: 'Borda grossa (sem vãos)',
      filled: 'Preenchido sólido',
      ring: 'Anel com espessura',
    },
    thicknessLabel: 'Espessura da parede (blocos)',
    blockLabel: '4. Bloco de visualização',
    optionsLabel: '5. Guias de construção',
    showCenterLabel: 'Mostrar eixos centrais',
    showGridNumbersLabel: 'Mostrar grade de 5 e coordenadas',
    highlightQuadrantLabel: 'Destacar 1/4 quadrante para contar',
    showGhostLayerLabel: 'Mostrar camada anterior (3D)',
    layerControlLabel: 'Camada 3D (de baixo para cima)',
    prevLayer: '← Camada abaixo',
    nextLayer: 'Camada acima →',
    layerOf: 'Camada',
    downloadPng: 'Baixar planta PNG',
    downloadCsv: 'Baixar lista CSV',
    copySegments: 'Copiar segmentos do quadrante',
    copiedSegments: '✓ Segmentos copiados',
    summaryTotalBlocks: 'Total de blocos',
    summaryLayerBlocks: 'Camada atual',
    summaryStacks: 'Packs de 64',
    summaryCenter: 'Alinhamento central',
    oddCenter: 'Centro único 1×1',
    evenCenter: 'Centro quádruplo 2×2',
    mixedCenter: 'Centro 1×2 / 2×1',
    stacksFormat: (s, r) => (s > 0 ? `${s} packs + ${r}` : `${r} blocos`),
    segmentHeading: 'Guia de segmentos do quadrante superior direito',
    segmentHint: 'Conte esta sequência em um quarto do arco e espelhe 4×:',
    hoverCoord: 'Distância do centro:',
    canvasAria: 'Grade interativa de círculo Minecraft',
    layerTableHeading: 'Tabela de camadas 3D',
    colLayer: 'Camada (Y)',
    colBlocks: 'Blocos',
    colStacks: 'Packs (64)',
    colSegments: 'Segmentos',
    jumpToLayer: 'Ver',
  },
  de: {
    studioAria: 'Minecraft Kreis- und Kugel-Generator',
    shapeLabel: '1. Bauform wählen',
    shapes: {
      circle: 'Kreis (2D)',
      ellipse: 'Oval / Ellipse (2D)',
      sphere: 'Kugel (3D-Ebenen)',
      dome: 'Kuppel (3D-Halbkugel)',
    },
    dimensionsLabel: '2. Größe (3–64 Blöcke)',
    diameterLabel: 'Durchmesser (Blöcke)',
    widthLabel: 'Breite (X)',
    heightLabel: 'Tiefe (Z)',
    fillModeLabel: '3. Rand & Füllung',
    fillModes: {
      thin: 'Dünner Rand (1 Block)',
      thick: 'Dicker Rand (ohne Lücken)',
      filled: 'Voll ausgefüllt',
      ring: 'Ring mit Wandstärke',
    },
    thicknessLabel: 'Wandstärke (Blöcke)',
    blockLabel: '4. Vorschau-Block',
    optionsLabel: '5. Bauhilfen',
    showCenterLabel: 'Mittelachsen anzeigen',
    showGridNumbersLabel: '5er-Raster & Koordinaten anzeigen',
    highlightQuadrantLabel: '1/4-Quadrant zum Zählen markieren',
    showGhostLayerLabel: 'Vorherige Ebene blass anzeigen (3D)',
    layerControlLabel: '3D-Ebene (unten nach oben)',
    prevLayer: '← Ebene runter',
    nextLayer: 'Ebene hoch →',
    layerOf: 'Ebene',
    downloadPng: 'Bauplan als PNG laden',
    downloadCsv: 'Materialliste als CSV laden',
    copySegments: 'Quadranten-Folge kopieren',
    copiedSegments: '✓ Folge kopiert',
    summaryTotalBlocks: 'Blöcke gesamt',
    summaryLayerBlocks: 'Aktuelle Ebene',
    summaryStacks: '64er-Stacks',
    summaryCenter: 'Zentrierung',
    oddCenter: '1×1 Einzelzentrum',
    evenCenter: '2×2 Viererzentrum',
    mixedCenter: '1×2 / 2×1 Achsenzentrum',
    stacksFormat: (s, r) => (s > 0 ? `${s} Stacks + ${r}` : `${r} Blöcke`),
    segmentHeading: 'Blockfolge im oberen rechten Quadranten',
    segmentHint: 'Zähle diese Abschnitte für ein Viertel und spiegle sie 4×:',
    hoverCoord: 'Abstand vom Zentrum:',
    canvasAria: 'Interaktives Minecraft-Kreisraster',
    layerTableHeading: '3D-Ebenen-Bautabelle',
    colLayer: 'Ebene (Y)',
    colBlocks: 'Blöcke',
    colStacks: '64er-Stacks',
    colSegments: 'Quadranten-Folge',
    jumpToLayer: 'Anzeigen',
  },
  fr: {
    studioAria: 'Générateur de cercles et sphères Minecraft',
    shapeLabel: '1. Forme du plan',
    shapes: {
      circle: 'Cercle (2D)',
      ellipse: 'Ovale / Ellipse (2D)',
      sphere: 'Sphère (Couches 3D)',
      dome: 'Dôme (3D)',
    },
    dimensionsLabel: '2. Taille (3–64 blocs)',
    diameterLabel: 'Diamètre (blocs)',
    widthLabel: 'Largeur (X)',
    heightLabel: 'Profondeur (Z)',
    fillModeLabel: '3. Contour et remplissage',
    fillModes: {
      thin: 'Contour fin (1 bloc)',
      thick: 'Bord épais (sans trou)',
      filled: 'Plein',
      ring: 'Anneau épais',
    },
    thicknessLabel: 'Épaisseur du mur (blocs)',
    blockLabel: '4. Bloc d’aperçu',
    optionsLabel: '5. Guides de construction',
    showCenterLabel: 'Afficher les axes centraux',
    showGridNumbersLabel: 'Afficher grille de 5 & coordonnées',
    highlightQuadrantLabel: 'Surligner 1/4 du cercle',
    showGhostLayerLabel: 'Afficher la couche précédente (3D)',
    layerControlLabel: 'Couche 3D (de bas en haut)',
    prevLayer: '← Couche inf.',
    nextLayer: 'Couche sup. →',
    layerOf: 'Couche',
    downloadPng: 'Télécharger le plan PNG',
    downloadCsv: 'Télécharger la liste CSV',
    copySegments: 'Copier les segments',
    copiedSegments: '✓ Segments copiés',
    summaryTotalBlocks: 'Blocs au total',
    summaryLayerBlocks: 'Couche actuelle',
    summaryStacks: 'Stacks de 64',
    summaryCenter: 'Alignement central',
    oddCenter: 'Centre unique 1×1',
    evenCenter: 'Centre quadruple 2×2',
    mixedCenter: 'Centre 1×2 / 2×1',
    stacksFormat: (s, r) => (s > 0 ? `${s} stacks + ${r}` : `${r} blocs`),
    segmentHeading: 'Segments du quart supérieur droit',
    segmentHint: 'Comptez ces séries sur un quart d’arc puis répétez 4× :',
    hoverCoord: 'Décalage depuis le centre :',
    canvasAria: 'Grille interactive de cercle Minecraft',
    layerTableHeading: 'Tableau couche par couche 3D',
    colLayer: 'Couche (Y)',
    colBlocks: 'Blocs',
    colStacks: 'Stacks (64)',
    colSegments: 'Segments',
    jumpToLayer: 'Voir',
  },
};

const QUICK_DIAMETERS = [9, 15, 21, 32, 48, 64] as const;

export function MinecraftCircleStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = CIRCLE_COPY[locale] ?? CIRCLE_COPY.en;
  const [shape, setShape] = useState<MinecraftShape>('circle');
  const [width, setWidth] = useState(21);
  const [height, setHeight] = useState(15);
  const [fillMode, setFillMode] = useState<CircleFillMode>('thin');
  const [thickness, setThickness] = useState(3);
  const [blockId, setBlockId] = useState(MINECRAFT_CIRCLE_BLOCKS[0].id);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [showCenter, setShowCenter] = useState(true);
  const [showGridNumbers, setShowGridNumbers] = useState(true);
  const [highlightQuadrant, setHighlightQuadrant] = useState(false);
  const [showGhostLayer, setShowGhostLayer] = useState(true);
  const [hoveredCell, setHoveredCell] = useState<{ x: number; z: number } | null>(
    null,
  );
  const [copiedSeg, setCopiedSeg] = useState(false);

  const blueprint = useMemo(
    () =>
      generateCircleBlueprint({
        shape,
        width,
        height,
        fillMode,
        thickness,
      }),
    [shape, width, height, fillMode, thickness],
  );

  const safeLayerIdx = Math.min(activeLayerIdx, blueprint.layers.length - 1);
  const currentLayer = blueprint.layers[safeLayerIdx];
  const prevLayer =
    showGhostLayer && safeLayerIdx > 0
      ? blueprint.layers[safeLayerIdx - 1]
      : null;

  const activeBlock =
    MINECRAFT_CIRCLE_BLOCKS.find((b) => b.id === blockId) ??
    MINECRAFT_CIRCLE_BLOCKS[0];

  const is3D = shape === 'sphere' || shape === 'dome';

  const centerLabel =
    blueprint.isOddCenterX && blueprint.isOddCenterY
      ? copy.oddCenter
      : !blueprint.isOddCenterX && !blueprint.isOddCenterY
        ? copy.evenCenter
        : copy.mixedCenter;

  const segmentString = currentLayer.segments.join(' · ') || '—';

  const handleShapeChange = (nextShape: MinecraftShape) => {
    setShape(nextShape);
    setActiveLayerIdx(0);
  };

  const handleCopySegments = async () => {
    const text = currentLayer.segments.join(', ');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSeg(true);
      window.setTimeout(() => setCopiedSeg(false), 1800);
    } catch {
      // Clipboard API unavailable in headless or restricted context
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildCircleBlueprintCsv(blueprint);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pixvael-minecraft-${shape}-${blueprint.width}x${blueprint.height}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const cols = currentLayer.width;
    const rows = currentLayer.height;
    const cellPx = cols <= 24 ? 26 : cols <= 42 ? 18 : 14;
    const margin = 48;
    const footerH = 64;
    const canvasW = margin * 2 + cols * cellPx;
    const canvasH = margin * 2 + rows * cellPx + footerH;

    const canvas = document.createElement('canvas');
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Header title
    ctx.fillStyle = '#17171a';
    ctx.font = 'bold 16px ui-monospace, SFMono-Regular, Menlo, monospace';
    const layerTag = is3D
      ? ` · ${copy.layerOf} ${currentLayer.layerNumber}/${blueprint.layers.length}`
      : '';
    ctx.fillText(
      `Pixvael Minecraft ${shape.toUpperCase()} ${cols}x${rows}${layerTag} (${currentLayer.blockCount} blocks)`,
      margin,
      28,
    );

    // Cells
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const px = margin + x * cellPx;
        const py = margin + y * cellPx;
        if (currentLayer.cells[y][x]) {
          ctx.fillStyle = activeBlock.hex;
          ctx.fillRect(px, py, cellPx, cellPx);
          ctx.strokeStyle = activeBlock.borderHex;
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 0.5, py + 0.5, cellPx - 1, cellPx - 1);
        } else {
          ctx.fillStyle = '#fafafa';
          ctx.fillRect(px, py, cellPx, cellPx);
        }
      }
    }

    // Grid lines
    for (let x = 0; x <= cols; x += 1) {
      const px = margin + x * cellPx;
      ctx.strokeStyle = x % 5 === 0 ? '#9ca3af' : '#e5e7eb';
      ctx.lineWidth = x % 5 === 0 ? 1.2 : 0.6;
      ctx.beginPath();
      ctx.moveTo(px, margin);
      ctx.lineTo(px, margin + rows * cellPx);
      ctx.stroke();
    }
    for (let y = 0; y <= rows; y += 1) {
      const py = margin + y * cellPx;
      ctx.strokeStyle = y % 5 === 0 ? '#9ca3af' : '#e5e7eb';
      ctx.lineWidth = y % 5 === 0 ? 1.2 : 0.6;
      ctx.beginPath();
      ctx.moveTo(margin, py);
      ctx.lineTo(margin + cols * cellPx, py);
      ctx.stroke();
    }

    // Center crosshairs
    if (showCenter) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      const cx = margin + (cols * cellPx) / 2;
      const cy = margin + (rows * cellPx) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, margin);
      ctx.lineTo(cx, margin + rows * cellPx);
      ctx.moveTo(margin, cy);
      ctx.lineTo(margin + cols * cellPx, cy);
      ctx.stroke();
    }

    // Footer info
    ctx.fillStyle = '#4b5563';
    ctx.font = '13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(
      `Block: ${activeBlock.names[locale] ?? activeBlock.names.en} | ${copy.stacksFormat(currentLayer.stacks64, currentLayer.remainder)}`,
      margin,
      margin + rows * cellPx + 26,
    );
    ctx.fillText(
      `Quadrant runs: ${currentLayer.segments.join(' - ')}`,
      margin,
      margin + rows * cellPx + 46,
    );

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `pixvael-minecraft-${shape}-${cols}x${rows}${is3D ? `-L${currentLayer.layerNumber}` : ''}.png`;
    link.click();
  };

  const cols = currentLayer.width;
  const rows = currentLayer.height;
  const halfX = Math.floor(cols / 2);
  const halfY = Math.ceil(rows / 2);
  const cxIdx = (cols - 1) / 2;
  const czIdx = (rows - 1) / 2;

  return (
    <section
      aria-label={copy.studioAria}
      className="rounded-3xl border border-st-line bg-st-surface p-4 shadow-sm sm:p-6"
    >
      <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Left Controls */}
        <div className="space-y-5">
          {/* 1. Shape */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.shapeLabel}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['circle', 'ellipse', 'sphere', 'dome'] as MinecraftShape[]).map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleShapeChange(s)}
                    className={`rounded-xl border px-3 py-2 text-left text-sm font-medium transition-colors ${
                      shape === s
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:border-st-ink-3 hover:text-st-ink'
                    }`}
                  >
                    {copy.shapes[s]}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* 2. Dimensions */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.dimensionsLabel}
            </p>
            <div className="mt-2 space-y-3 rounded-2xl border border-st-line bg-st-sunken p-3.5">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-st-ink-2">
                  <label htmlFor="mc-width-input">
                    {shape === 'ellipse' ? copy.widthLabel : copy.diameterLabel}
                  </label>
                  <span className="font-mono text-st-ink">{width}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="mc-width-input"
                    type="range"
                    min={3}
                    max={64}
                    value={width}
                    onChange={(e) => setWidth(clampDimension(Number(e.target.value)))}
                    className="w-full accent-[#3346f0]"
                  />
                  <input
                    type="number"
                    min={3}
                    max={64}
                    value={width}
                    aria-label={
                      shape === 'ellipse' ? copy.widthLabel : copy.diameterLabel
                    }
                    onChange={(e) => setWidth(clampDimension(Number(e.target.value)))}
                    className="w-16 rounded-lg border border-st-line bg-st-surface px-2 py-1 text-center font-mono text-sm text-st-ink"
                  />
                </div>
              </div>

              {shape === 'ellipse' && (
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-st-ink-2">
                    <label htmlFor="mc-height-input">{copy.heightLabel}</label>
                    <span className="font-mono text-st-ink">{height}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="mc-height-input"
                      type="range"
                      min={3}
                      max={64}
                      value={height}
                      onChange={(e) =>
                        setHeight(clampDimension(Number(e.target.value)))
                      }
                      className="w-full accent-[#3346f0]"
                    />
                    <input
                      type="number"
                      min={3}
                      max={64}
                      value={height}
                      aria-label={copy.heightLabel}
                      onChange={(e) =>
                        setHeight(clampDimension(Number(e.target.value)))
                      }
                      className="w-16 rounded-lg border border-st-line bg-st-surface px-2 py-1 text-center font-mono text-sm text-st-ink"
                    />
                  </div>
                </div>
              )}

              {shape !== 'ellipse' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_DIAMETERS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWidth(preset)}
                      className={`rounded-lg border px-2 py-0.5 font-mono text-xs transition-colors ${
                        width === preset
                          ? 'border-st-ink bg-st-ink text-white'
                          : 'border-st-line bg-st-surface text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Fill Mode */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.fillModeLabel}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['thin', 'thick', 'filled', 'ring'] as CircleFillMode[]).map(
                (m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setFillMode(m)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      fillMode === m
                        ? 'border-st-ink bg-st-ink text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {copy.fillModes[m]}
                  </button>
                ),
              )}
            </div>
            {fillMode === 'ring' && (
              <div className="mt-2 rounded-xl border border-st-line bg-st-sunken p-3">
                <div className="flex items-center justify-between text-xs text-st-ink-2">
                  <label htmlFor="mc-thickness">{copy.thicknessLabel}</label>
                  <span className="font-mono text-st-ink">{thickness}</span>
                </div>
                <input
                  id="mc-thickness"
                  type="range"
                  min={2}
                  max={12}
                  value={thickness}
                  onChange={(e) =>
                    setThickness(clampDimension(Number(e.target.value), 2, 12))
                  }
                  className="mt-1.5 w-full accent-[#3346f0]"
                />
              </div>
            )}
          </div>

          {/* 4. Block Palette */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.blockLabel}
            </p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {MINECRAFT_CIRCLE_BLOCKS.map((b) => {
                const name = b.names[locale] ?? b.names.en;
                const selected = b.id === activeBlock.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    title={name}
                    aria-label={name}
                    onClick={() => setBlockId(b.id)}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition-colors ${
                      selected
                        ? 'border-st-ink bg-st-sunken ring-1 ring-st-ink'
                        : 'border-st-line bg-st-surface hover:border-st-ink-3'
                    }`}
                  >
                    <span
                      className="size-6 rounded border"
                      style={{
                        backgroundColor: b.hex,
                        borderColor: b.borderHex,
                      }}
                    />
                    <span className="line-clamp-1 text-[10px] text-st-ink-2">
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Builder Guides */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
              {copy.optionsLabel}
            </p>
            <div className="mt-2 space-y-2 rounded-2xl border border-st-line bg-st-sunken p-3.5 text-sm text-st-ink-2">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={showCenter}
                  onChange={(e) => setShowCenter(e.target.checked)}
                  className="accent-[#3346f0]"
                />
                <span>{copy.showCenterLabel}</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={showGridNumbers}
                  onChange={(e) => setShowGridNumbers(e.target.checked)}
                  className="accent-[#3346f0]"
                />
                <span>{copy.showGridNumbersLabel}</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={highlightQuadrant}
                  onChange={(e) => setHighlightQuadrant(e.target.checked)}
                  className="accent-[#3346f0]"
                />
                <span>{copy.highlightQuadrantLabel}</span>
              </label>
              {is3D && (
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={showGhostLayer}
                    onChange={(e) => setShowGhostLayer(e.target.checked)}
                    className="accent-[#3346f0]"
                  />
                  <span>{copy.showGhostLayerLabel}</span>
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Right Blueprint + Material Summary */}
        <div className="flex flex-col gap-4">
          {/* Summary Stats */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-st-line bg-st-sunken p-3.5">
              <p className="text-xs text-st-ink-3">
                {is3D ? copy.summaryTotalBlocks : copy.summaryLayerBlocks}
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-st-ink">
                {blueprint.totalBlocks.toLocaleString()}
              </p>
              {is3D && (
                <p className="mt-0.5 text-xs text-st-ink-2">
                  {copy.summaryLayerBlocks}: {currentLayer.blockCount}
                </p>
              )}
            </div>
            <div className="rounded-2xl border border-st-line bg-st-sunken p-3.5">
              <p className="text-xs text-st-ink-3">{copy.summaryStacks}</p>
              <p className="mt-1 font-mono text-lg font-bold text-st-ink">
                {copy.stacksFormat(
                  blueprint.totalStacks64,
                  blueprint.totalRemainder,
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-st-line bg-st-sunken p-3.5">
              <p className="text-xs text-st-ink-3">{copy.summaryCenter}</p>
              <p className="mt-1 text-sm font-semibold text-st-ink">
                {centerLabel}
              </p>
            </div>
          </div>

          {/* 3D Layer Slider */}
          {is3D && (
            <div className="rounded-2xl border border-st-line bg-st-sunken p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
                  {copy.layerControlLabel}
                </p>
                <span className="font-mono text-sm font-semibold text-st-ink">
                  {copy.layerOf} {currentLayer.layerNumber} /{' '}
                  {blueprint.layers.length} ({currentLayer.blockCount} blocks)
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeLayerIdx <= 0}
                  onClick={() => setActiveLayerIdx((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-st-line bg-st-surface px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                >
                  {copy.prevLayer}
                </button>
                <input
                  type="range"
                  min={0}
                  max={blueprint.layers.length - 1}
                  value={safeLayerIdx}
                  aria-label={copy.layerControlLabel}
                  onChange={(e) => setActiveLayerIdx(Number(e.target.value))}
                  className="w-full accent-[#3346f0]"
                />
                <button
                  type="button"
                  disabled={safeLayerIdx >= blueprint.layers.length - 1}
                  onClick={() =>
                    setActiveLayerIdx((i) =>
                      Math.min(blueprint.layers.length - 1, i + 1),
                    )
                  }
                  className="rounded-lg border border-st-line bg-st-surface px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                >
                  {copy.nextLayer}
                </button>
              </div>
            </div>
          )}

          {/* Blueprint Grid */}
          <div className="rounded-2xl border border-st-line bg-white p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-st-ink-3">
              <span className="font-mono">
                {cols} × {rows} · {activeBlock.names[locale] ?? activeBlock.names.en}
              </span>
              <span className="font-mono">
                {hoveredCell
                  ? `${copy.hoverCoord} (${hoveredCell.x >= 0 ? `+${hoveredCell.x}` : hoveredCell.x}, ${hoveredCell.z >= 0 ? `+${hoveredCell.z}` : hoveredCell.z})`
                  : `${copy.hoverCoord} —`}
              </span>
            </div>

            <div className="overflow-auto">
              <svg
                role="img"
                aria-label={copy.canvasAria}
                viewBox={`0 0 ${cols * 20} ${rows * 20}`}
                className="mx-auto block max-h-[520px] w-full max-w-[520px] select-none"
                onMouseLeave={() => setHoveredCell(null)}
              >
                {/* Background */}
                <rect
                  x={0}
                  y={0}
                  width={cols * 20}
                  height={rows * 20}
                  fill="#fafafa"
                />

                {/* Previous Layer Ghost (3D) */}
                {prevLayer &&
                  prevLayer.cells.map((rowArr, y) =>
                    rowArr.map((filled, x) =>
                      filled && !currentLayer.cells[y][x] ? (
                        <rect
                          key={`g-${x}-${y}`}
                          x={x * 20 + 2}
                          y={y * 20 + 2}
                          width={16}
                          height={16}
                          fill={activeBlock.hex}
                          fillOpacity={0.18}
                        />
                      ) : null,
                    ),
                  )}

                {/* Active Layer Blocks */}
                {currentLayer.cells.map((rowArr, y) =>
                  rowArr.map((filled, x) => {
                    const inTopRight = y < halfY && x >= halfX;
                    const dimmed = highlightQuadrant && !inTopRight;
                    return (
                      <g
                        key={`c-${x}-${y}`}
                        onMouseEnter={() =>
                          setHoveredCell({
                            x: Math.round(x - cxIdx),
                            z: Math.round(y - czIdx),
                          })
                        }
                      >
                        {filled && (
                          <rect
                            x={x * 20 + 0.5}
                            y={y * 20 + 0.5}
                            width={19}
                            height={19}
                            fill={activeBlock.hex}
                            fillOpacity={dimmed ? 0.3 : 1}
                            stroke={activeBlock.borderHex}
                            strokeWidth={1}
                          />
                        )}
                        <rect
                          x={x * 20}
                          y={y * 20}
                          width={20}
                          height={20}
                          fill="transparent"
                        />
                      </g>
                    );
                  }),
                )}

                {/* Grid Lines */}
                {Array.from({ length: cols + 1 }).map((_, x) => (
                  <line
                    key={`gx-${x}`}
                    x1={x * 20}
                    y1={0}
                    x2={x * 20}
                    y2={rows * 20}
                    stroke={
                      showGridNumbers && x % 5 === 0 ? '#9ca3af' : '#e5e7eb'
                    }
                    strokeWidth={showGridNumbers && x % 5 === 0 ? 1.2 : 0.6}
                  />
                ))}
                {Array.from({ length: rows + 1 }).map((_, y) => (
                  <line
                    key={`gy-${y}`}
                    x1={0}
                    y1={y * 20}
                    x2={cols * 20}
                    y2={y * 20}
                    stroke={
                      showGridNumbers && y % 5 === 0 ? '#9ca3af' : '#e5e7eb'
                    }
                    strokeWidth={showGridNumbers && y % 5 === 0 ? 1.2 : 0.6}
                  />
                ))}

                {/* Center Crosshairs */}
                {showCenter && (
                  <>
                    <line
                      x1={(cols * 20) / 2}
                      y1={0}
                      x2={(cols * 20) / 2}
                      y2={rows * 20}
                      stroke="#ef4444"
                      strokeWidth={1.6}
                      strokeDasharray="4 3"
                    />
                    <line
                      x1={0}
                      y1={(rows * 20) / 2}
                      x2={cols * 20}
                      y2={(rows * 20) / 2}
                      stroke="#ef4444"
                      strokeWidth={1.6}
                      strokeDasharray="4 3"
                    />
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* Quadrant Segment Guide */}
          <div className="rounded-2xl border border-st-line bg-st-sunken p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-st-ink">
                  {copy.segmentHeading}
                </p>
                <p className="text-xs text-st-ink-3">{copy.segmentHint}</p>
              </div>
              <button
                type="button"
                onClick={handleCopySegments}
                className="rounded-xl border border-st-line bg-st-surface px-3 py-1.5 text-xs font-medium text-st-ink hover:border-st-ink"
              >
                {copiedSeg ? copy.copiedSegments : copy.copySegments}
              </button>
            </div>
            <p className="mt-2.5 rounded-xl border border-st-line bg-st-surface px-3 py-2 font-mono text-sm text-st-ink">
              {segmentString}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="rounded-xl bg-[#3346f0] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2738d4]"
            >
              {copy.downloadPng}
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="rounded-xl border border-st-line bg-st-surface px-4 py-2.5 text-sm font-semibold text-st-ink transition-colors hover:border-st-ink"
            >
              {copy.downloadCsv}
            </button>
          </div>

          {/* 3D Layer Table */}
          {is3D && (
            <div className="rounded-2xl border border-st-line bg-st-sunken p-4">
              <p className="text-sm font-semibold text-st-ink">
                {copy.layerTableHeading}
              </p>
              <div className="mt-2 max-h-60 overflow-auto rounded-xl border border-st-line bg-st-surface">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 border-b border-st-line bg-st-sunken text-st-ink-3">
                    <tr>
                      <th className="px-3 py-2">{copy.colLayer}</th>
                      <th className="px-3 py-2">{copy.colBlocks}</th>
                      <th className="px-3 py-2">{copy.colStacks}</th>
                      <th className="px-3 py-2">{copy.colSegments}</th>
                      <th className="px-3 py-2" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-st-line">
                    {blueprint.layers.map((layer, idx) => (
                      <tr
                        key={layer.layerNumber}
                        className={
                          idx === safeLayerIdx ? 'bg-[#3346f0]/8' : undefined
                        }
                      >
                        <td className="px-3 py-1.5 font-mono font-semibold">
                          Y={layer.layerNumber}
                        </td>
                        <td className="px-3 py-1.5 font-mono">
                          {layer.blockCount}
                        </td>
                        <td className="px-3 py-1.5 font-mono text-st-ink-2">
                          {copy.stacksFormat(layer.stacks64, layer.remainder)}
                        </td>
                        <td className="px-3 py-1.5 font-mono text-st-ink-2">
                          {layer.segments.slice(0, 8).join(' · ')}
                          {layer.segments.length > 8 ? ' …' : ''}
                        </td>
                        <td className="px-3 py-1.5 text-right">
                          <button
                            type="button"
                            onClick={() => setActiveLayerIdx(idx)}
                            className="rounded-lg border border-st-line px-2 py-0.5 text-[11px] font-medium text-st-ink hover:border-st-ink"
                          >
                            {copy.jumpToLayer}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
