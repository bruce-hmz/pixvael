'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  C2C_DEFAULT_PALETTE,
  C2C_GRID_PRESETS,
  C2C_STITCH_SPECS,
  buildC2cCsv,
  buildC2cStarterMotif,
  clampC2cDimension,
  clampC2cMaxColors,
  clampTileSizeCm,
  countC2cColorChanges,
  createBlankC2cGrid,
  formatC2cRowWritten,
  generateC2cDiagonalRows,
  quantizeImageToC2cGrid,
  summarizeC2cYarn,
  type C2cColor,
  type C2cMotifId,
  type C2cStitchType,
  type C2cTermStandard,
} from '@/lib/c2c-crochet';

type SourceBuffer = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
};

type C2cCopy = {
  studioAria: string;
  step1Source: string;
  uploadBtn: string;
  uploadHint: string;
  motifsLabel: string;
  motifs: Record<C2cMotifId, string>;
  maxColorsLabel: string;
  fitContainLabel: string;
  ditherLabel: string;
  step2Grid: string;
  presetsLabel: string;
  presets: Record<string, string>;
  widthLabel: string;
  heightLabel: string;
  stitchTypeLabel: string;
  stitchTypes: Record<C2cStitchType, string>;
  termStandardLabel: string;
  termStandards: Record<C2cTermStandard, string>;
  tileSizeLabel: string;
  step3Paint: string;
  mirrorLabel: string;
  eraserLabel: string;
  showDiagGuidesLabel: string;
  clearBtn: string;
  downloadPng: string;
  downloadTxt: string;
  downloadCsv: string;
  copyWritten: string;
  copiedLabel: string;
  summarySize: string;
  summaryTiles: string;
  summaryRows: string;
  summaryChanges: string;
  trackerHeading: string;
  trackerPrev: string;
  trackerNext: string;
  trackerMarkDone: string;
  trackerDone: string;
  phaseInc: string;
  phaseHold: string;
  phaseDec: string;
  dirUpRight: string;
  dirDownLeft: string;
  canvasAria: string;
  canvasTip: string;
  yarnHeading: string;
  yarnSub: string;
  colCode: string;
  colColor: string;
  colTiles: string;
  colShare: string;
  colYarn: string;
  writtenHeading: string;
  writtenSub: string;
};

