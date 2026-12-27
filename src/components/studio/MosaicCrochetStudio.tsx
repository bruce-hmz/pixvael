'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  MOSAIC_GAUGE_SPECS,
  MOSAIC_GRID_PRESETS,
  MOSAIC_PALETTE_PRESETS,
  buildMosaicCsv,
  buildMosaicStarterMotif,
  clampMosaicHeight,
  clampMosaicWidth,
  createBlankMosaicXGrid,
  formatMosaicRowWritten,
  generateMosaicRows,
  getMosaicRowColor,
  quantizeImageToMosaicX,
  resolveMosaicVisualGrid,
  summarizeMosaicYarn,
  type MosaicMotifId,
  type MosaicTermStandard,
  type MosaicYarnWeight,
} from '@/lib/mosaic-crochet';

type SourceBuffer = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
};

type MosaicCopy = {
  studioAria: string;
  step1Source: string;
  uploadBtn: string;
  uploadHint: string;
  motifsLabel: string;
  motifs: Record<MosaicMotifId, string>;
  fitContainLabel: string;
  ditherLabel: string;
  step2Grid: string;
  presetsLabel: string;
  presets: Record<'coaster' | 'cushion' | 'runner' | 'throw', string>;
  widthLabel: string;
  heightLabel: string;
  palettePresetsLabel: string;
  colorALabel: string;
  colorBLabel: string;
  yarnWeightLabel: string;
  yarnWeights: Record<MosaicYarnWeight, string>;
  termStandardLabel: string;
  termStandards: Record<MosaicTermStandard, string>;
  step3Edit: string;
  paintXLabel: string;
  eraseXLabel: string;
  mirrorLabel: string;
  showXLabel: string;
  showGuidesLabel: string;
  clearBtn: string;
  downloadPng: string;
  downloadTxt: string;
  downloadCsv: string;
  copyWritten: string;
  copiedLabel: string;
  summarySize: string;
  summaryStitches: string;
  summaryXCount: string;
  summaryRows: string;
  trackerHeading: string;
  trackerPrev: string;
  trackerNext: string;
  trackerMarkDone: string;
  trackerDone: string;
  colorABadge: string;
  colorBBadge: string;
  canvasAria: string;
  canvasTip: string;
  yarnHeading: string;
  yarnSub: string;
  colColor: string;
  colBlo: string;
  colFlo: string;
  colBorder: string;
  colYarn: string;
  writtenHeading: string;
  writtenSub: string;
};

