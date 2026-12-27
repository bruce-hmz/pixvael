'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  buildFiletPatternTxt,
  calculateFiletStats,
  computeOtsuThreshold,
  createEmptyFiletGrid,
  createFiletTemplate,
  generateFiletRowInstructions,
  imageRgbaToFiletGrid,
  renderTextToFiletGrid,
  type FiletGrid,
  type FiletMeshType,
  type FiletTemplateId,
} from '@/lib/filet-crochet';

type CreationMode = 'text' | 'image' | 'template';
type BrushMode = 'toggle' | 'solid' | 'open';

type FiletCopy = {
  studioAria: string;
  step1Start: string;
  modes: Record<CreationMode, string>;
  wordLabel: string;
  openMargin: (sq: number) => string;
  solidBorder: string;
  openLettersOnSolid: string;
  loadedPrefix: (name: string) => string;
  uploadPhoto: string;
  chartWidth: string;
  squaresUnit: (n: number) => string;
  bwCutoff: string;
  invertOpenSolid: string;
  autoThreshold: string;
  templates: Record<'heart' | 'star' | 'rose' | 'home', string>;
  cols: string;
  rows: string;
  newBlank: string;
  step2MeshBrush: string;
  mesh3Title: string;
  mesh3Sub: string;
  mesh4Title: string;
  mesh4Sub: string;
  brushes: Record<BrushMode, string>;
  invertTitle: string;
  invertBtn: string;
  foundationChain: string;
  gridSize: string;
  solidOpen: string;
  estThread: string;
  downloadPng: string;
  copyRows: string;
  downloadTxt: string;
  copiedNotice: string;
  clipboardBlocked: string;
  chartHeading: string;
  chartSub: (wCm: number, hCm: number) => string;
  rowMinus: string;
  rowPlus: string;
  rowLabel: (r: number, total: number) => string;
  trackerOff: string;
  hide: string;
  track: string;
  currentRow: string;
  writtenHeading: string;
  totalDc: (n: number) => string;
  writtenSub: string;
};