const C2C_COPY: Record<Locale, C2cCopy> = {
  en: {
    studioAria: 'C2C crochet pattern maker studio',
    step1Source: '1. Photo or starter motif',
    uploadBtn: 'Upload image (local)',
    uploadHint: 'JPG, PNG, or WebP · 100% browser-local',
    motifsLabel: 'Starter motifs',
    motifs: { blank: 'Blank', heart: 'Heart', mountain: 'Mountain', cat: 'Cat' },
    maxColorsLabel: 'Max yarn colors',
    fitContainLabel: 'Fit whole image',
    ditherLabel: 'Smooth dithering',
    step2Grid: '2. C2C grid & stitch spec',
    presetsLabel: 'Project presets',
    presets: {
      coaster: '12×12 Square',
      square: '16×16 Block',
      pillow: '24×24 Pillow',
      lapghan: '32×24 Lapghan',
      afghan: '40×40 Afghan',
    },
    widthLabel: 'Width (tiles)',
    heightLabel: 'Height (tiles)',
    stitchTypeLabel: 'C2C tile stitch',
    stitchTypes: {
      standard_dc: 'Standard C2C (dc)',
      mini_hdc: 'Mini C2C (hdc)',
    },
    termStandardLabel: 'Crochet terms',
    termStandards: { us: 'US Terms', uk: 'UK Terms' },
    tileSizeLabel: 'Tile size (cm)',
    step3Paint: '3. Edit tiles & export',
    mirrorLabel: 'Mirror L/R',
    eraserLabel: 'Erase (MC)',
    showDiagGuidesLabel: 'Diagonal guide lines',
    clearBtn: 'Clear',
    downloadPng: 'Download PNG chart',
    downloadTxt: 'Download written (.txt)',
    downloadCsv: 'Download CSV',
    copyWritten: 'Copy written rows',
    copiedLabel: '✓ Copied',
    summarySize: 'Finished size',
    summaryTiles: 'Total tiles',
    summaryRows: 'Diagonal rows',
    summaryChanges: 'Color changes',
    trackerHeading: 'Diagonal row tracker',
    trackerPrev: 'Prev row',
    trackerNext: 'Next row',
    trackerMarkDone: 'Mark done',
    trackerDone: '✓ Done',
    phaseInc: 'INC',
    phaseHold: 'TURN',
    phaseDec: 'DEC',
    dirUpRight: '↗ Up-Right (RS)',
    dirDownLeft: '↙ Down-Left (WS)',
    canvasAria: 'Interactive C2C diagonal crochet chart canvas',
    canvasTip: 'Start at bottom-right (R1). Click or drag tiles to edit colors, or step through diagonal rows below.',
    yarnHeading: 'Yarn & tile count summary',
    yarnSub: 'Estimated for 170 yd (155 m) worsted skeins',
    colCode: 'Code',
    colColor: 'Color',
    colTiles: 'Tiles',
    colShare: 'Share',
    colYarn: 'Est. yarn',
    writtenHeading: 'Diagonal row-by-row written instructions',
    writtenSub: 'Bottom-right corner (Row 1) to top-left corner',
  },
  ja: {
    studioAria: 'C2C（ダイアゴナル）かぎ針編み図作成スタジオ',
    step1Source: '1. 画像変換・テンプレート',
    uploadBtn: '画像を読み込む（ローカル）',
    uploadHint: 'JPG・PNG・WebP対応 · サーバー送信なし',
    motifsLabel: 'サンプル図案',
    motifs: { blank: '白紙', heart: 'ハート', mountain: '山と太陽', cat: 'ネコ' },
    maxColorsLabel: '最大色数',
    fitContainLabel: '画像全体を入れる',
    ditherLabel: 'ディザリング',
    step2Grid: '2. グリッド・編み目設定',
    presetsLabel: 'サイズプリセット',
    presets: {
      coaster: '12×12 コースター',
      square: '16×16 モチーフ',
      pillow: '24×24 クッション',
      lapghan: '32×24 ひざ掛け',
      afghan: '40×40 ブランケット',
    },
    widthLabel: '横マス数',
    heightLabel: '縦マス数',
    stitchTypeLabel: 'C2C ブロック編み方',
    stitchTypes: {
      standard_dc: '標準 C2C（長編み）',
      mini_hdc: 'ミニ C2C（中長編み）',
    },
    termStandardLabel: '表記基準',
    termStandards: { us: 'US 表記', uk: 'UK 表記' },
    tileSizeLabel: '1マス寸法 (cm)',
    step3Paint: '3. 編集・保存',
    mirrorLabel: '左右対称',
    eraserLabel: '消しゴム (MC)',
    showDiagGuidesLabel: '斜めガイド線',
    clearBtn: '全消去',
    downloadPng: 'PNG 編み図を保存',
    downloadTxt: '文章パターン (.txt)',
    downloadCsv: 'CSV を保存',
    copyWritten: '文章パターンをコピー',
    copiedLabel: '✓ コピー済み',
    summarySize: '仕上がり寸法',
    summaryTiles: '総マス数',
    summaryRows: '斜め段数',
    summaryChanges: '色替え回数',
    trackerHeading: '斜め段トラッカー',
    trackerPrev: '前の段',
    trackerNext: '次の段',
    trackerMarkDone: '完了にする',
    trackerDone: '✓ 完了',
    phaseInc: '増し目',
    phaseHold: '折り返し',
    phaseDec: '減らし目',
    dirUpRight: '↗ 右上へ (表)',
    dirDownLeft: '↙ 左下へ (裏)',
    canvasAria: 'インタラクティブ C2C 斜め編み図キャンバス',
    canvasTip: '右下（R1）から斜めに編み進みます。マスをクリック／ドラッグして配色を調整できます。',
    yarnHeading: '毛糸・マス数集計',
    yarnSub: '1玉 170 yd (155 m) 換算の目安',
    colCode: '記号',
    colColor: '色',
    colTiles: 'マス',
    colShare: '割合',
    colYarn: '必要糸量',
    writtenHeading: '斜め段ごとの文章パターン',
    writtenSub: '右下角（1段目）から左上角まで',
  },
  ko: {
    studioAria: 'C2C 대각선 코바늘 도안 메이커 스튜디오',
    step1Source: '1. 사진 변환 · 기본 도안',
    uploadBtn: '이미지 불러오기 (로컬)',
    uploadHint: 'JPG·PNG·WebP · 서버 업로드 없음',
    motifsLabel: '기본 도안',
    motifs: { blank: '빈 캔버스', heart: '하트', mountain: '산과 해', cat: '고양이' },
    maxColorsLabel: '최대 실 색상',
    fitContainLabel: '이미지 전체 맞추기',
    ditherLabel: '부드러운 디더링',
    step2Grid: '2. 격자 · 뜨개 규격',
    presetsLabel: '크기 프리셋',
    presets: {
      coaster: '12×12 티코스터',
      square: '16×16 모티브',
      pillow: '24×24 쿠션',
      lapghan: '32×24 무릎담요',
      afghan: '40×40 블랭킷',
    },
    widthLabel: '가로 칸수',
    heightLabel: '세로 칸수',
    stitchTypeLabel: 'C2C 블록 뜨기',
    stitchTypes: {
      standard_dc: '기본 C2C (한길긴뜨기)',
      mini_hdc: '미니 C2C (긴뜨기)',
    },
    termStandardLabel: '용어 표기',
    termStandards: { us: 'US 표기', uk: 'UK 표기' },
    tileSizeLabel: '한 칸 크기 (cm)',
    step3Paint: '3. 도안 수정 · 내보내기',
    mirrorLabel: '좌우 대칭',
    eraserLabel: '지우개 (MC)',
    showDiagGuidesLabel: '대각선 가이드선',
    clearBtn: '초기화',
    downloadPng: 'PNG 도안 저장',
    downloadTxt: '서술형 도안 (.txt)',
    downloadCsv: 'CSV 저장',
    copyWritten: '서술형 단 복사',
    copiedLabel: '✓ 복사됨',
    summarySize: '완성 크기',
    summaryTiles: '총 블록 수',
    summaryRows: '대각선 단수',
    summaryChanges: '실 교체 횟수',
    trackerHeading: '대각선 단 트래커',
    trackerPrev: '이전 단',
    trackerNext: '다음 단',
    trackerMarkDone: '완료 표시',
    trackerDone: '✓ 완료',
    phaseInc: '코늘림',
    phaseHold: '모서리',
    phaseDec: '코줄임',
    dirUpRight: '↗ 오른쪽 위 (겉)',
    dirDownLeft: '↙ 왼쪽 아래 (안)',
    canvasAria: '인터랙티브 C2C 대각선 코바늘 도안 캔버스',
    canvasTip: '오른쪽 아래(R1)에서 시작해 대각선으로 뜹니다. 칸을 클릭하거나 드래그해 색을 수정하세요.',
    yarnHeading: '실 소요량 · 블록 집계',
    yarnSub: '1볼 170 yd (155 m) 기준 추정치',
    colCode: '코드',
    colColor: '색상',
    colTiles: '블록',
    colShare: '비율',
    colYarn: '예상 실량',
    writtenHeading: '대각선 단별 서술형 도안',
    writtenSub: '오른쪽 아래(1단)부터 왼쪽 위까지',
  },
  es: {
    studioAria: 'Estudio de patrones de crochet C2C',
    step1Source: '1. Foto o motivo inicial',
    uploadBtn: 'Subir imagen (local)',
    uploadHint: 'JPG, PNG o WebP · 100% en tu navegador',
    motifsLabel: 'Motivos base',
    motifs: { blank: 'En blanco', heart: 'Corazón', mountain: 'Montaña', cat: 'Gato' },
    maxColorsLabel: 'Colores máximos',
    fitContainLabel: 'Ajustar imagen completa',
    ditherLabel: 'Tramado suave',
    step2Grid: '2. Cuadrícula y punto C2C',
    presetsLabel: 'Tamaños rápidos',
    presets: {
      coaster: '12×12 Cuadro',
      square: '16×16 Bloque',
      pillow: '24×24 Cojín',
      lapghan: '32×24 Manta sofá',
      afghan: '40×40 Manta grande',
    },
    widthLabel: 'Ancho (cuadros)',
    heightLabel: 'Alto (cuadros)',
    stitchTypeLabel: 'Tipo de bloque C2C',
    stitchTypes: {
      standard_dc: 'C2C estándar (punto alto)',
      mini_hdc: 'Mini C2C (medio punto alto)',
    },
    termStandardLabel: 'Términos',
    termStandards: { us: 'US', uk: 'UK' },
    tileSizeLabel: 'Tamaño cuadro (cm)',
    step3Paint: '3. Editar y exportar',
    mirrorLabel: 'Espejo I/D',
    eraserLabel: 'Borrador (MC)',
    showDiagGuidesLabel: 'Guías diagonales',
    clearBtn: 'Limpiar',
    downloadPng: 'Descargar gráfico PNG',
    downloadTxt: 'Descargar texto (.txt)',
    downloadCsv: 'Descargar CSV',
    copyWritten: 'Copiar filas escritas',
    copiedLabel: '✓ Copiado',
    summarySize: 'Tamaño final',
    summaryTiles: 'Total cuadros',
    summaryRows: 'Filas diagonales',
    summaryChanges: 'Cambios de color',
    trackerHeading: 'Seguimiento de fila diagonal',
    trackerPrev: 'Fila ant.',
    trackerNext: 'Fila sig.',
    trackerMarkDone: 'Marcar hecha',
    trackerDone: '✓ Hecha',
    phaseInc: 'AUM',
    phaseHold: 'GIRO',
    phaseDec: 'DISM',
    dirUpRight: '↗ Arriba-Der (LD)',
    dirDownLeft: '↙ Abajo-Izq (LR)',
    canvasAria: 'Lienzo interactivo de gráfico C2C diagonal',
    canvasTip: 'Empieza en la esquina inferior derecha (R1). Haz clic o arrastra para editar colores.',
    yarnHeading: 'Resumen de lana y cuadros',
    yarnSub: 'Estimado para ovillos de 170 yd (155 m)',
    colCode: 'Código',
    colColor: 'Color',
    colTiles: 'Cuadros',
    colShare: '%',
    colYarn: 'Lana est.',
    writtenHeading: 'Instrucciones escritas por fila diagonal',
    writtenSub: 'Desde esquina inferior derecha (Fila 1) hasta superior izquierda',
  },
  'pt-BR': {
    studioAria: 'Estúdio de gráficos de crochê C2C',
    step1Source: '1. Foto ou motivo inicial',
    uploadBtn: 'Enviar imagem (local)',
    uploadHint: 'JPG, PNG ou WebP · 100% no navegador',
    motifsLabel: 'Motivos prontos',
    motifs: { blank: 'Em branco', heart: 'Coração', mountain: 'Montanha', cat: 'Gato' },
    maxColorsLabel: 'Máx. de cores',
    fitContainLabel: 'Ajustar imagem inteira',
    ditherLabel: 'Pontilhado suave',
    step2Grid: '2. Grade e ponto C2C',
    presetsLabel: 'Tamanhos rápidos',
    presets: {
      coaster: '12×12 Quadrado',
      square: '16×16 Bloco',
      pillow: '24×24 Almofada',
      lapghan: '32×24 Manta sofá',
      afghan: '40×40 Manta grande',
    },
    widthLabel: 'Largura (blocos)',
    heightLabel: 'Altura (blocos)',
    stitchTypeLabel: 'Ponto do bloco C2C',
    stitchTypes: {
      standard_dc: 'C2C padrão (ponto alto)',
      mini_hdc: 'Mini C2C (meio ponto alto)',
    },
    termStandardLabel: 'Termos',
    termStandards: { us: 'US', uk: 'UK' },
    tileSizeLabel: 'Tamanho bloco (cm)',
    step3Paint: '3. Editar e exportar',
    mirrorLabel: 'Espelhar E/D',
    eraserLabel: 'Borracha (MC)',
    showDiagGuidesLabel: 'Guias diagonais',
    clearBtn: 'Limpar',
    downloadPng: 'Baixar gráfico PNG',
    downloadTxt: 'Baixar receita (.txt)',
    downloadCsv: 'Baixar CSV',
    copyWritten: 'Copiar carreiras',
    copiedLabel: '✓ Copiado',
    summarySize: 'Tamanho final',
    summaryTiles: 'Total de blocos',
    summaryRows: 'Carreiras diagonais',
    summaryChanges: 'Trocas de cor',
    trackerHeading: 'Rastreador de carreira diagonal',
    trackerPrev: 'Anterior',
    trackerNext: 'Próxima',
    trackerMarkDone: 'Marcar feita',
    trackerDone: '✓ Feita',
    phaseInc: 'AUM',
    phaseHold: 'CURVA',
    phaseDec: 'DIM',
    dirUpRight: '↗ Cima-Dir (LD)',
    dirDownLeft: '↙ Baixo-Esq (LA)',
    canvasAria: 'Grade interativa de crochê C2C diagonal',
    canvasTip: 'Comece no canto inferior direito (R1). Clique ou arraste para editar as cores.',
    yarnHeading: 'Resumo de fio e blocos',
    yarnSub: 'Estimativa para novelos de 170 yd (155 m)',
    colCode: 'Código',
    colColor: 'Cor',
    colTiles: 'Blocos',
    colShare: '%',
    colYarn: 'Fio est.',
    writtenHeading: 'Receita escrita por carreira diagonal',
    writtenSub: 'Do canto inferior direito (Carreira 1) ao superior esquerdo',
  },
  de: {
    studioAria: 'C2C-Häkelmuster-Studio',
    step1Source: '1. Foto oder Startmotiv',
    uploadBtn: 'Bild hochladen (lokal)',
    uploadHint: 'JPG, PNG oder WebP · 100 % im Browser',
    motifsLabel: 'Startmotive',
    motifs: { blank: 'Leer', heart: 'Herz', mountain: 'Berg', cat: 'Katze' },
    maxColorsLabel: 'Max. Farben',
    fitContainLabel: 'Ganzes Bild einpassen',
    ditherLabel: 'Sanftes Dithering',
    step2Grid: '2. Raster & C2C-Masche',
    presetsLabel: 'Schnellgrößen',
    presets: {
      coaster: '12×12 Untersetzer',
      square: '16×16 Quadrat',
      pillow: '24×24 Kissen',
      lapghan: '32×24 Schoßdecke',
      afghan: '40×40 Decke',
    },
    widthLabel: 'Breite (Blöcke)',
    heightLabel: 'Höhe (Blöcke)',
    stitchTypeLabel: 'C2C-Blockmasche',
    stitchTypes: {
      standard_dc: 'Standard C2C (Stäbchen)',
      mini_hdc: 'Mini C2C (Halbes Stb)',
    },
    termStandardLabel: 'Begriffe',
    termStandards: { us: 'US', uk: 'UK' },
    tileSizeLabel: 'Blockgröße (cm)',
    step3Paint: '3. Bearbeiten & Exportieren',
    mirrorLabel: 'L/R spiegeln',
    eraserLabel: 'Radierer (HG)',
    showDiagGuidesLabel: 'Diagonal-Linien',
    clearBtn: 'Leeren',
    downloadPng: 'Muster-PNG laden',
    downloadTxt: 'Anleitung (.txt) laden',
    downloadCsv: 'CSV laden',
    copyWritten: 'Reihen kopieren',
    copiedLabel: '✓ Kopiert',
    summarySize: 'Endgröße',
    summaryTiles: 'Blöcke gesamt',
    summaryRows: 'Diagonale Reihen',
    summaryChanges: 'Farbwechsel',
    trackerHeading: 'Diagonalreihen-Tracker',
    trackerPrev: 'Vorherige',
    trackerNext: 'Nächste',
    trackerMarkDone: 'Abhaken',
    trackerDone: '✓ Erledigt',
    phaseInc: 'ZUN',
    phaseHold: 'WEND',
    phaseDec: 'ABN',
    dirUpRight: '↗ Hoch-Rechts (Hinr.)',
    dirDownLeft: '↙ Runter-Links (Rückr.)',
    canvasAria: 'Interaktives diagonales C2C-Häkelraster',
    canvasTip: 'Unten rechts (R1) starten. Klicken oder ziehen, um Blockfarben zu ändern.',
    yarnHeading: 'Garn- & Blockübersicht',
    yarnSub: 'Schätzung für 170-yd-Knäuel (155 m)',
    colCode: 'Code',
    colColor: 'Farbe',
    colTiles: 'Blöcke',
    colShare: '%',
    colYarn: 'Ca. Garn',
    writtenHeading: 'Schriftliche Diagonalreihen-Anleitung',
    writtenSub: 'Von unten rechts (Reihe 1) bis oben links',
  },
  fr: {
    studioAria: 'Studio de grilles de crochet C2C',
    step1Source: '1. Photo ou motif de départ',
    uploadBtn: 'Importer une image (local)',
    uploadHint: 'JPG, PNG ou WebP · 100 % navigateur',
    motifsLabel: 'Motifs prêts',
    motifs: { blank: 'Vierge', heart: 'Cœur', mountain: 'Montagne', cat: 'Chat' },
    maxColorsLabel: 'Max. de couleurs',
    fitContainLabel: 'Ajuster l’image entière',
    ditherLabel: 'Tramage doux',
    step2Grid: '2. Grille & maille C2C',
    presetsLabel: 'Tailles rapides',
    presets: {
      coaster: '12×12 Carré',
      square: '16×16 Bloc',
      pillow: '24×24 Coussin',
      lapghan: '32×24 Plaid',
      afghan: '40×40 Grande couverture',
    },
    widthLabel: 'Largeur (blocs)',
    heightLabel: 'Hauteur (blocs)',
    stitchTypeLabel: 'Maille du bloc C2C',
    stitchTypes: {
      standard_dc: 'C2C standard (bride)',
      mini_hdc: 'Mini C2C (demi-bride)',
    },
    termStandardLabel: 'Termes',
    termStandards: { us: 'US', uk: 'UK' },
    tileSizeLabel: 'Taille bloc (cm)',
    step3Paint: '3. Éditer & exporter',
    mirrorLabel: 'Miroir G/D',
    eraserLabel: 'Gomme (CP)',
    showDiagGuidesLabel: 'Repères diagonaux',
    clearBtn: 'Effacer',
    downloadPng: 'Télécharger grille PNG',
    downloadTxt: 'Télécharger tutoriel (.txt)',
    downloadCsv: 'Télécharger CSV',
    copyWritten: 'Copier les rangs',
    copiedLabel: '✓ Copié',
    summarySize: 'Taille finale',
    summaryTiles: 'Total blocs',
    summaryRows: 'Rangs diagonaux',
    summaryChanges: 'Changements',
    trackerHeading: 'Suivi de rang diagonal',
    trackerPrev: 'Précédent',
    trackerNext: 'Suivant',
    trackerMarkDone: 'Marquer fait',
    trackerDone: '✓ Fait',
    phaseInc: 'AUG',
    phaseHold: 'VIR',
    phaseDec: 'DIM',
    dirUpRight: '↗ Haut-Droite (End.)',
    dirDownLeft: '↙ Bas-Gauche (Env.)',
    canvasAria: 'Grille interactive de crochet C2C diagonal',
    canvasTip: 'Commencez en bas à droite (R1). Cliquez ou glissez pour modifier les couleurs.',
    yarnHeading: 'Résumé de laine & blocs',
    yarnSub: 'Estimation pour pelotes de 170 yd (155 m)',
    colCode: 'Code',
    colColor: 'Couleur',
    colTiles: 'Blocs',
    colShare: '%',
    colYarn: 'Laine est.',
    writtenHeading: 'Instructions écrites rang par rang diagonal',
    writtenSub: 'Du coin inférieur droit (Rang 1) au coin supérieur gauche',
  },
};

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function C2cCrochetStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = C2C_COPY[locale] ?? C2C_COPY.en;

  const [width, setWidth] = useState(20);
  const [height, setHeight] = useState(20);
  const [stitchType, setStitchType] = useState<C2cStitchType>('standard_dc');
  const [termStandard, setTermStandard] = useState<C2cTermStandard>('us');
  const [tileSizeCm, setTileSizeCm] = useState(C2C_STITCH_SPECS.standard_dc.tileCm);
  const [maxColors, setMaxColors] = useState(5);
  const [fitContain, setFitContain] = useState(true);
  const [dither, setDither] = useState(false);

  const [sourceBuffer, setSourceBuffer] = useState<SourceBuffer | null>(null);
  const [palette, setPalette] = useState<C2cColor[]>([...C2C_DEFAULT_PALETTE]);
  const [grid, setGrid] = useState<Uint8Array>(() => buildC2cStarterMotif('heart', 20, 20));
  const [activeColorIdx, setActiveColorIdx] = useState(2);
  const [eraserMode, setEraserMode] = useState(false);
  const [mirrorMode, setMirrorMode] = useState(false);
  const [showDiagGuides, setShowDiagGuides] = useState(true);

  const [activeRowNumber, setActiveRowNumber] = useState(1);
  const [completedRows, setCompletedRows] = useState<Set<number>>(() => new Set());
  const [copiedFlag, setCopiedFlag] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const paintingRef = useRef(false);

  const recomputeFromSource = (
    buf: SourceBuffer | null,
    w: number,
    h: number,
    colors: number,
    contain: boolean,
    useDither: boolean,
  ) => {
    if (!buf) return;
    const { grid: nextGrid, palette: nextPalette } = quantizeImageToC2cGrid(
      buf.rgba,
      buf.width,
      buf.height,
      w,
      h,
      colors,
      { fitContain: contain, dither: useDither },
    );
    setPalette(nextPalette);
    setGrid(nextGrid);
    setActiveColorIdx((prev) => Math.min(prev, Math.max(0, nextPalette.length - 1)));
  };

  const diagonalRows = useMemo(
    () => generateC2cDiagonalRows(grid, width, height),
    [grid, width, height],
  );

  const safeActiveRowNumber = Math.max(1, Math.min(diagonalRows.length, activeRowNumber));
  const currentRow = diagonalRows[safeActiveRowNumber - 1] ?? diagonalRows[0];

  const yarnSummary = useMemo(
    () => summarizeC2cYarn(grid, palette, stitchType),
    [grid, palette, stitchType],
  );

  const colorChanges = useMemo(
    () => countC2cColorChanges(diagonalRows),
    [diagonalRows],
  );

  const finishedWidthCm = Math.round(width * tileSizeCm * 10) / 10;
  const finishedHeightCm = Math.round(height * tileSizeCm * 10) / 10;
  const finishedWidthIn = Math.round((finishedWidthCm / 2.54) * 10) / 10;
  const finishedHeightIn = Math.round((finishedHeightCm / 2.54) * 10) / 10;

  const activeCoordSet = useMemo(() => {
    const set = new Set<string>();
    if (currentRow) {
      for (const c of currentRow.coords) {
        set.add(`${c.x},${c.y}`);
      }
    }
    return set;
  }, [currentRow]);

  // Draw interactive preview canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maxBoardPx = 560;
    const cellPx = Math.max(10, Math.min(26, Math.floor(maxBoardPx / Math.max(width, height))));
    const padLeft = 34;
    const padTop = 26;
    const padRight = 36;
    const padBottom = 36;

    const totalW = padLeft + width * cellPx + padRight;
    const totalH = padTop + height * cellPx + padBottom;
    canvas.width = totalW;
    canvas.height = totalH;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalW, totalH);

    // Draw cells
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const colorIdx = grid[y * width + x] ?? 0;
        const hex = palette[colorIdx]?.hex ?? '#f4efe6';
        const px = padLeft + x * cellPx;
        const py = padTop + y * cellPx;
        ctx.fillStyle = hex;
        ctx.fillRect(px, py, cellPx, cellPx);

        if (activeCoordSet.has(`${x},${y}`)) {
          ctx.strokeStyle = '#ff5b3a';
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 1, py + 1, cellPx - 2, cellPx - 2);
        }
      }
    }

    // Subtle diagonal guides
    if (showDiagGuides) {
      ctx.save();
      ctx.strokeStyle = 'rgba(51, 70, 240, 0.22)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      for (let d = 0; d < width + height - 1; d += 5) {
        const row = diagonalRows[d];
        if (!row || row.coords.length === 0) continue;
        const first = row.coords[0];
        const last = row.coords[row.coords.length - 1];
        ctx.beginPath();
        ctx.moveTo(padLeft + (first.x + 0.5) * cellPx, padTop + (first.y + 0.5) * cellPx);
        ctx.lineTo(padLeft + (last.x + 0.5) * cellPx, padTop + (last.y + 0.5) * cellPx);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Gridlines (major every 5)
    for (let x = 0; x <= width; x++) {
      const fromRight = width - x;
      const isMajor = fromRight % 5 === 0;
      ctx.strokeStyle = isMajor ? '#334155' : '#cbd5e1';
      ctx.lineWidth = isMajor ? 1.4 : 0.7;
      ctx.beginPath();
      ctx.moveTo(padLeft + x * cellPx, padTop);
      ctx.lineTo(padLeft + x * cellPx, padTop + height * cellPx);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y++) {
      const fromBottom = height - y;
      const isMajor = fromBottom % 5 === 0;
      ctx.strokeStyle = isMajor ? '#334155' : '#cbd5e1';
      ctx.lineWidth = isMajor ? 1.4 : 0.7;
      ctx.beginPath();
      ctx.moveTo(padLeft, padTop + y * cellPx);
      ctx.lineTo(padLeft + width * cellPx, padTop + y * cellPx);
      ctx.stroke();
    }

    // Bottom & Right coordinate labels (counting from bottom-right C2C origin)
    ctx.fillStyle = '#475569';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let x = 0; x < width; x++) {
      const colFromRight = width - x;
      if (colFromRight === 1 || colFromRight % 5 === 0) {
        ctx.fillText(String(colFromRight), padLeft + (x + 0.5) * cellPx, padTop + height * cellPx + 6);
      }
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let y = 0; y < height; y++) {
      const rowFromBottom = height - y;
      if (rowFromBottom === 1 || rowFromBottom % 5 === 0) {
        ctx.fillText(String(rowFromBottom), padLeft + width * cellPx + 6, padTop + (y + 0.5) * cellPx);
      }
    }

    // R1 start badge at bottom-right
    ctx.fillStyle = '#ff5b3a';
    ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('R1 ↗', padLeft + width * cellPx + 4, padTop + height * cellPx + 6);
  }, [grid, width, height, palette, activeCoordSet, showDiagGuides, diagonalRows]);

  const applyMotif = (motif: C2cMotifId) => {
    setSourceBuffer(null);
    setPalette([...C2C_DEFAULT_PALETTE]);
    setGrid(buildC2cStarterMotif(motif, width, height));
    setCompletedRows(new Set());
    setActiveRowNumber(1);
  };

  const applyDimensions = (nextW: number, nextH: number) => {
    const w = clampC2cDimension(nextW, width);
    const h = clampC2cDimension(nextH, height);
    setWidth(w);
    setHeight(h);
    if (sourceBuffer) {
      recomputeFromSource(sourceBuffer, w, h, maxColors, fitContain, dither);
    } else {
      setGrid(createBlankC2cGrid(w, h, 0));
    }
    setActiveRowNumber(1);
    setCompletedRows(new Set());
  };

  const handleUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const off = document.createElement('canvas');
        const maxDim = 256;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        off.width = Math.max(1, Math.round(img.width * scale));
        off.height = Math.max(1, Math.round(img.height * scale));
        const ctx = off.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, off.width, off.height);
        const data = ctx.getImageData(0, 0, off.width, off.height);
        const buf = { width: off.width, height: off.height, rgba: data.data };
        setSourceBuffer(buf);
        recomputeFromSource(buf, width, height, maxColors, fitContain, dither);
        setCompletedRows(new Set());
        setActiveRowNumber(1);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const paintCellFromPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const maxBoardPx = 560;
    const cellPx = Math.max(10, Math.min(26, Math.floor(maxBoardPx / Math.max(width, height))));
    const padLeft = 34;
    const padTop = 26;

    const cx = Math.floor(((clientX - rect.left) * scaleX - padLeft) / cellPx);
    const cy = Math.floor(((clientY - rect.top) * scaleY - padTop) / cellPx);
    if (cx < 0 || cx >= width || cy < 0 || cy >= height) return;

    const paintValue = eraserMode ? 0 : activeColorIdx;
    setGrid((prev) => {
      const mirrorX = width - 1 - cx;
      if (prev[cy * width + cx] === paintValue && (!mirrorMode || prev[cy * width + mirrorX] === paintValue)) {
        return prev;
      }
      const next = new Uint8Array(prev);
      next[cy * width + cx] = paintValue;
      if (mirrorMode) {
        next[cy * width + mirrorX] = paintValue;
      }
      return next;
    });
  };

  const writtenLines = useMemo(
    () =>
      diagonalRows.map((r) =>
        formatC2cRowWritten(r, palette, {
          termStandard,
          stitchType,
          incLabel: copy.phaseInc,
          holdLabel: copy.phaseHold,
          decLabel: copy.phaseDec,
        }),
      ),
    [diagonalRows, palette, termStandard, stitchType, copy.phaseInc, copy.phaseHold, copy.phaseDec],
  );

  const handleDownloadPng = () => {
    const cellPx = 24;
    const pad = 48;
    const legendRows = Math.ceil(yarnSummary.length / 3);
    const legendH = 60 + legendRows * 28;
    const out = document.createElement('canvas');
    out.width = pad * 2 + width * cellPx;
    out.height = pad * 2 + height * cellPx + legendH;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 15px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(
      `Pixvael C2C Crochet Chart · ${width}×${height} (${finishedWidthCm}×${finishedHeightCm} cm) · ${C2C_STITCH_SPECS[stitchType][termStandard === 'us' ? 'usAbbrev' : 'ukAbbrev']}`,
      pad,
      26,
    );

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = grid[y * width + x] ?? 0;
        ctx.fillStyle = palette[idx]?.hex ?? '#f4efe6';
        ctx.fillRect(pad + x * cellPx, pad + y * cellPx, cellPx, cellPx);
      }
    }

    for (let x = 0; x <= width; x++) {
      const major = (width - x) % 5 === 0;
      ctx.strokeStyle = major ? '#1e293b' : '#cbd5e1';
      ctx.lineWidth = major ? 1.5 : 0.7;
      ctx.beginPath();
      ctx.moveTo(pad + x * cellPx, pad);
      ctx.lineTo(pad + x * cellPx, pad + height * cellPx);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y++) {
      const major = (height - y) % 5 === 0;
      ctx.strokeStyle = major ? '#1e293b' : '#cbd5e1';
      ctx.lineWidth = major ? 1.5 : 0.7;
      ctx.beginPath();
      ctx.moveTo(pad, pad + y * cellPx);
      ctx.lineTo(pad + width * cellPx, pad + y * cellPx);
      ctx.stroke();
    }

    // Coordinate labels
    ctx.fillStyle = '#334155';
    ctx.font = '600 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let x = 0; x < width; x++) {
      const n = width - x;
      if (n === 1 || n % 5 === 0) {
        ctx.fillText(String(n), pad + (x + 0.5) * cellPx, pad + height * cellPx + 14);
      }
    }
    ctx.textAlign = 'left';
    for (let y = 0; y < height; y++) {
      const n = height - y;
      if (n === 1 || n % 5 === 0) {
        ctx.fillText(String(n), pad + width * cellPx + 6, pad + (y + 0.5) * cellPx + 3);
      }
    }

    // Legend
    const legendTop = pad + height * cellPx + 34;
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('Yarn Color Key (Start R1 at bottom-right ↗)', pad, legendTop);

    const colW = Math.floor((out.width - pad * 2) / 3);
    yarnSummary.forEach((entry, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const lx = pad + col * colW;
      const ly = legendTop + 18 + row * 26;
      ctx.fillStyle = entry.color.hex;
      ctx.fillRect(lx, ly, 16, 16);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly, 16, 16);
      ctx.fillStyle = '#1e293b';
      ctx.font = '500 11px ui-monospace, monospace';
      ctx.fillText(
        `${entry.color.code} (${entry.tileCount} tiles · ~${entry.estimatedYards} yd)`,
        lx + 22,
        ly + 12,
      );
    });

    out.toBlob((blob) => {
      if (blob) triggerBlobDownload(blob, `c2c-crochet-chart-${width}x${height}.png`);
    }, 'image/png');
  };

  const handleDownloadTxt = () => {
    const header = [
      `Pixvael C2C Crochet Written Pattern (${width}x${height})`,
      `Stitch: ${C2C_STITCH_SPECS[stitchType][termStandard === 'us' ? 'usAbbrev' : 'ukAbbrev']} (${termStandard.toUpperCase()} terms)`,
      `Estimated finished size: ${finishedWidthCm} x ${finishedHeightCm} cm (${finishedWidthIn} x ${finishedHeightIn} in)`,
      `Start at bottom-right corner (Row 1).`,
      '',
    ];
    const blob = new Blob([[...header, ...writtenLines].join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    triggerBlobDownload(blob, `c2c-written-pattern-${width}x${height}.txt`);
  };

  const handleDownloadCsv = () => {
    const csv = buildC2cCsv({
      width,
      height,
      stitchType,
      tileSizeCm,
      termStandard,
      palette,
      summary: yarnSummary,
      rows: diagonalRows,
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    triggerBlobDownload(blob, `c2c-crochet-spec-${width}x${height}.csv`);
  };

  const handleCopyWritten = async () => {
    try {
      await navigator.clipboard.writeText(writtenLines.join('\n'));
      setCopiedFlag(true);
      setTimeout(() => setCopiedFlag(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <section
      aria-label={copy.studioAria}
      className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Left Controls */}
        <aside className="space-y-5 rounded-xl border border-st-line bg-st-surface p-5">
          {/* Step 1: Source */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step1Source}</h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handleUpload(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-lg border border-st-line bg-st-sunken px-3 py-2 text-xs font-medium text-st-ink transition-colors hover:border-st-accent"
            >
              {copy.uploadBtn}
            </button>
            <p className="text-[11px] text-st-ink-3">{copy.uploadHint}</p>

            <div>
              <p className="mb-1.5 text-xs font-medium text-st-ink-2">{copy.motifsLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['blank', 'heart', 'mountain', 'cat'] as C2cMotifId[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => applyMotif(m)}
                    className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs font-medium text-st-ink transition-colors hover:border-st-accent"
                  >
                    {copy.motifs[m]}
                  </button>
                ))}
              </div>
            </div>

            {sourceBuffer && (
              <div className="space-y-2 rounded-lg border border-st-line bg-st-sunken p-3">
                <label className="flex items-center justify-between text-xs text-st-ink-2">
                  <span>{copy.maxColorsLabel}: {maxColors}</span>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    value={maxColors}
                    onChange={(e) => {
                      const next = clampC2cMaxColors(Number(e.target.value));
                      setMaxColors(next);
                      recomputeFromSource(sourceBuffer, width, height, next, fitContain, dither);
                    }}
                    className="w-28"
                  />
                </label>
                <label className="flex items-center gap-2 text-xs text-st-ink-2">
                  <input
                    type="checkbox"
                    checked={fitContain}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setFitContain(next);
                      recomputeFromSource(sourceBuffer, width, height, maxColors, next, dither);
                    }}
                  />
                  <span>{copy.fitContainLabel}</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-st-ink-2">
                  <input
                    type="checkbox"
                    checked={dither}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setDither(next);
                      recomputeFromSource(sourceBuffer, width, height, maxColors, fitContain, next);
                    }}
                  />
                  <span>{copy.ditherLabel}</span>
                </label>
              </div>
            )}
          </div>

          <hr className="border-st-line" />

          {/* Step 2: Grid & Stitch */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step2Grid}</h2>
            <div>
              <p className="mb-1.5 text-xs font-medium text-st-ink-2">{copy.presetsLabel}</p>
              <div className="flex flex-wrap gap-1.5">
                {C2C_GRID_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyDimensions(p.width, p.height)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                      width === p.width && height === p.height
                        ? 'border-st-accent bg-st-accent text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2 hover:border-st-accent'
                    }`}
                  >
                    {copy.presets[p.id]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs text-st-ink-2">
                {copy.widthLabel}
                <input
                  type="number"
                  min={6}
                  max={60}
                  value={width}
                  onChange={(e) => applyDimensions(Number(e.target.value), height)}
                  className="mt-1 w-full rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink"
                />
              </label>
              <label className="text-xs text-st-ink-2">
                {copy.heightLabel}
                <input
                  type="number"
                  min={6}
                  max={60}
                  value={height}
                  onChange={(e) => applyDimensions(width, Number(e.target.value))}
                  className="mt-1 w-full rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['standard_dc', 'mini_hdc'] as C2cStitchType[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStitchType(st);
                    setTileSizeCm(C2C_STITCH_SPECS[st].tileCm);
                  }}
                  className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                    stitchType === st
                      ? 'border-st-accent bg-st-accent text-white'
                      : 'border-st-line bg-st-sunken text-st-ink-2'
                  }`}
                >
                  {copy.stitchTypes[st]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs text-st-ink-2">
                {copy.termStandardLabel}
                <select
                  value={termStandard}
                  onChange={(e) => setTermStandard(e.target.value as C2cTermStandard)}
                  className="mt-1 w-full rounded-md border border-st-line bg-st-sunken px-2 py-1.5 text-xs text-st-ink"
                >
                  <option value="us">{copy.termStandards.us}</option>
                  <option value="uk">{copy.termStandards.uk}</option>
                </select>
              </label>
              <label className="text-xs text-st-ink-2">
                {copy.tileSizeLabel}
                <input
                  type="number"
                  step={0.1}
                  min={0.8}
                  max={4}
                  value={tileSizeCm}
                  onChange={(e) => setTileSizeCm(clampTileSizeCm(Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink"
                />
              </label>
            </div>
          </div>

          <hr className="border-st-line" />

          {/* Step 3: Paint & Export */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step3Paint}</h2>
            <div className="flex flex-wrap gap-1.5">
              {palette.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  title={`${c.code} · ${c.name}`}
                  onClick={() => {
                    setActiveColorIdx(idx);
                    setEraserMode(false);
                  }}
                  className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-mono ${
                    !eraserMode && activeColorIdx === idx
                      ? 'border-st-accent ring-2 ring-st-accent/40'
                      : 'border-st-line'
                  }`}
                >
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-sm border border-black/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.code}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-st-ink-2">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={mirrorMode}
                  onChange={(e) => setMirrorMode(e.target.checked)}
                />
                <span>{copy.mirrorLabel}</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={eraserMode}
                  onChange={(e) => setEraserMode(e.target.checked)}
                />
                <span>{copy.eraserLabel}</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showDiagGuides}
                  onChange={(e) => setShowDiagGuides(e.target.checked)}
                />
                <span>{copy.showDiagGuidesLabel}</span>
              </label>
              <button
                type="button"
                onClick={() => applyMotif('blank')}
                className="ml-auto rounded border border-st-line px-2 py-0.5 text-[11px] text-st-ink-2 hover:text-st-ink"
              >
                {copy.clearBtn}
              </button>
            </div>

            <div className="grid gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full rounded-lg bg-st-accent px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                {copy.downloadPng}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="rounded-lg border border-st-line bg-st-sunken px-2.5 py-2 text-xs font-medium text-st-ink hover:border-st-accent"
                >
                  {copy.downloadTxt}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="rounded-lg border border-st-line bg-st-sunken px-2.5 py-2 text-xs font-medium text-st-ink hover:border-st-accent"
                >
                  {copy.downloadCsv}
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Canvas & Tracker */}
        <div className="space-y-5">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summarySize}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {finishedWidthCm}×{finishedHeightCm} cm
              </p>
              <p className="text-[11px] text-st-ink-3">
                {finishedWidthIn}×{finishedHeightIn} in
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryTiles}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {width * height}
              </p>
              <p className="text-[11px] text-st-ink-3">
                {width}×{height}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryRows}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {diagonalRows.length}
              </p>
              <p className="text-[11px] text-st-ink-3">W + H − 1</p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryChanges}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-st-ink">
                {colorChanges}
              </p>
              <p className="text-[11px] text-st-ink-3">
                {C2C_STITCH_SPECS[stitchType][termStandard === 'us' ? 'usAbbrev' : 'ukAbbrev']}
              </p>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="flex justify-center overflow-x-auto">
              <canvas
                ref={canvasRef}
                aria-label={copy.canvasAria}
                onPointerDown={(e) => {
                  paintingRef.current = true;
                  paintCellFromPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (paintingRef.current) paintCellFromPointer(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  paintingRef.current = false;
                }}
                onPointerLeave={() => {
                  paintingRef.current = false;
                }}
                className="max-w-full cursor-crosshair touch-none rounded border border-st-line"
              />
            </div>
            <p className="mt-2.5 text-center text-xs text-st-ink-3">{copy.canvasTip}</p>
          </div>

          {/* Diagonal Row Tracker */}
          {currentRow && (
            <div className="rounded-xl border border-st-line bg-st-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-st-ink">{copy.trackerHeading}</h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeActiveRowNumber <= 1}
                    onClick={() => setActiveRowNumber((r) => Math.max(1, r - 1))}
                    className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                  >
                    {copy.trackerPrev}
                  </button>
                  <span className="font-mono text-xs font-semibold text-st-ink">
                    {safeActiveRowNumber} / {diagonalRows.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeActiveRowNumber >= diagonalRows.length}
                    onClick={() =>
                      setActiveRowNumber((r) => Math.min(diagonalRows.length, r + 1))
                    }
                    className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                  >
                    {copy.trackerNext}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCompletedRows((prev) => {
                        const next = new Set(prev);
                        if (next.has(safeActiveRowNumber)) {
                          next.delete(safeActiveRowNumber);
                        } else {
                          next.add(safeActiveRowNumber);
                        }
                        return next;
                      })
                    }
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                      completedRows.has(safeActiveRowNumber)
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : 'border-st-line bg-st-sunken text-st-ink'
                    }`}
                  >
                    {completedRows.has(safeActiveRowNumber)
                      ? copy.trackerDone
                      : copy.trackerMarkDone}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-st-sunken px-2 py-0.5 font-mono font-semibold text-st-ink">
                  {currentRow.phase === 'INC'
                    ? copy.phaseInc
                    : currentRow.phase === 'HOLD'
                      ? copy.phaseHold
                      : copy.phaseDec}
                </span>
                <span className="text-st-ink-2">
                  {currentRow.direction === 'up_right'
                    ? copy.dirUpRight
                    : copy.dirDownLeft}
                </span>
                <span className="font-mono text-st-ink-3">
                  ({currentRow.tileCount})
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {currentRow.runs.map((run, idx) => {
                  const color = palette[run.colorIndex];
                  return (
                    <span
                      key={`${idx}-${run.colorIndex}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-st-line bg-st-sunken px-2 py-1 font-mono text-xs text-st-ink"
                    >
                      <span
                        className="inline-block h-3 w-3 rounded-sm border border-black/20"
                        style={{ backgroundColor: color?.hex ?? '#f4efe6' }}
                      />
                      <span>
                        {run.count}× {color?.code ?? `C${run.colorIndex}`}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Yarn Summary & Written Rows */}
          <div className="grid gap-5 xl:grid-cols-2">
            <div className="rounded-xl border border-st-line bg-st-surface p-4">
              <h2 className="text-sm font-semibold text-st-ink">{copy.yarnHeading}</h2>
              <p className="mt-0.5 text-[11px] text-st-ink-3">{copy.yarnSub}</p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-st-line text-[11px] text-st-ink-3">
                      <th className="py-1.5 pr-2">{copy.colCode}</th>
                      <th className="py-1.5 pr-2">{copy.colColor}</th>
                      <th className="py-1.5 pr-2">{copy.colTiles}</th>
                      <th className="py-1.5 pr-2">{copy.colShare}</th>
                      <th className="py-1.5">{copy.colYarn}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yarnSummary.map((s) => (
                      <tr key={s.colorIndex} className="border-b border-st-line/50">
                        <td className="py-1.5 pr-2 font-mono font-semibold text-st-ink">
                          {s.color.code}
                        </td>
                        <td className="py-1.5 pr-2">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="inline-block h-3 w-3 rounded-sm border border-black/20"
                              style={{ backgroundColor: s.color.hex }}
                            />
                            <span className="text-st-ink-2">{s.color.hex}</span>
                          </span>
                        </td>
                        <td className="py-1.5 pr-2 font-mono">{s.tileCount}</td>
                        <td className="py-1.5 pr-2 font-mono text-st-ink-3">
                          {s.sharePercent}%
                        </td>
                        <td className="py-1.5 font-mono text-st-ink-2">
                          {s.estimatedYards} yd ({s.estimatedSkeins}×)
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-st-line bg-st-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-st-ink">{copy.writtenHeading}</h2>
                  <p className="mt-0.5 text-[11px] text-st-ink-3">{copy.writtenSub}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyWritten}
                  className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1 text-xs font-medium text-st-ink hover:border-st-accent"
                >
                  {copiedFlag ? copy.copiedLabel : copy.copyWritten}
                </button>
              </div>
              <ol className="mt-3 max-h-64 space-y-1 overflow-y-auto rounded-lg border border-st-line bg-st-sunken p-2.5 font-mono text-[11px] text-st-ink-2">
                {writtenLines.map((line, i) => {
                  const rowNum = i + 1;
                  const isActive = rowNum === safeActiveRowNumber;
                  return (
                    <li key={rowNum}>
                      <button
                        type="button"
                        onClick={() => setActiveRowNumber(rowNum)}
                        className={`w-full rounded px-1.5 py-0.5 text-left transition-colors ${
                          isActive
                            ? 'bg-st-accent text-white'
                            : completedRows.has(rowNum)
                              ? 'text-emerald-600 line-through'
                              : 'hover:bg-st-surface'
                        }`}
                      >
                        {line}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