const MOSAIC_COPY: Record<Locale, MosaicCopy> = {
  en: {
    studioAria: 'Overlay mosaic crochet pattern maker studio',
    step1Source: '1. Photo or starter motif',
    uploadBtn: 'Upload image (local)',
    uploadHint: 'JPG, PNG, or WebP · 100% browser-local',
    motifsLabel: 'Starter motifs',
    motifs: { blank: 'Blank', diamond: 'Diamond', chevron: 'Chevron', heart: 'Heart' },
    fitContainLabel: 'Fit whole image',
    ditherLabel: '2-color dithering',
    step2Grid: '2. Mosaic grid & colors',
    presetsLabel: 'Chart presets',
    presets: {
      coaster: '16×16 Block',
      cushion: '24×24 Cushion',
      runner: '32×24 Runner',
      throw: '40×40 Throw',
    },
    widthLabel: 'Width (sts)',
    heightLabel: 'Rows (H)',
    palettePresetsLabel: 'Yarn presets',
    colorALabel: 'Color A (Odd)',
    colorBLabel: 'Color B (Even)',
    yarnWeightLabel: 'Yarn weight',
    yarnWeights: { dk: 'DK (3)', worsted: 'Worsted (4)', bulky: 'Bulky (5)' },
    termStandardLabel: 'Crochet terms',
    termStandards: { us: 'US Terms', uk: 'UK Terms' },
    step3Edit: '3. Place X (flo dc) & export',
    paintXLabel: 'Draw X (flo)',
    eraseXLabel: 'Erase X (blo)',
    mirrorLabel: 'Mirror L/R',
    showXLabel: 'Show X symbols',
    showGuidesLabel: '5×5 guide lines',
    clearBtn: 'Clear',
    downloadPng: 'Download PNG chart',
    downloadTxt: 'Download written (.txt)',
    downloadCsv: 'Download CSV',
    copyWritten: 'Copy written rows',
    copiedLabel: '✓ Copied',
    summarySize: 'Finished size',
    summaryStitches: 'Total stitches',
    summaryXCount: 'Drop-down X (flo)',
    summaryRows: 'Mosaic rows',
    trackerHeading: 'Row-by-row mosaic tracker',
    trackerPrev: 'Prev row',
    trackerNext: 'Next row',
    trackerMarkDone: 'Mark done',
    trackerDone: '✓ Done',
    colorABadge: 'Color A',
    colorBBadge: 'Color B',
    canvasAria: 'Interactive overlay mosaic crochet X chart',
    canvasTip: 'Rows 1–2 are foundation/setup; click or drag from Row 3 upward to place or erase X (flo dc) stitches.',
    yarnHeading: 'Yarn & stitch count summary',
    yarnSub: 'Includes border stitches (BS) · 170 yd (155 m) skeins',
    colColor: 'Yarn',
    colBlo: 'blo',
    colFlo: 'flo (X)',
    colBorder: 'BS',
    colYarn: 'Est. yarn',
    writtenHeading: 'Row-by-row written instructions',
    writtenSub: 'Bottom-up (Row 1 to top), worked right-to-left on RS',
  },
  ja: {
    studioAria: 'オーバーレイ・モザイククロッシェ編み図スタジオ',
    step1Source: '1. 画像変換・見本図案',
    uploadBtn: '画像を読み込む（ローカル）',
    uploadHint: 'JPG・PNG・WebP対応 · サーバー送信なし',
    motifsLabel: '見本パターン',
    motifs: { blank: '白紙', diamond: 'ダイヤ', chevron: 'シェブロン', heart: 'ハート' },
    fitContainLabel: '画像全体を表示',
    ditherLabel: '2色ディザリング',
    step2Grid: '2. グリッド・配色設定',
    presetsLabel: 'サイズプリセット',
    presets: {
      coaster: '16×16 モチーフ',
      cushion: '24×24 クッション',
      runner: '32×24 ランナー',
      throw: '40×40 ブランケット',
    },
    widthLabel: '幅（目数）',
    heightLabel: '高さ（段数）',
    palettePresetsLabel: '配色プリセット',
    colorALabel: '糸A（奇数段）',
    colorBLabel: '糸B（偶数段）',
    yarnWeightLabel: '毛糸の太さ',
    yarnWeights: { dk: '合太 (DK)', worsted: '並太 (Worsted)', bulky: '極太 (Bulky)' },
    termStandardLabel: '編み図表記',
    termStandards: { us: 'US 表記', uk: 'UK 表記' },
    step3Edit: '3. X（長編み）編集・保存',
    paintXLabel: 'X を配置',
    eraseXLabel: 'X を消す',
    mirrorLabel: '左右対称',
    showXLabel: 'X 記号を表示',
    showGuidesLabel: '5×5 ガイド線',
    clearBtn: 'クリア',
    downloadPng: 'PNG編み図を保存',
    downloadTxt: '文章パターン (.txt)',
    downloadCsv: 'CSV仕様を保存',
    copyWritten: '文章パターンをコピー',
    copiedLabel: '✓ コピー済み',
    summarySize: '仕上がり目安',
    summaryStitches: '総目数',
    summaryXCount: 'X（表引き上げ長編み）',
    summaryRows: '総段数',
    trackerHeading: '段数トラッカー',
    trackerPrev: '前の段',
    trackerNext: '次の段',
    trackerMarkDone: '完了にする',
    trackerDone: '✓ 完了',
    colorABadge: '糸A',
    colorBBadge: '糸B',
    canvasAria: 'インタラクティブ・モザイク編み図キャンバス',
    canvasTip: '1〜2段目は土台段です。3段目以降をクリック／ドラッグして X（手前鎖の細・長編み）を配置します。',
    yarnHeading: '糸別目数・必要量まとめ',
    yarnSub: '両端の縁編み（BS）含む · 1玉 170yd (155m) 換算',
    colColor: '配色',
    colBlo: '奥鎖 (blo)',
    colFlo: 'X (flo)',
    colBorder: '縁 (BS)',
    colYarn: '必要糸量',
    writtenHeading: '段ごとの文章パターン',
    writtenSub: '下から上（1段目〜最終段）へ表側（RS）を右から左に編みます',
  },
  ko: {
    studioAria: '오버레이 모자이크 코바늘 도안 스튜디오',
    step1Source: '1. 이미지 변환 및 기본 도안',
    uploadBtn: '이미지 업로드 (로컬)',
    uploadHint: 'JPG, PNG, WebP 지원 · 서버 전송 없음',
    motifsLabel: '기본 모티프',
    motifs: { blank: '빈 도안', diamond: '다이아', chevron: '쉐브론', heart: '하트' },
    fitContainLabel: '전체 이미지 맞춤',
    ditherLabel: '2색 디더링',
    step2Grid: '2. 격자 및 실 색상 설정',
    presetsLabel: '도안 프리셋',
    presets: {
      coaster: '16×16 모티프',
      cushion: '24×24 쿠션',
      runner: '32×24 러너',
      throw: '40×40 블랭킷',
    },
    widthLabel: '가로 (코)',
    heightLabel: '세로 (단)',
    palettePresetsLabel: '배색 프리셋',
    colorALabel: '실 A (홀수단)',
    colorBLabel: '실 B (짝수단)',
    yarnWeightLabel: '실 굵기',
    yarnWeights: { dk: 'DK (합사)', worsted: 'Worsted (중간)', bulky: 'Bulky (굵은실)' },
    termStandardLabel: '코바늘 표기',
    termStandards: { us: 'US 표기', uk: 'UK 표기' },
    step3Edit: '3. X 표시 편집 및 저장',
    paintXLabel: 'X 그리기',
    eraseXLabel: 'X 지우기',
    mirrorLabel: '좌우 대칭',
    showXLabel: 'X 기호 보기',
    showGuidesLabel: '5×5 기준선',
    clearBtn: '초기화',
    downloadPng: 'PNG 도안 저장',
    downloadTxt: '서술형 도안 (.txt)',
    downloadCsv: 'CSV 저장',
    copyWritten: '서술형 도안 복사',
    copiedLabel: '✓ 복사됨',
    summarySize: '예상 크기',
    summaryStitches: '총 코 수',
    summaryXCount: 'X (앞걸어 긴뜨기)',
    summaryRows: '총 단수',
    trackerHeading: '단별 진행 트래커',
    trackerPrev: '이전 단',
    trackerNext: '다음 단',
    trackerMarkDone: '완료 표시',
    trackerDone: '✓ 완료',
    colorABadge: '실 A',
    colorBBadge: '실 B',
    canvasAria: '인터랙티브 모자이크 코바늘 X 도안 캔버스',
    canvasTip: '1~2단은 기초단입니다. 3단부터 클릭하거나 드래그하여 X(flo dc) 코를 배치하세요.',
    yarnHeading: '색상별 코 수 및 실 소요량',
    yarnSub: '양끝 테두리 코(BS) 포함 · 1볼 170yd (155m) 기준',
    colColor: '색상',
    colBlo: '뒷고리 (blo)',
    colFlo: 'X (flo)',
    colBorder: '테두리',
    colYarn: '예상 실',
    writtenHeading: '단별 서술형 코바늘 도안',
    writtenSub: '아래(1단)에서 위로, 겉면(RS) 기준 오른쪽에서 왼쪽으로 진행',
  },
  es: {
    studioAria: 'Estudio de patrones de crochet mosaico overlay',
    step1Source: '1. Foto o motivo inicial',
    uploadBtn: 'Subir imagen (local)',
    uploadHint: 'JPG, PNG o WebP · 100% en tu navegador',
    motifsLabel: 'Motivos base',
    motifs: { blank: 'En blanco', diamond: 'Rombo', chevron: 'Chevrón', heart: 'Corazón' },
    fitContainLabel: 'Ajustar imagen completa',
    ditherLabel: 'Tramado 2 colores',
    step2Grid: '2. Cuadrícula y colores',
    presetsLabel: 'Tamaños sugeridos',
    presets: {
      coaster: '16×16 Bloque',
      cushion: '24×24 Cojín',
      runner: '32×24 Camino',
      throw: '40×40 Manta',
    },
    widthLabel: 'Ancho (pts)',
    heightLabel: 'Filas (H)',
    palettePresetsLabel: 'Paletas de hilo',
    colorALabel: 'Color A (Impar)',
    colorBLabel: 'Color B (Par)',
    yarnWeightLabel: 'Grosor del hilo',
    yarnWeights: { dk: 'DK (3)', worsted: 'Estambre (4)', bulky: 'Grueso (5)' },
    termStandardLabel: 'Términos',
    termStandards: { us: 'Términos US', uk: 'Términos UK' },
    step3Edit: '3. Editar X y exportar',
    paintXLabel: 'Dibujar X',
    eraseXLabel: 'Borrar X',
    mirrorLabel: 'Espejo I/D',
    showXLabel: 'Mostrar símbolos X',
    showGuidesLabel: 'Guías 5×5',
    clearBtn: 'Limpiar',
    downloadPng: 'Descargar gráfico PNG',
    downloadTxt: 'Descargar texto (.txt)',
    downloadCsv: 'Descargar CSV',
    copyWritten: 'Copiar filas escritas',
    copiedLabel: '✓ Copiado',
    summarySize: 'Tamaño final',
    summaryStitches: 'Puntos totales',
    summaryXCount: 'Puntos X (flo)',
    summaryRows: 'Filas mosaico',
    trackerHeading: 'Seguimiento fila por fila',
    trackerPrev: 'Fila ant.',
    trackerNext: 'Fila sig.',
    trackerMarkDone: 'Marcar lista',
    trackerDone: '✓ Lista',
    colorABadge: 'Color A',
    colorBBadge: 'Color B',
    canvasAria: 'Gráfico interactivo de crochet mosaico con símbolos X',
    canvasTip: 'Las filas 1–2 son de base; haz clic o arrastra desde la Fila 3 hacia arriba para colocar o quitar puntos X.',
    yarnHeading: 'Resumen de hilos y puntos',
    yarnSub: 'Incluye puntos de borde (BS) · madejas de 170 yd (155 m)',
    colColor: 'Color',
    colBlo: 'blo',
    colFlo: 'flo (X)',
    colBorder: 'BS',
    colYarn: 'Hilo est.',
    writtenHeading: 'Instrucciones escritas fila por fila',
    writtenSub: 'De abajo arriba (Fila 1 al tope), tejido de derecha a izquierda',
  },
  'pt-BR': {
    studioAria: 'Estúdio de gráficos de crochê mosaico overlay',
    step1Source: '1. Foto ou motivo inicial',
    uploadBtn: 'Enviar imagem (local)',
    uploadHint: 'JPG, PNG ou WebP · 100% no navegador',
    motifsLabel: 'Motivos prontos',
    motifs: { blank: 'Em branco', diamond: 'Losango', chevron: 'Chevron', heart: 'Coração' },
    fitContainLabel: 'Ajustar imagem inteira',
    ditherLabel: 'Pontilhado 2 cores',
    step2Grid: '2. Grade e cores do fio',
    presetsLabel: 'Tamanhos prontos',
    presets: {
      coaster: '16×16 Bloco',
      cushion: '24×24 Almofada',
      runner: '32×24 Trilha',
      throw: '40×40 Manta',
    },
    widthLabel: 'Largura (pts)',
    heightLabel: 'Carreiras (H)',
    palettePresetsLabel: 'Paletas de fio',
    colorALabel: 'Cor A (Ímpar)',
    colorBLabel: 'Cor B (Par)',
    yarnWeightLabel: 'Espessura do fio',
    yarnWeights: { dk: 'DK (3)', worsted: 'Médio (4)', bulky: 'Grosso (5)' },
    termStandardLabel: 'Terminologia',
    termStandards: { us: 'Termos US', uk: 'Termos UK' },
    step3Edit: '3. Editar X e exportar',
    paintXLabel: 'Desenhar X',
    eraseXLabel: 'Apagar X',
    mirrorLabel: 'Espelhar E/D',
    showXLabel: 'Mostrar símbolos X',
    showGuidesLabel: 'Guias 5×5',
    clearBtn: 'Limpar',
    downloadPng: 'Baixar gráfico PNG',
    downloadTxt: 'Baixar receita (.txt)',
    downloadCsv: 'Baixar CSV',
    copyWritten: 'Copiar carreiras',
    copiedLabel: '✓ Copiado',
    summarySize: 'Tamanho final',
    summaryStitches: 'Total de pontos',
    summaryXCount: 'Pontos X (flo)',
    summaryRows: 'Carreiras',
    trackerHeading: 'Marcador de carreiras',
    trackerPrev: 'Carreira ant.',
    trackerNext: 'Próx. carreira',
    trackerMarkDone: 'Marcar feita',
    trackerDone: '✓ Feita',
    colorABadge: 'Cor A',
    colorBBadge: 'Cor B',
    canvasAria: 'Gráfico interativo de crochê mosaico com X',
    canvasTip: 'Carreiras 1–2 são de base; clique ou arraste a partir da Carreira 3 para adicionar ou remover pontos X.',
    yarnHeading: 'Resumo de fios e pontos',
    yarnSub: 'Inclui pontos de borda (BS) · novelos de 170 yd (155 m)',
    colColor: 'Fio',
    colBlo: 'blo',
    colFlo: 'flo (X)',
    colBorder: 'BS',
    colYarn: 'Fio est.',
    writtenHeading: 'Receita escrita carreira por carreira',
    writtenSub: 'De baixo para cima (Carreira 1 ao topo), da direita para a esquerda',
  },
  de: {
    studioAria: 'Overlay-Mosaikhäkel-Studio',
    step1Source: '1. Foto oder Startmotiv',
    uploadBtn: 'Bild hochladen (lokal)',
    uploadHint: 'JPG, PNG oder WebP · 100 % im Browser',
    motifsLabel: 'Startmotive',
    motifs: { blank: 'Leer', diamond: 'Raute', chevron: 'Chevron', heart: 'Herz' },
    fitContainLabel: 'Ganzes Bild einpassen',
    ditherLabel: '2-Farben-Dithering',
    step2Grid: '2. Raster & Garnfarben',
    presetsLabel: 'Vorlagengrößen',
    presets: {
      coaster: '16×16 Quadrat',
      cushion: '24×24 Kissen',
      runner: '32×24 Läufer',
      throw: '40×40 Decke',
    },
    widthLabel: 'Breite (M)',
    heightLabel: 'Reihen (H)',
    palettePresetsLabel: 'Garn-Paletten',
    colorALabel: 'Farbe A (Unger.)',
    colorBLabel: 'Farbe B (Gerade)',
    yarnWeightLabel: 'Garnstärke',
    yarnWeights: { dk: 'DK (3)', worsted: 'Worsted (4)', bulky: 'Bulky (5)' },
    termStandardLabel: 'Begriffe',
    termStandards: { us: 'US-Begriffe', uk: 'UK-Begriffe' },
    step3Edit: '3. X bearbeiten & exportieren',
    paintXLabel: 'X setzen',
    eraseXLabel: 'X löschen',
    mirrorLabel: 'L/R spiegeln',
    showXLabel: 'X-Symbole zeigen',
    showGuidesLabel: '5×5-Hilfslinien',
    clearBtn: 'Leeren',
    downloadPng: 'Muster-PNG laden',
    downloadTxt: 'Anleitung (.txt) laden',
    downloadCsv: 'CSV laden',
    copyWritten: 'Reihen kopieren',
    copiedLabel: '✓ Kopiert',
    summarySize: 'Endgröße',
    summaryStitches: 'Maschen gesamt',
    summaryXCount: 'X-Maschen (flo)',
    summaryRows: 'Reihen',
    trackerHeading: 'Reihen-Tracker',
    trackerPrev: 'Vorh. Reihe',
    trackerNext: 'Nächste Reihe',
    trackerMarkDone: 'Abhaken',
    trackerDone: '✓ Erledigt',
    colorABadge: 'Farbe A',
    colorBBadge: 'Farbe B',
    canvasAria: 'Interaktives Overlay-Mosaikhäkelraster mit X',
    canvasTip: 'Reihen 1–2 sind Basisreihen; ab Reihe 3 klicken oder ziehen, um X-Maschen zu setzen oder zu entfernen.',
    yarnHeading: 'Garn- & Maschenübersicht',
    yarnSub: 'Inkl. Randmaschen (BS) · 170-yd-Knäuel (155 m)',
    colColor: 'Garn',
    colBlo: 'blo',
    colFlo: 'flo (X)',
    colBorder: 'BS',
    colYarn: 'Ca. Garn',
    writtenHeading: 'Schriftliche Reihenanleitung',
    writtenSub: 'Von unten nach oben (Reihe 1 bis oben), von rechts nach links',
  },
  fr: {
    studioAria: 'Studio de grilles de crochet mosaïque overlay',
    step1Source: '1. Photo ou motif de départ',
    uploadBtn: 'Importer une image (local)',
    uploadHint: 'JPG, PNG ou WebP · 100 % navigateur',
    motifsLabel: 'Motifs prêts',
    motifs: { blank: 'Vierge', diamond: 'Losange', chevron: 'Chevron', heart: 'Cœur' },
    fitContainLabel: 'Ajuster l’image entière',
    ditherLabel: 'Tramage 2 couleurs',
    step2Grid: '2. Grille & couleurs de laine',
    presetsLabel: 'Tailles prêtes',
    presets: {
      coaster: '16×16 Carré',
      cushion: '24×24 Coussin',
      runner: '32×24 Chemin',
      throw: '40×40 Plaid',
    },
    widthLabel: 'Largeur (m)',
    heightLabel: 'Rangs (H)',
    palettePresetsLabel: 'Palettes de laine',
    colorALabel: 'Couleur A (Imp.)',
    colorBLabel: 'Couleur B (Pair)',
    yarnWeightLabel: 'Épaisseur de fil',
    yarnWeights: { dk: 'DK (3)', worsted: 'Worsted (4)', bulky: 'Bulky (5)' },
    termStandardLabel: 'Terminologie',
    termStandards: { us: 'Termes US', uk: 'Termes UK' },
    step3Edit: '3. Éditer les X & exporter',
    paintXLabel: 'Tracer X',
    eraseXLabel: 'Effacer X',
    mirrorLabel: 'Miroir G/D',
    showXLabel: 'Afficher symboles X',
    showGuidesLabel: 'Repères 5×5',
    clearBtn: 'Effacer',
    downloadPng: 'Télécharger grille PNG',
    downloadTxt: 'Télécharger tutoriel (.txt)',
    downloadCsv: 'Télécharger CSV',
    copyWritten: 'Copier les rangs',
    copiedLabel: '✓ Copié',
    summarySize: 'Taille finale',
    summaryStitches: 'Total mailles',
    summaryXCount: 'Mailles X (flo)',
    summaryRows: 'Rangs',
    trackerHeading: 'Suivi de rangs',
    trackerPrev: 'Rang préc.',
    trackerNext: 'Rang suiv.',
    trackerMarkDone: 'Marquer fait',
    trackerDone: '✓ Fait',
    colorABadge: 'Couleur A',
    colorBBadge: 'Couleur B',
    canvasAria: 'Grille interactive de crochet mosaïque avec symboles X',
    canvasTip: 'Les rangs 1–2 sont des rangs de base ; cliquez ou glissez dès le rang 3 pour poser ou retirer des X.',
    yarnHeading: 'Résumé de laine & mailles',
    yarnSub: 'Inclut mailles lisières (BS) · pelotes de 170 yd (155 m)',
    colColor: 'Laine',
    colBlo: 'blo',
    colFlo: 'flo (X)',
    colBorder: 'BS',
    colYarn: 'Laine est.',
    writtenHeading: 'Instructions écrites rang par rang',
    writtenSub: 'De bas en haut (Rang 1 au sommet), de droite à gauche',
  },
};