const FILET_COPY: Record<Locale, FiletCopy> = {
  en: {
    studioAria: 'Filet crochet pattern maker',
    step1Start: '1. Start from',
    modes: { text: 'Name / Text', image: 'Photo', template: 'Templates' },
    wordLabel: 'Word or name (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `Open margin (${sq} sq)`,
    solidBorder: 'Solid outer border',
    openLettersOnSolid: 'Open letters on solid',
    loadedPrefix: (name) => `Loaded: ${name} (click to replace)`,
    uploadPhoto: 'Upload photo, silhouette, or logo (PNG / JPG / WebP)',
    chartWidth: 'Chart width',
    squaresUnit: (n) => `${n} squares`,
    bwCutoff: 'Black / white cutoff',
    invertOpenSolid: 'Invert open / solid',
    autoThreshold: 'Auto threshold',
    templates: {
      heart: 'Filet Heart',
      star: 'Classic Star',
      rose: 'Doily Rose',
      home: 'HOME Banner',
    },
    cols: 'Cols',
    rows: 'Rows',
    newBlank: 'New blank',
    step2MeshBrush: '2. Mesh style & brush',
    mesh3Title: '3-dc Classic',
    mesh3Sub: 'Ch 2×W + 1 · crisp',
    mesh4Title: '4-dc Airy Lace',
    mesh4Sub: 'Ch 3×W + 1 · lacy',
    brushes: { toggle: 'Toggle', solid: '■ Solid', open: '□ Open' },
    invertTitle: 'Invert all squares',
    invertBtn: 'Invert',
    foundationChain: 'Foundation chain',
    gridSize: 'Grid size',
    solidOpen: 'Solid / Open',
    estThread: 'Est. #10 thread',
    downloadPng: 'Download Printable Chart PNG',
    copyRows: 'Copy Written Rows',
    downloadTxt: 'Download .TXT',
    copiedNotice: 'Copied full pattern & foundation chain',
    clipboardBlocked: 'Use Download TXT if clipboard is blocked',
    chartHeading: 'Interactive filet chart — click or drag any square to edit',
    chartSub: (wCm, hCm) =>
      `Odd rows (RS ←) numbered on right · Even rows (WS →) numbered on left · ~${wCm} × ${hCm} cm in #10 thread`,
    rowMinus: 'Row −',
    rowPlus: 'Row +',
    rowLabel: (r, total) => `Row ${r}/${total}`,
    trackerOff: 'Tracker off',
    hide: 'Hide',
    track: 'Track',
    currentRow: 'Current row: ',
    writtenHeading: 'Written row-by-row instructions (bottom-up)',
    totalDc: (n) => `${n} total dc`,
    writtenSub: 'Click any row below to highlight it on the chart above while crocheting.',
  },
  ja: {
    studioAria: '方眼編み図案メーカー',
    step1Start: '1. 作成元を選ぶ',
    modes: { text: '文字・名前', image: '写真', template: 'テンプレート' },
    wordLabel: '文字または名前（A–Z, 0–9, &, <3）',
    openMargin: (sq) => `外側の余白（${sq} マス）`,
    solidBorder: '外枠を実線マスで囲む',
    openLettersOnSolid: '白抜き文字（背景を実線に）',
    loadedPrefix: (name) => `読込済: ${name}（クリックで変更）`,
    uploadPhoto: '写真・シルエット・ロゴをアップロード（PNG / JPG / WebP）',
    chartWidth: '編み図の幅',
    squaresUnit: (n) => `${n} マス`,
    bwCutoff: '白黒しきい値',
    invertOpenSolid: '実マス / 空間を反転',
    autoThreshold: '自動しきい値',
    templates: {
      heart: 'ハート模様',
      star: 'クラシック星',
      rose: 'ドイリーのバラ',
      home: 'HOME バナー',
    },
    cols: '横マス',
    rows: '縦段数',
    newBlank: '新規白紙',
    step2MeshBrush: '2. 方眼サイズとブラシ',
    mesh3Title: '3目方眼（標準）',
    mesh3Sub: '鎖 2×W + 1 · 文字向け',
    mesh4Title: '4目方眼（透かし）',
    mesh4Sub: '鎖 3×W + 1 · レース向け',
    brushes: { toggle: '反転', solid: '■ 実マス', open: '□ 空間' },
    invertTitle: '全マスの実/空を反転',
    invertBtn: '反転',
    foundationChain: '作り目の鎖数',
    gridSize: '方眼サイズ',
    solidOpen: '実マス / 空間',
    estThread: '目安 #10 レース糸',
    downloadPng: '印刷用方眼編み図 PNG を保存',
    copyRows: '段ごとの編み方をコピー',
    downloadTxt: '.TXT を保存',
    copiedNotice: '作り目と全段の編み方をコピーしました',
    clipboardBlocked: 'コピーできない場合は .TXT 保存をご利用ください',
    chartHeading: 'インタラクティブ方眼編み図 — クリックやドラッグで編集',
    chartSub: (wCm, hCm) =>
      `奇数段（表 ←）は右番号 · 偶数段（裏 →）は左番号 · #10 糸目安 ~${wCm} × ${hCm} cm`,
    rowMinus: '前段 −',
    rowPlus: '次段 +',
    rowLabel: (r, total) => `${r}/${total} 段`,
    trackerOff: '追跡オフ',
    hide: '非表示',
    track: '追跡',
    currentRow: '現在の段: ',
    writtenHeading: '段ごとの編み方（下から上へ）',
    totalDc: (n) => `長編み合計 ${n} 目`,
    writtenSub: '下の段をクリックすると上の編み図で該当段がハイライトされます。',
  },
  ko: {
    studioAria: '방안뜨기 도안 생성기',
    step1Start: '1. 시작 방식',
    modes: { text: '이름 / 텍스트', image: '사진', template: '템플릿' },
    wordLabel: '단어 또는 이름 (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `바깥 여백 (${sq}칸)`,
    solidBorder: '채운 테두리 추가',
    openLettersOnSolid: '배경 채우고 글자 비우기',
    loadedPrefix: (name) => `불러옴: ${name} (클릭하여 변경)`,
    uploadPhoto: '사진, 실루엣 또는 로고 업로드 (PNG / JPG / WebP)',
    chartWidth: '도안 가로 폭',
    squaresUnit: (n) => `${n}칸`,
    bwCutoff: '흑백 임계값',
    invertOpenSolid: '채움 / 빈칸 반전',
    autoThreshold: '자동 임계값',
    templates: {
      heart: '방안 하트',
      star: '클래식 별',
      rose: '도일리 장미',
      home: 'HOME 배너',
    },
    cols: '가로',
    rows: '세로',
    newBlank: '새 빈 도안',
    step2MeshBrush: '2. 망 크기 및 브러시',
    mesh3Title: '3코 기본 망',
    mesh3Sub: '사슬 2×W + 1 · 선명',
    mesh4Title: '4코 레이스 망',
    mesh4Sub: '사슬 3×W + 1 · 성글게',
    brushes: { toggle: '전환', solid: '■ 채움', open: '□ 빈칸' },
    invertTitle: '모든 칸 반전',
    invertBtn: '반전',
    foundationChain: '기초 사슬 수',
    gridSize: '격자 크기',
    solidOpen: '채움 / 빈칸',
    estThread: '예상 #10 레이스실',
    downloadPng: '인쇄용 도안 PNG 다운로드',
    copyRows: '단별 서술 도안 복사',
    downloadTxt: '.TXT 다운로드',
    copiedNotice: '기초 사슬과 전체 단별 도안을 복사했습니다',
    clipboardBlocked: '클립보드가 차단된 경우 .TXT 다운로드를 이용하세요',
    chartHeading: '대화형 방안뜨기 도안 — 클릭하거나 드래그해 수정',
    chartSub: (wCm, hCm) =>
      `홀수단(겉면 ←) 오른쪽 번호 · 짝수단(안면 →) 왼쪽 번호 · #10 실 예상 ~${wCm} × ${hCm} cm`,
    rowMinus: '단 −',
    rowPlus: '단 +',
    rowLabel: (r, total) => `${r}/${total}단`,
    trackerOff: '추적 꺼짐',
    hide: '숨기기',
    track: '추적',
    currentRow: '현재 단: ',
    writtenHeading: '단별 서술형 뜨기 순서 (아래에서 위로)',
    totalDc: (n) => `총 한길긴뜨기 ${n}코`,
    writtenSub: '아래에서 단을 클릭하면 위 도안에서 해당 단이 강조됩니다.',
  },
  es: {
    studioAria: 'Creador de patrones de crochet filet',
    step1Start: '1. Empezar desde',
    modes: { text: 'Nombre / Texto', image: 'Foto', template: 'Plantillas' },
    wordLabel: 'Palabra o nombre (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `Margen abierto (${sq} cuad.)`,
    solidBorder: 'Borde exterior relleno',
    openLettersOnSolid: 'Letras caladas sobre fondo relleno',
    loadedPrefix: (name) => `Cargado: ${name} (clic para cambiar)`,
    uploadPhoto: 'Subir foto, silueta o logo (PNG / JPG / WebP)',
    chartWidth: 'Ancho del gráfico',
    squaresUnit: (n) => `${n} cuadros`,
    bwCutoff: 'Umbral blanco / negro',
    invertOpenSolid: 'Invertir calado / relleno',
    autoThreshold: 'Umbral automático',
    templates: {
      heart: 'Corazón Filet',
      star: 'Estrella Clásica',
      rose: 'Rosa Tapete',
      home: 'Cartel HOME',
    },
    cols: 'Cols',
    rows: 'Filas',
    newBlank: 'Nuevo en blanco',
    step2MeshBrush: '2. Tipo de red y pincel',
    mesh3Title: '3-pa Clásico',
    mesh3Sub: 'Cad 2×A + 1 · nítido',
    mesh4Title: '4-pa Calado',
    mesh4Sub: 'Cad 3×A + 1 · ligero',
    brushes: { toggle: 'Alternar', solid: '■ Relleno', open: '□ Calado' },
    invertTitle: 'Invertir todos los cuadros',
    invertBtn: 'Invertir',
    foundationChain: 'Cadeneta base',
    gridSize: 'Tamaño de red',
    solidOpen: 'Relleno / Calado',
    estThread: 'Hilo #10 est.',
    downloadPng: 'Descargar gráfico PNG imprimible',
    copyRows: 'Copiar filas escritas',
    downloadTxt: 'Descargar .TXT',
    copiedNotice: 'Patrón completo y cadeneta base copiados',
    clipboardBlocked: 'Usa Descargar .TXT si el portapapeles está bloqueado',
    chartHeading: 'Gráfico filet interactivo — haz clic o arrastra para editar',
    chartSub: (wCm, hCm) =>
      `Filas impares (LD ←) a la derecha · Pares (LR →) a la izquierda · ~${wCm} × ${hCm} cm en hilo #10`,
    rowMinus: 'Fila −',
    rowPlus: 'Fila +',
    rowLabel: (r, total) => `Fila ${r}/${total}`,
    trackerOff: 'Guía desactivada',
    hide: 'Ocultar',
    track: 'Seguir',
    currentRow: 'Fila actual: ',
    writtenHeading: 'Instrucciones fila por fila (de abajo hacia arriba)',
    totalDc: (n) => `${n} pa totales`,
    writtenSub: 'Haz clic en cualquier fila abajo para resaltarla en el gráfico mientras tejes.',
  },
  'pt-BR': {
    studioAria: 'Gerador de gráficos de crochê filé',
    step1Start: '1. Começar com',
    modes: { text: 'Nome / Texto', image: 'Foto', template: 'Modelos' },
    wordLabel: 'Palavra ou nome (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `Margem aberta (${sq} quad.)`,
    solidBorder: 'Borda externa fechada',
    openLettersOnSolid: 'Letras abertas em fundo fechado',
    loadedPrefix: (name) => `Carregado: ${name} (clique para trocar)`,
    uploadPhoto: 'Enviar foto, silhueta ou logo (PNG / JPG / WebP)',
    chartWidth: 'Largura do gráfico',
    squaresUnit: (n) => `${n} quadrados`,
    bwCutoff: 'Corte preto / branco',
    invertOpenSolid: 'Inverter aberto / fechado',
    autoThreshold: 'Corte automático',
    templates: {
      heart: 'Coração Filé',
      star: 'Estrela Clássica',
      rose: 'Rosa de Toalhinha',
      home: 'Faixa HOME',
    },
    cols: 'Cols',
    rows: 'Carr.',
    newBlank: 'Novo em branco',
    step2MeshBrush: '2. Tipo de rede e pincel',
    mesh3Title: '3-pa Clássico',
    mesh3Sub: 'Corr 2×L + 1 · nítido',
    mesh4Title: '4-pa Renda Leve',
    mesh4Sub: 'Corr 3×L + 1 · aberto',
    brushes: { toggle: 'Alternar', solid: '■ Fechado', open: '□ Aberto' },
    invertTitle: 'Inverter todos os quadrados',
    invertBtn: 'Inverter',
    foundationChain: 'Correntinhas iniciais',
    gridSize: 'Tamanho da grade',
    solidOpen: 'Fechado / Aberto',
    estThread: 'Linha #10 est.',
    downloadPng: 'Baixar gráfico PNG para imprimir',
    copyRows: 'Copiar carreiras escritas',
    downloadTxt: 'Baixar .TXT',
    copiedNotice: 'Receita completa e correntinhas copiadas',
    clipboardBlocked: 'Use Baixar .TXT se a área de transferência estiver bloqueada',
    chartHeading: 'Gráfico filé interativo — clique ou arraste para editar',
    chartSub: (wCm, hCm) =>
      `Carreiras ímpares (LD ←) à direita · Pares (AV →) à esquerda · ~${wCm} × ${hCm} cm na linha #10`,
    rowMinus: 'Carr. −',
    rowPlus: 'Carr. +',
    rowLabel: (r, total) => `Carr. ${r}/${total}`,
    trackerOff: 'Marcador desligado',
    hide: 'Ocultar',
    track: 'Marcar',
    currentRow: 'Carreira atual: ',
    writtenHeading: 'Receita carreira por carreira (de baixo para cima)',
    totalDc: (n) => `${n} pa no total`,
    writtenSub: 'Clique em qualquer carreira abaixo para destacá-la no gráfico enquanto tece.',
  },
  de: {
    studioAria: 'Filethäkel-Muster-Generator',
    step1Start: '1. Starten mit',
    modes: { text: 'Name / Text', image: 'Foto', template: 'Vorlagen' },
    wordLabel: 'Wort oder Name (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `Offener Rand (${sq} Kästchen)`,
    solidBorder: 'Fester Außenrahmen',
    openLettersOnSolid: 'Offene Schrift auf festem Grund',
    loadedPrefix: (name) => `Geladen: ${name} (klicken zum Ersetzen)`,
    uploadPhoto: 'Foto, Silhouette oder Logo hochladen (PNG / JPG / WebP)',
    chartWidth: 'Musterbreite',
    squaresUnit: (n) => `${n} Kästchen`,
    bwCutoff: 'Schwarz/Weiß-Schwellenwert',
    invertOpenSolid: 'Offen / Gefüllt umkehren',
    autoThreshold: 'Auto-Schwellenwert',
    templates: {
      heart: 'Filet-Herz',
      star: 'Klassischer Stern',
      rose: 'Deckchen-Rose',
      home: 'HOME-Banner',
    },
    cols: 'Spalten',
    rows: 'Reihen',
    newBlank: 'Neu (leer)',
    step2MeshBrush: '2. Netzart & Pinsel',
    mesh3Title: '3-Stb Klassisch',
    mesh3Sub: 'Lm 2×B + 1 · klar',
    mesh4Title: '4-Stb Luftig',
    mesh4Sub: 'Lm 3×B + 1 · spitzenhaft',
    brushes: { toggle: 'Umschalten', solid: '■ Gefüllt', open: '□ Offen' },
    invertTitle: 'Alle Kästchen umkehren',
    invertBtn: 'Invertieren',
    foundationChain: 'Anschlag-Luftmaschen',
    gridSize: 'Rastergröße',
    solidOpen: 'Gefüllt / Offen',
    estThread: 'Ca. Garn Nr. 10',
    downloadPng: 'Druckbares Muster-PNG herunterladen',
    copyRows: 'Reihen-Anleitung kopieren',
    downloadTxt: '.TXT herunterladen',
    copiedNotice: 'Komplette Anleitung & Luftmaschenkette kopiert',
    clipboardBlocked: 'Bei blockierter Zwischenablage bitte .TXT herunterladen',
    chartHeading: 'Interaktives Filetmuster — Kästchen per Klick oder Ziehen bearbeiten',
    chartSub: (wCm, hCm) =>
      `Ungerade Reihen (Hinr. ←) rechts · Gerade Reihen (Rückr. →) links · ~${wCm} × ${hCm} cm mit Garn Nr. 10`,
    rowMinus: 'Reihe −',
    rowPlus: 'Reihe +',
    rowLabel: (r, total) => `Reihe ${r}/${total}`,
    trackerOff: 'Tracker aus',
    hide: 'Ausblenden',
    track: 'Verfolgen',
    currentRow: 'Aktuelle Reihe: ',
    writtenHeading: 'Schriftliche Reihenanleitung (von unten nach oben)',
    totalDc: (n) => `${n} Stäbchen gesamt`,
    writtenSub: 'Klicke unten auf eine Reihe, um sie beim Häkeln oben hervorzuheben.',
  },
  fr: {
    studioAria: 'Générateur de grilles de crochet filet',
    step1Start: '1. Commencer avec',
    modes: { text: 'Nom / Texte', image: 'Photo', template: 'Modèles' },
    wordLabel: 'Mot ou prénom (A–Z, 0–9, &, <3)',
    openMargin: (sq) => `Marge ajourée (${sq} carrés)`,
    solidBorder: 'Bordure extérieure pleine',
    openLettersOnSolid: 'Lettres ajourées sur fond plein',
    loadedPrefix: (name) => `Chargé : ${name} (cliquer pour remplacer)`,
    uploadPhoto: 'Importer photo, silhouette ou logo (PNG / JPG / WebP)',
    chartWidth: 'Largeur de la grille',
    squaresUnit: (n) => `${n} carrés`,
    bwCutoff: 'Seuil noir / blanc',
    invertOpenSolid: 'Inverser ajouré / plein',
    autoThreshold: 'Seuil auto',
    templates: {
      heart: 'Cœur Filet',
      star: 'Étoile Classique',
      rose: 'Rose Napperon',
      home: 'Bannière HOME',
    },
    cols: 'Cols',
    rows: 'Rangs',
    newBlank: 'Nouveau vierge',
    step2MeshBrush: '2. Type de résille & pinceau',
    mesh3Title: '3-br Classique',
    mesh3Sub: 'Ml 2×L + 1 · net',
    mesh4Title: '4-br Dentelle',
    mesh4Sub: 'Ml 3×L + 1 · aéré',
    brushes: { toggle: 'Basculer', solid: '■ Plein', open: '□ Ajouré' },
    invertTitle: 'Inverser tous les carrés',
    invertBtn: 'Inverser',
    foundationChain: 'Chaînette de base',
    gridSize: 'Taille de grille',
    solidOpen: 'Plein / Ajouré',
    estThread: 'Fil n°10 est.',
    downloadPng: 'Télécharger la grille PNG imprimable',
    copyRows: 'Copier les rangs écrits',
    downloadTxt: 'Télécharger .TXT',
    copiedNotice: 'Modèle complet et chaînette de base copiés',
    clipboardBlocked: 'Utilisez Télécharger .TXT si le presse-papiers est bloqué',
    chartHeading: 'Grille filet interactive — cliquez ou glissez pour modifier',
    chartSub: (wCm, hCm) =>
      `Rangs impairs (end. ←) à droite · Rangs pairs (env. →) à gauche · ~${wCm} × ${hCm} cm en fil n°10`,
    rowMinus: 'Rang −',
    rowPlus: 'Rang +',
    rowLabel: (r, total) => `Rang ${r}/${total}`,
    trackerOff: 'Suivi désactivé',
    hide: 'Masquer',
    track: 'Suivre',
    currentRow: 'Rang actuel : ',
    writtenHeading: 'Instructions rang par rang (de bas en haut)',
    totalDc: (n) => `${n} brides au total`,
    writtenSub: 'Cliquez sur un rang ci-dessous pour le surligner sur la grille pendant le crochet.',
  },
};

type LoadedImage = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  name: string;
};

function resampleImageToRgba(
  src: LoadedImage,
  targetWidth: number,
  targetHeight: number,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(targetWidth * targetHeight * 4);
  const scaleX = src.width / targetWidth;
  const scaleY = src.height / targetHeight;
  for (let y = 0; y < targetHeight; y++) {
    for (let x = 0; x < targetWidth; x++) {
      const sx = Math.min(src.width - 1, Math.floor((x + 0.5) * scaleX));
      const sy = Math.min(src.height - 1, Math.floor((y + 0.5) * scaleY));
      const si = (sy * src.width + sx) * 4;
      const di = (y * targetWidth + x) * 4;
      out[di] = src.rgba[si];
      out[di + 1] = src.rgba[si + 1];
      out[di + 2] = src.rgba[si + 2];
      out[di + 3] = src.rgba[si + 3];
    }
  }
  return out;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function renderFiletCanvas(
  canvas: HTMLCanvasElement,
  grid: FiletGrid,
  opts: {
    cellPx: number;
    activeRowNum: number | null;
    showMeshCross?: boolean;
    titleCaption?: string;
  },
) {
  const { cellPx, activeRowNum, showMeshCross = true, titleCaption } = opts;
  const marginX = Math.max(30, Math.round(cellPx * 1.9));
  const marginTop = titleCaption ? 46 : 26;
  const marginBottom = 28;
  const gridW = grid.width * cellPx;
  const gridH = grid.height * cellPx;

  canvas.width = gridW + marginX * 2;
  canvas.height = gridH + marginTop + marginBottom;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#faf8f4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (titleCaption) {
    ctx.fillStyle = '#17171a';
    ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleCaption, marginX, 22);
  }

  for (let y = 0; y < grid.height; y++) {
    const rowNum = grid.height - y;
    const isActiveRow = activeRowNum === rowNum;
    for (let x = 0; x < grid.width; x++) {
      const solid = grid.cells[y * grid.width + x] === 1;
      const px = marginX + x * cellPx;
      const py = marginTop + y * cellPx;

      if (solid) {
        ctx.fillStyle = isActiveRow ? '#2539d8' : '#1f232b';
        ctx.fillRect(px, py, cellPx, cellPx);
        if (showMeshCross && cellPx >= 12) {
          ctx.strokeStyle = isActiveRow
            ? 'rgba(255,255,255,0.28)'
            : 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px + 2, py + 2);
          ctx.lineTo(px + cellPx - 2, py + cellPx - 2);
          ctx.moveTo(px + cellPx - 2, py + 2);
          ctx.lineTo(px + 2, py + cellPx - 2);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = isActiveRow ? '#eef1ff' : '#ffffff';
        ctx.fillRect(px, py, cellPx, cellPx);
      }
    }
  }

  // Thin cell lines + bold 5-square guide lines
  for (let x = 0; x <= grid.width; x++) {
    const px = marginX + x * cellPx + 0.5;
    const isGuide = x % 5 === 0 || x === grid.width;
    ctx.strokeStyle = isGuide ? '#52525b' : '#d4d4d8';
    ctx.lineWidth = isGuide ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(px, marginTop);
    ctx.lineTo(px, marginTop + gridH);
    ctx.stroke();
  }
  for (let y = 0; y <= grid.height; y++) {
    const py = marginTop + y * cellPx + 0.5;
    const rowFromBottom = grid.height - y;
    const isGuide = rowFromBottom % 5 === 0 || y === 0 || y === grid.height;
    ctx.strokeStyle = isGuide ? '#52525b' : '#d4d4d8';
    ctx.lineWidth = isGuide ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(marginX, py);
    ctx.lineTo(marginX + gridW, py);
    ctx.stroke();
  }

  // Highlight active row frame
  if (activeRowNum !== null && activeRowNum >= 1 && activeRowNum <= grid.height) {
    const activeY = grid.height - activeRowNum;
    ctx.strokeStyle = '#3346f0';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(
      marginX - 1,
      marginTop + activeY * cellPx - 1,
      gridW + 2,
      cellPx + 2,
    );
  }

  // Bottom-up row numbers (odd RS on right, even WS on left, plus every 5th)
  const labelFontSize = Math.max(9, Math.min(12, Math.floor(cellPx * 0.62)));
  ctx.font = `600 ${labelFontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.textBaseline = 'middle';

  for (let rowNum = 1; rowNum <= grid.height; rowNum++) {
    const y = grid.height - rowNum;
    const cy = marginTop + y * cellPx + cellPx / 2;
    const isRS = rowNum % 2 === 1;
    const show =
      grid.height <= 30 || rowNum === 1 || rowNum === grid.height || rowNum % 5 === 0 || rowNum === activeRowNum;
    if (!show) continue;
    ctx.fillStyle = rowNum === activeRowNum ? '#3346f0' : '#52525b';
    if (isRS) {
      ctx.textAlign = 'left';
      ctx.fillText(String(rowNum), marginX + gridW + 6, cy);
    } else {
      ctx.textAlign = 'right';
      ctx.fillText(String(rowNum), marginX - 6, cy);
    }
  }

  // Column numbers along bottom
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#52525b';
  for (let col = 1; col <= grid.width; col++) {
    if (grid.width > 30 && col !== 1 && col !== grid.width && col % 5 !== 0) continue;
    const cx = marginX + (col - 1) * cellPx + cellPx / 2;
    ctx.fillText(String(col), cx, marginTop + gridH + 7);
  }
}

export function FiletCrochetStudio({ locale = 'en' }: { locale?: Locale }) {
  const copy = FILET_COPY[locale];
  const [mode, setMode] = useState<CreationMode>('text');
  const [meshType, setMeshType] = useState<FiletMeshType>('3dc');
  const [brush, setBrush] = useState<BrushMode>('toggle');

  // Text mode controls
  const [nameText, setNameText] = useState('HOME');
  const [textPadding, setTextPadding] = useState(2);
  const [addBorderFrame, setAddBorderFrame] = useState(true);
  const [textInvert, setTextInvert] = useState(false);

  // Image mode controls
  const [loadedImage, setLoadedImage] = useState<LoadedImage | null>(null);
  const [imageCols, setImageCols] = useState(32);
  const [threshold, setThreshold] = useState(128);
  const [imageInvert, setImageInvert] = useState(false);

  // Template / blank controls
  const [templateId, setTemplateId] = useState<FiletTemplateId>('heart');
  const [blankCols, setBlankCols] = useState(25);
  const [blankRows, setBlankRows] = useState(25);

  // Editable grid + row tracker
  const [grid, setGrid] = useState<FiletGrid>(() =>
    renderTextToFiletGrid({ text: 'HOME', padding: 2, addBorderFrame: true }),
  );
  const [activeRowNum, setActiveRowNum] = useState<number | null>(1);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const draggingValRef = useRef<0 | 1 | null>(null);

  // Helper updaters (keeps grid synchronized directly inside event handlers, avoiding setState-in-effect)
  function applyTextGrid(next: {
    text?: string;
    padding?: number;
    frame?: boolean;
    invert?: boolean;
  }) {
    const t = next.text ?? nameText;
    const p = next.padding ?? textPadding;
    const f = next.frame ?? addBorderFrame;
    const inv = next.invert ?? textInvert;
    setGrid(
      renderTextToFiletGrid({
        text: t,
        padding: p,
        addBorderFrame: f,
        invert: inv,
      }),
    );
  }

  function applyImageGrid(next: {
    img?: LoadedImage | null;
    cols?: number;
    cutoff?: number;
    invert?: boolean;
  }) {
    const src = next.img !== undefined ? next.img : loadedImage;
    if (!src) return;
    const cols = Math.max(12, Math.min(80, next.cols ?? imageCols));
    const aspect = src.height / Math.max(1, src.width);
    const rows = Math.max(10, Math.min(80, Math.round(cols * aspect)));
    const resampled = resampleImageToRgba(src, cols, rows);
    setGrid(
      imageRgbaToFiletGrid({
        rgba: resampled,
        width: cols,
        height: rows,
        threshold: next.cutoff ?? threshold,
        invert: next.invert ?? imageInvert,
      }),
    );
  }

  const stats = useMemo(() => calculateFiletStats(grid, meshType), [grid, meshType]);
  const writtenRows = useMemo(
    () => generateFiletRowInstructions(grid, meshType),
    [grid, meshType],
  );

  const effectiveActiveRow =
    activeRowNum === null ? null : Math.max(1, Math.min(grid.height, activeRowNum));

  const displayCellPx = useMemo(() => {
    const maxDim = Math.max(grid.width, grid.height);
    if (maxDim <= 24) return 22;
    if (maxDim <= 40) return 16;
    if (maxDim <= 60) return 12;
    return 10;
  }, [grid.width, grid.height]);

  useEffect(() => {
    if (!canvasRef.current) return;
    renderFiletCanvas(canvasRef.current, grid, {
      cellPx: displayCellPx,
      activeRowNum: effectiveActiveRow,
      showMeshCross: true,
    });
  }, [grid, displayCellPx, effectiveActiveRow]);

  function handleFileChange(file: File | undefined) {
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
        const data = ctx.getImageData(0, 0, w, h).data;
        const autoT = computeOtsuThreshold(data);
        const nextImg: LoadedImage = { width: w, height: h, rgba: data, name: file.name };
        setThreshold(autoT);
        setLoadedImage(nextImg);
        setMode('image');
        applyImageGrid({ img: nextImg, cutoff: autoT });
      };
      if (typeof reader.result === 'string') img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function locateCell(e: React.PointerEvent<HTMLCanvasElement>): { x: number; y: number } | null {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;
    const marginX = Math.max(30, Math.round(displayCellPx * 1.9));
    const marginTop = 26;
    const gx = Math.floor((cx - marginX) / displayCellPx);
    const gy = Math.floor((cy - marginTop) / displayCellPx);
    if (gx < 0 || gx >= grid.width || gy < 0 || gy >= grid.height) return null;
    return { x: gx, y: gy };
  }

  function paintCell(x: number, y: number, targetValue: 0 | 1) {
    setGrid((prev) => {
      const idx = y * prev.width + x;
      if (prev.cells[idx] === targetValue) return prev;
      const next = new Uint8Array(prev.cells);
      next[idx] = targetValue;
      return { ...prev, cells: next };
    });
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const hit = locateCell(e);
    if (!hit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const current = grid.cells[hit.y * grid.width + hit.x];
    const target: 0 | 1 =
      brush === 'solid' ? 1 : brush === 'open' ? 0 : current === 1 ? 0 : 1;
    draggingValRef.current = target;
    paintCell(hit.x, hit.y, target);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (draggingValRef.current === null) return;
    const hit = locateCell(e);
    if (!hit) return;
    paintCell(hit.x, hit.y, draggingValRef.current);
  }

  function handlePointerUp() {
    draggingValRef.current = null;
  }

  function handleDownloadPng() {
    const off = document.createElement('canvas');
    const caption = `Pixvael Filet Crochet · ${grid.width}×${grid.height} squares · ${meshType.toUpperCase()} mesh · Foundation Ch ${stats.foundationChain}`;
    renderFiletCanvas(off, grid, {
      cellPx: Math.max(20, Math.min(30, Math.floor(1100 / Math.max(grid.width, 20)))),
      activeRowNum: null,
      showMeshCross: true,
      titleCaption: caption,
    });
    off.toBlob((blob) => {
      if (blob) downloadBlob(blob, `filet-crochet-${grid.width}x${grid.height}.png`);
    }, 'image/png');
  }

  function handleDownloadTxt() {
    const txt = buildFiletPatternTxt(grid, meshType);
    downloadBlob(
      new Blob([txt], { type: 'text/plain;charset=utf-8' }),
      `filet-crochet-rows-${grid.width}x${grid.height}.txt`,
    );
  }

  async function handleCopyRows() {
    const txt = buildFiletPatternTxt(grid, meshType);
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedNotice(copy.copiedNotice);
      setTimeout(() => setCopiedNotice(null), 2200);
    } catch {
      setCopiedNotice(copy.clipboardBlocked);
    }
  }

  function invertCurrentGrid() {
    setGrid((prev) => {
      const next = new Uint8Array(prev.cells.length);
      for (let i = 0; i < prev.cells.length; i++) next[i] = prev.cells[i] === 1 ? 0 : 1;
      return { ...prev, cells: next };
    });
  }

  return (
    <section
      id="tool"
      className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start"
      aria-label={copy.studioAria}
    >
      {/* Left control rail */}
      <div className="flex flex-col gap-4 rounded-2xl border border-st-line bg-st-surface p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.step1Start}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-xl bg-st-sunken p-1">
            {(
              [
                ['text', copy.modes.text],
                ['image', copy.modes.image],
                ['template', copy.modes.template],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMode(id);
                  if (id === 'text') {
                    applyTextGrid({});
                  } else if (id === 'image' && loadedImage) {
                    applyImageGrid({});
                  } else if (id === 'template') {
                    setGrid(createFiletTemplate(templateId));
                  }
                }}
                className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                  mode === id
                    ? 'bg-st-surface text-st-ink shadow-xs'
                    : 'text-st-ink-2 hover:text-st-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'text' && (
          <div className="flex flex-col gap-3 rounded-xl border border-st-line bg-st-sunken/60 p-3.5">
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-st-ink">
              {copy.wordLabel}
              <input
                type="text"
                maxLength={14}
                value={nameText}
                onChange={(e) => {
                  const val = e.target.value;
                  setNameText(val);
                  applyTextGrid({ text: val });
                }}
                placeholder="HOME"
                className="rounded-lg border border-st-line bg-st-surface px-3 py-2 font-mono text-sm font-semibold uppercase text-st-ink focus:border-st-accent focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['HOME', 'LOVE', 'MAMA', 'COZY', 'A<3B'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setNameText(preset);
                    applyTextGrid({ text: preset });
                  }}
                  className="rounded-md border border-st-line bg-st-surface px-2 py-1 font-mono text-[11px] font-medium text-st-ink-2 hover:border-st-accent hover:text-st-ink"
                >
                  {preset}
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between text-xs text-st-ink-2">
              <span>{copy.openMargin(textPadding)}</span>
              <input
                type="range"
                min={1}
                max={4}
                value={textPadding}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTextPadding(val);
                  applyTextGrid({ padding: val });
                }}
                className="w-28 accent-[var(--st-accent)]"
              />
            </label>
            <div className="flex flex-wrap gap-3 text-xs text-st-ink-2">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={addBorderFrame}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAddBorderFrame(checked);
                    applyTextGrid({ frame: checked });
                  }}
                />
                {copy.solidBorder}
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={textInvert}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setTextInvert(checked);
                    applyTextGrid({ invert: checked });
                  }}
                />
                {copy.openLettersOnSolid}
              </label>
            </div>
          </div>
        )}

        {mode === 'image' && (
          <div className="flex flex-col gap-3 rounded-xl border border-st-line bg-st-sunken/60 p-3.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-xl border border-dashed border-st-accent/60 bg-st-surface px-3 py-3 text-center text-xs font-semibold text-st-accent-text hover:bg-st-accent-tint"
            >
              {loadedImage
                ? copy.loadedPrefix(loadedImage.name)
                : copy.uploadPhoto}
            </button>
            <label className="flex flex-col gap-1 text-xs text-st-ink-2">
              <span className="flex justify-between font-medium">
                <span>{copy.chartWidth}</span>
                <span className="font-mono text-st-ink">{copy.squaresUnit(imageCols)}</span>
              </span>
              <input
                type="range"
                min={16}
                max={72}
                value={imageCols}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setImageCols(val);
                  applyImageGrid({ cols: val });
                }}
                className="accent-[var(--st-accent)]"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-st-ink-2">
              <span className="flex justify-between font-medium">
                <span>{copy.bwCutoff}</span>
                <span className="font-mono text-st-ink">{threshold}</span>
              </span>
              <input
                type="range"
                min={20}
                max={235}
                value={threshold}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setThreshold(val);
                  applyImageGrid({ cutoff: val });
                }}
                className="accent-[var(--st-accent)]"
              />
            </label>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label className="flex items-center gap-1.5 text-st-ink-2">
                <input
                  type="checkbox"
                  checked={imageInvert}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setImageInvert(checked);
                    applyImageGrid({ invert: checked });
                  }}
                />
                {copy.invertOpenSolid}
              </label>
              {loadedImage && (
                <button
                  type="button"
                  onClick={() => {
                    const autoT = computeOtsuThreshold(loadedImage.rgba);
                    setThreshold(autoT);
                    applyImageGrid({ cutoff: autoT });
                  }}
                  className="rounded-md border border-st-line bg-st-surface px-2 py-1 text-[11px] font-semibold text-st-ink hover:border-st-accent"
                >
                  {copy.autoThreshold}
                </button>
              )}
            </div>
          </div>
        )}

        {mode === 'template' && (
          <div className="flex flex-col gap-3 rounded-xl border border-st-line bg-st-sunken/60 p-3.5">
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['heart', copy.templates.heart],
                  ['star', copy.templates.star],
                  ['rose', copy.templates.rose],
                  ['home', copy.templates.home],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTemplateId(id);
                    setGrid(createFiletTemplate(id));
                  }}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                    templateId === id
                      ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                      : 'border-st-line bg-st-surface text-st-ink-2 hover:text-st-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2 border-t border-st-line pt-2.5">
              <label className="flex flex-1 flex-col gap-1 text-[11px] text-st-ink-2">
                {copy.cols}
                <input
                  type="number"
                  min={8}
                  max={70}
                  value={blankCols}
                  onChange={(e) => setBlankCols(Number(e.target.value))}
                  className="rounded-md border border-st-line bg-st-surface px-2 py-1 font-mono text-xs text-st-ink"
                />
              </label>
              <label className="flex flex-1 flex-col gap-1 text-[11px] text-st-ink-2">
                {copy.rows}
                <input
                  type="number"
                  min={8}
                  max={70}
                  value={blankRows}
                  onChange={(e) => setBlankRows(Number(e.target.value))}
                  className="rounded-md border border-st-line bg-st-surface px-2 py-1 font-mono text-xs text-st-ink"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setTemplateId('blank');
                  setGrid(createEmptyFiletGrid(blankCols, blankRows, 0));
                }}
                className="rounded-lg bg-st-invert px-3 py-1.5 text-xs font-semibold text-st-on-invert"
              >
                {copy.newBlank}
              </button>
            </div>
          </div>
        )}

        {/* Mesh type */}
        <div className="border-t border-st-line pt-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-st-ink-3">
            {copy.step2MeshBrush}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setMeshType('3dc')}
              className={`rounded-xl border px-2.5 py-2 text-left text-xs ${
                meshType === '3dc'
                  ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                  : 'border-st-line bg-st-surface text-st-ink-2'
              }`}
            >
              <span className="block font-semibold">{copy.mesh3Title}</span>
              <span className="text-[11px] opacity-80">{copy.mesh3Sub}</span>
            </button>
            <button
              type="button"
              onClick={() => setMeshType('4dc')}
              className={`rounded-xl border px-2.5 py-2 text-left text-xs ${
                meshType === '4dc'
                  ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                  : 'border-st-line bg-st-surface text-st-ink-2'
              }`}
            >
              <span className="block font-semibold">{copy.mesh4Title}</span>
              <span className="text-[11px] opacity-80">{copy.mesh4Sub}</span>
            </button>
          </div>

          <div className="mt-2.5 flex items-center gap-1.5">
            {(
              [
                ['toggle', copy.brushes.toggle],
                ['solid', copy.brushes.solid],
                ['open', copy.brushes.open],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBrush(id)}
                className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                  brush === id
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-surface text-st-ink-2'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={invertCurrentGrid}
              title={copy.invertTitle}
              className="rounded-lg border border-st-line bg-st-surface px-2.5 py-1.5 text-xs font-semibold text-st-ink-2 hover:text-st-ink"
            >
              {copy.invertBtn}
            </button>
          </div>
        </div>

        {/* Live foundation chain & yarn stats */}
        <div className="grid grid-cols-2 gap-2 border-t border-st-line pt-3 text-xs">
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">{copy.foundationChain}</p>
            <p className="mt-0.5 font-mono text-base font-bold text-st-ink">
              Ch {stats.foundationChain}
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">{copy.gridSize}</p>
            <p className="mt-0.5 font-mono text-base font-bold text-st-ink">
              {stats.width} × {stats.height}
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">{copy.solidOpen}</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              {stats.solidBlocks} ■ / {stats.openMeshes} □
            </p>
          </div>
          <div className="rounded-xl bg-st-sunken p-2.5">
            <p className="text-[11px] text-st-ink-3">{copy.estThread}</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-st-ink">
              ~{stats.estimatedThreadMeters} m
            </p>
          </div>
        </div>

        {/* Exports */}
        <div className="flex flex-col gap-2 border-t border-st-line pt-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="w-full rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {copy.downloadPng}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopyRows}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              {copy.copyRows}
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="rounded-xl border border-st-line bg-st-surface px-3 py-2 text-xs font-semibold text-st-ink hover:border-st-accent"
            >
              {copy.downloadTxt}
            </button>
          </div>
          {copiedNotice && (
            <p className="text-center text-xs font-medium text-st-accent-text">{copiedNotice}</p>
          )}
        </div>
      </div>

      {/* Right interactive chart + row tracker */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-st-ink">
                {copy.chartHeading}
              </p>
              <p className="text-xs text-st-ink-3">
                {copy.chartSub(stats.estimatedWidthCm, stats.estimatedHeightCm)}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveRowNum((r) => (r === null ? 1 : Math.max(1, r - 1)))
                }
                className="rounded-lg border border-st-line px-2.5 py-1 text-xs font-semibold text-st-ink hover:border-st-accent"
              >
                {copy.rowMinus}
              </button>
              <span className="min-w-[82px] text-center font-mono text-xs font-semibold text-st-accent-text">
                {effectiveActiveRow ? copy.rowLabel(effectiveActiveRow, grid.height) : copy.trackerOff}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveRowNum((r) =>
                    r === null ? 1 : Math.min(grid.height, r + 1),
                  )
                }
                className="rounded-lg border border-st-line px-2.5 py-1 text-xs font-semibold text-st-ink hover:border-st-accent"
              >
                {copy.rowPlus}
              </button>
              <button
                type="button"
                onClick={() => setActiveRowNum((r) => (r === null ? 1 : null))}
                className="rounded-lg border border-st-line px-2 py-1 text-xs text-st-ink-2 hover:text-st-ink"
              >
                {effectiveActiveRow ? copy.hide : copy.track}
              </button>
            </div>
          </div>

          <div className="overflow-auto rounded-xl border border-st-line bg-[#faf8f4] p-2">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="mx-auto block max-w-full cursor-crosshair touch-none"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>

          {effectiveActiveRow !== null && writtenRows[effectiveActiveRow - 1] && (
            <div className="mt-3 rounded-xl border border-st-accent/30 bg-st-accent-tint/60 px-3.5 py-2.5 font-mono text-xs text-st-ink">
              <span className="font-bold text-st-accent-text">{copy.currentRow}</span>
              {writtenRows[effectiveActiveRow - 1]}
            </div>
          )}
        </div>

        {/* Written row-by-row instructions */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-st-ink">
              {copy.writtenHeading}
            </h2>
            <span className="font-mono text-xs text-st-ink-3">
              {copy.totalDc(stats.totalDoubleCrochets)}
            </span>
          </div>
          <p className="mt-1 text-xs text-st-ink-2">
            {copy.writtenSub}
          </p>
          <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-st-line bg-st-sunken/60 p-2 font-mono text-xs">
            {writtenRows.map((line, i) => {
              const rowNum = i + 1;
              const isSelected = effectiveActiveRow === rowNum;
              return (
                <button
                  key={rowNum}
                  type="button"
                  onClick={() => setActiveRowNum(rowNum)}
                  className={`block w-full rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-st-accent text-white font-semibold'
                      : 'text-st-ink-2 hover:bg-st-surface hover:text-st-ink'
                  }`}
                >
                  {line}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