function contrastStroke(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum > 145 ? '#1e293b' : '#ffffff';
}

export function MosaicCrochetStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = MOSAIC_COPY[locale] ?? MOSAIC_COPY.en;

  const [width, setWidth] = useState<number>(24);
  const [height, setHeight] = useState<number>(24);
  const [hasX, setHasX] = useState<Uint8Array>(() =>
    buildMosaicStarterMotif('diamond', 24, 24),
  );
  const [sourceBuffer, setSourceBuffer] = useState<SourceBuffer | null>(null);
  const [fitContain, setFitContain] = useState<boolean>(true);
  const [dither, setDither] = useState<boolean>(false);

  const [colorAName, setColorAName] = useState<string>(MOSAIC_PALETTE_PRESETS[0].colorAName);
  const [colorAHex, setColorAHex] = useState<string>(MOSAIC_PALETTE_PRESETS[0].colorAHex);
  const [colorBName, setColorBName] = useState<string>(MOSAIC_PALETTE_PRESETS[0].colorBName);
  const [colorBHex, setColorBHex] = useState<string>(MOSAIC_PALETTE_PRESETS[0].colorBHex);
  const [yarnWeight, setYarnWeight] = useState<MosaicYarnWeight>('worsted');
  const [termStandard, setTermStandard] = useState<MosaicTermStandard>('us');

  const [paintMode, setPaintMode] = useState<'draw' | 'erase'>('draw');
  const [mirrorMode, setMirrorMode] = useState<boolean>(false);
  const [showXSymbols, setShowXSymbols] = useState<boolean>(true);
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const [activeRowNumber, setActiveRowNumber] = useState<number>(1);
  const [completedRows, setCompletedRows] = useState<Set<number>>(() => new Set());
  const [copied, setCopied] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const visualGrid = useMemo(
    () => resolveMosaicVisualGrid(hasX, width, height),
    [hasX, width, height],
  );
  const rows = useMemo(
    () => generateMosaicRows(hasX, width, height),
    [hasX, width, height],
  );
  const yarnSummary = useMemo(
    () => summarizeMosaicYarn(rows, yarnWeight),
    [rows, yarnWeight],
  );

  const totalXCount = useMemo(
    () => rows.reduce((sum, r) => sum + r.floCount, 0),
    [rows],
  );

  const gaugeSpec = MOSAIC_GAUGE_SPECS[yarnWeight];
  const finishedWidthCm = (width * gaugeSpec.stitchCm).toFixed(1);
  const finishedHeightCm = (height * gaugeSpec.rowCm).toFixed(1);

  const writtenLines = useMemo(
    () =>
      rows.map((r) =>
        formatMosaicRowWritten(r, {
          termStandard,
          colorALabel: copy.colorABadge,
          colorBLabel: copy.colorBBadge,
        }),
      ),
    [rows, termStandard, copy.colorABadge, copy.colorBBadge],
  );

  const safeActiveRow = Math.min(Math.max(1, activeRowNumber), height);
  const activeRowObj = rows[safeActiveRow - 1];
  const activeRowText = writtenLines[safeActiveRow - 1] ?? '';

  const applyMotif = (motif: MosaicMotifId) => {
    setSourceBuffer(null);
    setHasX(buildMosaicStarterMotif(motif, width, height));
    setActiveRowNumber(1);
    setCompletedRows(new Set());
  };

  const applyDimensions = (nextW: number, nextH: number) => {
    const w = clampMosaicWidth(nextW, width);
    const h = clampMosaicHeight(nextH, height);
    setWidth(w);
    setHeight(h);
    if (sourceBuffer) {
      setHasX(
        quantizeImageToMosaicX(
          sourceBuffer.rgba,
          sourceBuffer.width,
          sourceBuffer.height,
          w,
          h,
          { fitContain, dither },
        ),
      );
    } else {
      setHasX(createBlankMosaicXGrid(w, h));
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
        setHasX(
          quantizeImageToMosaicX(buf.rgba, buf.width, buf.height, width, height, {
            fitContain,
            dither,
          }),
        );
        setActiveRowNumber(1);
        setCompletedRows(new Set());
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Draw interactive mosaic canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maxBoardPx = 560;
    const cellPx = Math.max(10, Math.min(24, Math.floor(maxBoardPx / Math.max(width, height))));
    const padLeft = 34;
    const padTop = 26;
    const gutterW = 26;
    const padRight = 18;
    const padBottom = 26;

    const totalW = padLeft + width * cellPx + gutterW + padRight;
    const totalH = padTop + height * cellPx + padBottom;
    if (canvas.width !== totalW || canvas.height !== totalH) {
      canvas.width = totalW;
      canvas.height = totalH;
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalW, totalH);

    for (let y = 0; y < height; y++) {
      const rowNumber = height - y;
      const rowColor = getMosaicRowColor(rowNumber);
      const isRowActive = rowNumber === safeActiveRow;

      for (let x = 0; x < width; x++) {
        const px = padLeft + x * cellPx;
        const py = padTop + y * cellPx;
        const cellVisual = visualGrid[y * width + x] ?? 0;
        const cellHex = cellVisual === 0 ? colorAHex : colorBHex;
        ctx.fillStyle = cellHex;
        ctx.fillRect(px, py, cellPx, cellPx);

        ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, cellPx, cellPx);

        if (showXSymbols && rowNumber >= 3 && hasX[y * width + x] === 1) {
          ctx.strokeStyle = contrastStroke(cellHex);
          ctx.lineWidth = Math.max(1.5, cellPx * 0.12);
          const inset = Math.max(2, cellPx * 0.22);
          ctx.beginPath();
          ctx.moveTo(px + inset, py + inset);
          ctx.lineTo(px + cellPx - inset, py + cellPx - inset);
          ctx.moveTo(px + cellPx - inset, py + inset);
          ctx.lineTo(px + inset, py + cellPx - inset);
          ctx.stroke();
        }
      }

      // Active row highlight
      if (isRowActive) {
        ctx.strokeStyle = '#3346f0';
        ctx.lineWidth = 2;
        ctx.strokeRect(padLeft, padTop + y * cellPx, width * cellPx, cellPx);
      }

      // Right-hand row color indicator gutter (shows yarn A/B for that row)
      const gx = padLeft + width * cellPx + 6;
      const gy = padTop + y * cellPx + 2;
      const gSize = Math.max(8, cellPx - 4);
      ctx.fillStyle = rowColor === 0 ? colorAHex : colorBHex;
      ctx.fillRect(gx, gy, gSize, gSize);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(gx, gy, gSize, gSize);

      // Left row numbers (bottom-up 1..H)
      if (rowNumber === 1 || rowNumber === height || rowNumber % 5 === 0 || isRowActive) {
        ctx.fillStyle = isRowActive ? '#3346f0' : '#475569';
        ctx.font = `${isRowActive ? '700' : '500'} 10px ui-monospace, monospace`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(rowNumber), padLeft - 6, padTop + y * cellPx + cellPx / 2);
      }
    }

    // 5x5 guide lines
    if (showGuides) {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
      ctx.lineWidth = 1.25;
      for (let x = 0; x <= width; x += 5) {
        ctx.beginPath();
        ctx.moveTo(padLeft + x * cellPx, padTop);
        ctx.lineTo(padLeft + x * cellPx, padTop + height * cellPx);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += 5) {
        const fromBottom = height - y;
        if (fromBottom % 5 === 0 || y === 0 || y === height) {
          ctx.beginPath();
          ctx.moveTo(padLeft, padTop + y * cellPx);
          ctx.lineTo(padLeft + width * cellPx, padTop + y * cellPx);
          ctx.stroke();
        }
      }
    }

    // Bottom column numbers (right-to-left RS stitch count)
    ctx.fillStyle = '#475569';
    ctx.font = '500 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let x = 0; x < width; x++) {
      const colNum = width - x;
      if (colNum === 1 || colNum === width || colNum % 5 === 0) {
        ctx.fillText(
          String(colNum),
          padLeft + x * cellPx + cellPx / 2,
          padTop + height * cellPx + 6,
        );
      }
    }
  }, [
    hasX,
    visualGrid,
    width,
    height,
    colorAHex,
    colorBHex,
    showXSymbols,
    showGuides,
    safeActiveRow,
  ]);

  const paintCellFromPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const maxBoardPx = 560;
    const cellPx = Math.max(10, Math.min(24, Math.floor(maxBoardPx / Math.max(width, height))));
    const padLeft = 34;
    const padTop = 26;

    const cx = Math.floor(((clientX - rect.left) * scaleX - padLeft) / cellPx);
    const cy = Math.floor(((clientY - rect.top) * scaleY - padTop) / cellPx);
    if (cx < 0 || cx >= width || cy < 0 || cy >= height) return;

    const rowNumber = height - cy;
    if (rowNumber < 3) return; // Rows 1-2 cannot have drop-down flo dc

    const val = paintMode === 'draw' ? 1 : 0;
    setHasX((prev) => {
      const mirrorX = width - 1 - cx;
      if (
        prev[cy * width + cx] === val &&
        (!mirrorMode || prev[cy * width + mirrorX] === val)
      ) {
        return prev;
      }
      const next = new Uint8Array(prev);
      next[cy * width + cx] = val;
      if (mirrorMode) {
        next[cy * width + mirrorX] = val;
      }
      return next;
    });
  };

  const handleDownloadPng = () => {
    const cellPx = 22;
    const padLeft = 48;
    const padTop = 52;
    const gutterW = 28;
    const padRight = 32;
    const legendH = 88;

    const out = document.createElement('canvas');
    out.width = padLeft + width * cellPx + gutterW + padRight;
    out.height = padTop + height * cellPx + legendH;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 15px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(
      `Pixvael Overlay Mosaic Chart · ${width}×${height} (${finishedWidthCm}×${finishedHeightCm} cm) · ${termStandard.toUpperCase()}`,
      padLeft,
      28,
    );

    for (let y = 0; y < height; y++) {
      const rowNumber = height - y;
      const rowColor = getMosaicRowColor(rowNumber);
      for (let x = 0; x < width; x++) {
        const px = padLeft + x * cellPx;
        const py = padTop + y * cellPx;
        const cellVisual = visualGrid[y * width + x] ?? 0;
        const cellHex = cellVisual === 0 ? colorAHex : colorBHex;
        ctx.fillStyle = cellHex;
        ctx.fillRect(px, py, cellPx, cellPx);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, cellPx, cellPx);

        if (rowNumber >= 3 && hasX[y * width + x] === 1) {
          ctx.strokeStyle = contrastStroke(cellHex);
          ctx.lineWidth = 2;
          const inset = 5;
          ctx.beginPath();
          ctx.moveTo(px + inset, py + inset);
          ctx.lineTo(px + cellPx - inset, py + cellPx - inset);
          ctx.moveTo(px + cellPx - inset, py + inset);
          ctx.lineTo(px + inset, py + cellPx - inset);
          ctx.stroke();
        }
      }

      const gx = padLeft + width * cellPx + 8;
      const gy = padTop + y * cellPx + 3;
      ctx.fillStyle = rowColor === 0 ? colorAHex : colorBHex;
      ctx.fillRect(gx, gy, cellPx - 6, cellPx - 6);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.strokeRect(gx, gy, cellPx - 6, cellPx - 6);

      if (rowNumber === 1 || rowNumber === height || rowNumber % 5 === 0) {
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(rowNumber), padLeft - 8, padTop + y * cellPx + cellPx / 2);
      }
    }

    // Legend
    const ly = padTop + height * cellPx + 24;
    ctx.fillStyle = colorAHex;
    ctx.fillRect(padLeft, ly, 18, 18);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(padLeft, ly, 18, 18);
    ctx.fillStyle = '#0f172a';
    ctx.font = '600 12px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `${copy.colorABadge}: ${colorAName} (${yarnSummary[0].estimatedYards} yd)`,
      padLeft + 26,
      ly + 9,
    );

    const bOffset = padLeft + 250;
    ctx.fillStyle = colorBHex;
    ctx.fillRect(bOffset, ly, 18, 18);
    ctx.strokeRect(bOffset, ly, 18, 18);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(
      `${copy.colorBBadge}: ${colorBName} (${yarnSummary[1].estimatedYards} yd)`,
      bOffset + 26,
      ly + 9,
    );

    const link = document.createElement('a');
    link.download = `pixvael-mosaic-crochet-${width}x${height}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  const handleDownloadTxt = () => {
    const header = [
      `Pixvael Overlay Mosaic Crochet Pattern (${width}×${height})`,
      `Finished size est.: ${finishedWidthCm} × ${finishedHeightCm} cm (${yarnWeight})`,
      `Terms: ${termStandard.toUpperCase()} · X = ${termStandard === 'us' ? 'flo dc (drop-down)' : 'flo tr (drop-down)'}`,
      `${copy.colorABadge}: ${colorAName} (${colorAHex}) — ~${yarnSummary[0].estimatedYards} yd`,
      `${copy.colorBBadge}: ${colorBName} (${colorBHex}) — ~${yarnSummary[1].estimatedYards} yd`,
      '',
      ...writtenLines,
    ].join('\n');

    const blob = new Blob([header], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pixvael-mosaic-crochet-${width}x${height}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCsv = () => {
    const csv = buildMosaicCsv({
      width,
      height,
      yarnWeight,
      termStandard,
      colorAName,
      colorAHex,
      colorBName,
      colorBHex,
      summary: yarnSummary,
      rows,
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pixvael-mosaic-crochet-${width}x${height}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyWritten = async () => {
    try {
      await navigator.clipboard.writeText(writtenLines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const toggleRowDone = (rowNum: number) => {
    setCompletedRows((prev) => {
      const next = new Set(prev);
      if (next.has(rowNum)) next.delete(rowNum);
      else next.add(rowNum);
      return next;
    });
  };

  return (
    <section
      aria-label={copy.studioAria}
      className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
        {/* Left Controls */}
        <aside className="space-y-5 rounded-xl border border-st-line bg-st-surface p-5">
          {/* Step 1: Source / Motifs */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step1Source}</h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => handleUpload(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-lg border border-st-line bg-st-sunken px-3 py-2 text-xs font-semibold text-st-ink transition-colors hover:border-st-accent"
            >
              {copy.uploadBtn}
            </button>
            <p className="text-[11px] text-st-ink-3">{copy.uploadHint}</p>

            <div>
              <p className="mb-1.5 text-xs font-medium text-st-ink-2">{copy.motifsLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(['blank', 'diamond', 'chevron', 'heart'] as MosaicMotifId[]).map((m) => (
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
                <label className="flex items-center gap-2 text-xs text-st-ink-2">
                  <input
                    type="checkbox"
                    checked={fitContain}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setFitContain(next);
                      setHasX(
                        quantizeImageToMosaicX(
                          sourceBuffer.rgba,
                          sourceBuffer.width,
                          sourceBuffer.height,
                          width,
                          height,
                          { fitContain: next, dither },
                        ),
                      );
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
                      setHasX(
                        quantizeImageToMosaicX(
                          sourceBuffer.rgba,
                          sourceBuffer.width,
                          sourceBuffer.height,
                          width,
                          height,
                          { fitContain, dither: next },
                        ),
                      );
                    }}
                  />
                  <span>{copy.ditherLabel}</span>
                </label>
              </div>
            )}
          </div>

          <hr className="border-st-line" />

          {/* Step 2: Grid & Colors */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step2Grid}</h2>
            <div>
              <p className="mb-1.5 text-xs font-medium text-st-ink-2">{copy.presetsLabel}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {MOSAIC_GRID_PRESETS.map((p) => (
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
                  min={8}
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
                  min={8}
                  max={60}
                  value={height}
                  onChange={(e) => applyDimensions(width, Number(e.target.value))}
                  className="mt-1 w-full rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink"
                />
              </label>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-medium text-st-ink-2">
                {copy.palettePresetsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MOSAIC_PALETTE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    title={`${preset.colorAName} / ${preset.colorBName}`}
                    onClick={() => {
                      setColorAName(preset.colorAName);
                      setColorAHex(preset.colorAHex);
                      setColorBName(preset.colorBName);
                      setColorBHex(preset.colorBHex);
                    }}
                    className="flex items-center gap-1 rounded-md border border-st-line bg-st-sunken px-2 py-1 hover:border-st-accent"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-sm border border-black/15"
                      style={{ backgroundColor: preset.colorAHex }}
                    />
                    <span
                      className="h-3.5 w-3.5 rounded-sm border border-black/15"
                      style={{ backgroundColor: preset.colorBHex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex items-center justify-between rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink-2">
                <span>{copy.colorALabel}</span>
                <input
                  type="color"
                  value={colorAHex}
                  onChange={(e) => setColorAHex(e.target.value)}
                  className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
              <label className="flex items-center justify-between rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink-2">
                <span>{copy.colorBLabel}</span>
                <input
                  type="color"
                  value={colorBHex}
                  onChange={(e) => setColorBHex(e.target.value)}
                  className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
            </div>

            <div>
              <p className="mb-1 text-xs font-medium text-st-ink-2">{copy.yarnWeightLabel}</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['dk', 'worsted', 'bulky'] as MosaicYarnWeight[]).map((yw) => (
                  <button
                    key={yw}
                    type="button"
                    onClick={() => setYarnWeight(yw)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                      yarnWeight === yw
                        ? 'border-st-accent bg-st-accent text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2'
                    }`}
                  >
                    {copy.yarnWeights[yw]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs font-medium text-st-ink-2">{copy.termStandardLabel}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['us', 'uk'] as MosaicTermStandard[]).map((ts) => (
                  <button
                    key={ts}
                    type="button"
                    onClick={() => setTermStandard(ts)}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                      termStandard === ts
                        ? 'border-st-accent bg-st-accent text-white'
                        : 'border-st-line bg-st-sunken text-st-ink-2'
                    }`}
                  >
                    {copy.termStandards[ts]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-st-line" />

          {/* Step 3: Edit & Export */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-st-ink">{copy.step3Edit}</h2>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaintMode('draw')}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  paintMode === 'draw'
                    ? 'border-st-accent bg-st-accent text-white'
                    : 'border-st-line bg-st-sunken text-st-ink-2'
                }`}
              >
                {copy.paintXLabel}
              </button>
              <button
                type="button"
                onClick={() => setPaintMode('erase')}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  paintMode === 'erase'
                    ? 'border-st-accent bg-st-accent text-white'
                    : 'border-st-line bg-st-sunken text-st-ink-2'
                }`}
              >
                {copy.eraseXLabel}
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs text-st-ink-2">
                <input
                  type="checkbox"
                  checked={mirrorMode}
                  onChange={(e) => setMirrorMode(e.target.checked)}
                />
                <span>{copy.mirrorLabel}</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-st-ink-2">
                <input
                  type="checkbox"
                  checked={showXSymbols}
                  onChange={(e) => setShowXSymbols(e.target.checked)}
                />
                <span>{copy.showXLabel}</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-st-ink-2">
                <input
                  type="checkbox"
                  checked={showGuides}
                  onChange={(e) => setShowGuides(e.target.checked)}
                />
                <span>{copy.showGuidesLabel}</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => applyMotif('blank')}
                className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs font-medium text-st-ink-2 hover:border-st-accent"
              >
                {copy.clearBtn}
              </button>
              <button
                type="button"
                onClick={handleCopyWritten}
                className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs font-medium text-st-ink hover:border-st-accent"
              >
                {copied ? copy.copiedLabel : copy.copyWritten}
              </button>
            </div>

            <div className="space-y-2 pt-1">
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
                  className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs font-medium text-st-ink hover:border-st-accent"
                >
                  {copy.downloadTxt}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs font-medium text-st-ink hover:border-st-accent"
                >
                  {copy.downloadCsv}
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Workspace */}
        <div className="space-y-5">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summarySize}</p>
              <p className="mt-1 font-mono text-base font-semibold text-st-ink">
                {finishedWidthCm} × {finishedHeightCm} cm
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryStitches}</p>
              <p className="mt-1 font-mono text-base font-semibold text-st-ink">
                {width * height}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryXCount}</p>
              <p className="mt-1 font-mono text-base font-semibold text-st-ink">
                {totalXCount}
              </p>
            </div>
            <div className="rounded-xl border border-st-line bg-st-surface p-3.5">
              <p className="text-[11px] text-st-ink-3">{copy.summaryRows}</p>
              <p className="mt-1 font-mono text-base font-semibold text-st-ink">
                {height}
              </p>
            </div>
          </div>

          {/* Interactive Row Tracker */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-semibold text-st-ink">{copy.trackerHeading}</h2>
                <span className="rounded bg-st-sunken px-2 py-0.5 font-mono text-xs font-semibold text-st-ink">
                  {safeActiveRow} / {height}
                </span>
                {activeRowObj && (
                  <span className="inline-flex items-center gap-1.5 rounded border border-st-line bg-st-sunken px-2 py-0.5 text-[11px] font-medium text-st-ink">
                    <span
                      className="h-2.5 w-2.5 rounded-sm border border-black/20"
                      style={{
                        backgroundColor:
                          activeRowObj.colorIndex === 0 ? colorAHex : colorBHex,
                      }}
                    />
                    {activeRowObj.colorIndex === 0 ? copy.colorABadge : copy.colorBBadge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeActiveRow <= 1}
                  onClick={() => setActiveRowNumber((r) => Math.max(1, r - 1))}
                  className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                >
                  {copy.trackerPrev}
                </button>
                <button
                  type="button"
                  disabled={safeActiveRow >= height}
                  onClick={() => setActiveRowNumber((r) => Math.min(height, r + 1))}
                  className="rounded-md border border-st-line bg-st-sunken px-2.5 py-1 text-xs font-medium text-st-ink disabled:opacity-40"
                >
                  {copy.trackerNext}
                </button>
                <button
                  type="button"
                  onClick={() => toggleRowDone(safeActiveRow)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    completedRows.has(safeActiveRow)
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-st-line bg-st-sunken text-st-ink'
                  }`}
                >
                  {completedRows.has(safeActiveRow)
                    ? copy.trackerDone
                    : copy.trackerMarkDone}
                </button>
              </div>
            </div>
            <p className="mt-2.5 rounded-lg border border-st-line bg-st-sunken px-3 py-2 font-mono text-xs text-st-ink">
              {activeRowText}
            </p>
          </div>

          {/* Interactive Canvas */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="overflow-x-auto">
              <canvas
                ref={canvasRef}
                aria-label={copy.canvasAria}
                onPointerDown={(e) => {
                  setIsDrawing(true);
                  paintCellFromPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (isDrawing) paintCellFromPointer(e.clientX, e.clientY);
                }}
                onPointerUp={() => setIsDrawing(false)}
                onPointerLeave={() => setIsDrawing(false)}
                className="mx-auto cursor-crosshair touch-none rounded border border-st-line bg-white"
              />
            </div>
            <p className="mt-2.5 text-center text-xs text-st-ink-3">{copy.canvasTip}</p>
          </div>

          {/* Yarn Summary Table */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-st-ink">{copy.yarnHeading}</h2>
              <span className="text-xs text-st-ink-3">{copy.yarnSub}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-st-line text-st-ink-3">
                    <th className="py-2 pr-3 font-medium">{copy.colColor}</th>
                    <th className="py-2 pr-3 font-medium">{copy.colBlo}</th>
                    <th className="py-2 pr-3 font-medium">{copy.colFlo}</th>
                    <th className="py-2 pr-3 font-medium">{copy.colBorder}</th>
                    <th className="py-2 font-medium">{copy.colYarn}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-st-line font-mono text-st-ink">
                  {yarnSummary.map((entry) => {
                    const isA = entry.colorIndex === 0;
                    return (
                      <tr key={entry.colorIndex}>
                        <td className="py-2 pr-3 font-sans">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="h-3.5 w-3.5 rounded-sm border border-black/20"
                              style={{ backgroundColor: isA ? colorAHex : colorBHex }}
                            />
                            <span className="font-medium">
                              {isA ? copy.colorABadge : copy.colorBBadge}
                            </span>
                            <span className="text-st-ink-3">
                              ({isA ? colorAName : colorBName})
                            </span>
                          </span>
                        </td>
                        <td className="py-2 pr-3">{entry.bloCount}</td>
                        <td className="py-2 pr-3">{entry.floCount}</td>
                        <td className="py-2 pr-3">{entry.borderCount}</td>
                        <td className="py-2">
                          {entry.estimatedYards} yd ({entry.estimatedMeters} m) ·{' '}
                          {entry.estimatedSkeins} sk
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Written Instructions List */}
          <div className="rounded-xl border border-st-line bg-st-surface p-4">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-st-ink">{copy.writtenHeading}</h2>
              <span className="text-xs text-st-ink-3">{copy.writtenSub}</span>
            </div>
            <div className="max-h-72 space-y-1 overflow-y-auto pr-1 font-mono text-xs">
              {writtenLines.map((line, i) => {
                const rowNum = i + 1;
                const isActive = rowNum === safeActiveRow;
                const isDone = completedRows.has(rowNum);
                return (
                  <button
                    key={rowNum}
                    type="button"
                    onClick={() => setActiveRowNumber(rowNum)}
                    className={`flex w-full items-center justify-between rounded-md border px-3 py-1.5 text-left transition-colors ${
                      isActive
                        ? 'border-st-accent bg-st-accent/10 text-st-ink'
                        : 'border-transparent bg-st-sunken text-st-ink-2 hover:border-st-line'
                    }`}
                  >
                    <span className={isDone ? 'line-through opacity-60' : ''}>{line}</span>
                    {isDone && <span className="ml-2 text-emerald-600">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
