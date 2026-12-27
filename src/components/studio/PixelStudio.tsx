'use client';

// 新版像素画转换器(工作室设计,2026-11)。
// 引擎沿用 workers/pixelize.worker.ts、lib/palettes、lib/exporters 和原有埋点事件;
// 只换界面:工具在第一屏、默认对比视图、示例图、调色板实时预览、导出尺寸可选。
// Minecraft 模式仍在 PixelConverter.tsx 里,这里只做 pixel 模式。

import { useCallback, useEffect, useRef, useState } from 'react';
import { PIXVAEL_EVENTS, trackEvent } from '@/lib/analytics';
import { encodePng, triggerDownload } from '@/lib/exporters';
import type { Locale } from '@/lib/i18n';
import { PALETTES, getPalette, type Palette } from '@/lib/palettes';
import { pixelize } from '@/lib/pixelize';
import type {
  PixelizeWorkerRequest,
  PixelizeWorkerResponse,
} from '@/lib/pixelize-worker-types';
import { registerStudio, takeStudioTransfer } from '@/lib/studio-language';
import { rememberImageForMinecraftMode } from '@/lib/session-image';

const MAX_DIM = 1280; // 最大处理边长,防止大图爆内存(与 PixelConverter 一致)
const PREVIEW_MAX_COLUMNS = 160; // 调色板小预览的最大列数
const MAX_EXPORT_DIM = 4096;
const BLOCK_PRESETS = [4, 8, 12, 16, 24, 32] as const;
const RAINBOW = ['#e4572e', '#f3a712', '#f6e27f', '#76b041', '#17bebb', '#2e86ab', '#5d4e8c', '#c2185b'];

type View = 'pixel' | 'compare' | 'original';
type ExportSize = 'grid' | 'source' | 'double';

type PixelStudioCopy = {
  views: Record<View, string>;
  previewModeAria: string;
  samples: Record<'portrait' | 'cat' | 'hero', string>;
  exportOptions: Record<ExportSize, string>;
  loadingSample: string;
  loadingSampleEllipsis: string;
  rendering: string;
  blocksSuffix: string;
  dropToConvert: string;
  trySample: string;
  orDropFile: string;
  uploadButton: string;
  convertingPrefix: string;
  convertingSuffix: string;
  settingsAria: string;
  blockSize: string;
  blockSizePresetSuffix: string;
  palette: string;
  allColors: string;
  colorsSuffix: string;
  effects: string;
  dithering: string;
  ditheringDesc: string;
  showGrid: string;
  showGridDesc: string;
  exportSize: string;
  downloadPng: string;
  preparing: string;
  openPng: string;
  failedPng: string;
  paletteSectionTitle: string;
  paletteSectionDesc: string;
  compareSliderAria: string;
  originalBadge: string;
  pixelArtBadge: string;
  invalidFileAlert: string;
  paletteNames: Record<string, string>;
};

const PIXEL_STUDIO_COPY: Record<Locale, PixelStudioCopy> = {
  en: {
    views: { pixel: 'Pixel art', compare: 'Compare', original: 'Original' },
    previewModeAria: 'Preview mode',
    samples: { portrait: 'Portrait', cat: 'Cat', hero: 'Game hero' },
    exportOptions: { grid: '1 px/block', source: 'Full size', double: '2×' },
    loadingSample: 'Loading sample…',
    loadingSampleEllipsis: 'Loading a sample…',
    rendering: 'Rendering…',
    blocksSuffix: ' blocks',
    dropToConvert: 'Drop to convert',
    trySample: 'Try a sample',
    orDropFile: 'or drop a file on the canvas',
    uploadButton: 'Upload your image',
    convertingPrefix: 'Converting ',
    convertingSuffix: ' on this device',
    settingsAria: 'Converter settings',
    blockSize: 'Block size',
    blockSizePresetSuffix: ' pixel blocks',
    palette: 'Palette',
    allColors: 'all colors',
    colorsSuffix: ' colors',
    effects: 'Effects',
    dithering: 'Dithering',
    ditheringDesc: 'Floyd-Steinberg. Smoother shading with small palettes.',
    showGrid: 'Show block grid',
    showGridDesc: 'Preview only. Handy for bead and cross-stitch plans.',
    exportSize: 'Export size',
    downloadPng: 'Download PNG',
    preparing: 'Preparing PNG…',
    openPng: 'PNG ready · Open to save manually',
    failedPng: 'Could not export PNG. Try again.',
    paletteSectionTitle: 'Your picture in every palette',
    paletteSectionDesc: 'Live previews of the image above. Pick one and the converter switches to it.',
    compareSliderAria: 'Drag to compare the original and the pixel art',
    originalBadge: 'Original',
    pixelArtBadge: 'Pixel art',
    invalidFileAlert: 'Please drop an image file (JPG, PNG, or WebP).',
    paletteNames: {},
  },
  ja: {
    views: { pixel: 'ドット絵', compare: '比較', original: '元画像' },
    previewModeAria: '表示モード',
    samples: { portrait: '人物', cat: 'ネコ', hero: 'キャラ' },
    exportOptions: { grid: '1px/マス', source: '等倍', double: '2×' },
    loadingSample: '見本を読み込み中…',
    loadingSampleEllipsis: '見本を読み込んでいます…',
    rendering: '変換中…',
    blocksSuffix: ' ドット',
    dropToConvert: 'ここにドロップして変換',
    trySample: '見本で試す',
    orDropFile: 'または画像をここにドロップ',
    uploadButton: '画像をアップロード',
    convertingPrefix: '変換中: ',
    convertingSuffix: '（ブラウザ内処理）',
    settingsAria: '変換設定',
    blockSize: 'ドットサイズ',
    blockSizePresetSuffix: ' ピクセルブロック',
    palette: 'カラーパレット',
    allColors: 'フルカラー',
    colorsSuffix: '色',
    effects: '仕上げ効果',
    dithering: 'ディザリング',
    ditheringDesc: '誤差拡散法で少ない色数でも滑らかな陰影を再現。',
    showGrid: 'グリッド線を表示',
    showGridDesc: 'アイロンビーズ・クロスステッチ図案の確認に便利です。',
    exportSize: '書き出しサイズ',
    downloadPng: 'PNGをダウンロード',
    preparing: 'PNGを作成中…',
    openPng: 'PNG作成完了 · 開いて手動で保存',
    failedPng: 'PNGを出力できません。再試行してください。',
    paletteSectionTitle: 'パレット別の仕上がりプレビュー',
    paletteSectionDesc: 'クリックすると上の変換設定がそのパレットに切り替わります。',
    compareSliderAria: 'スライダーを動かして元画像とドット絵を比較',
    originalBadge: '元画像',
    pixelArtBadge: 'ドット絵',
    invalidFileAlert: 'JPG・PNG・WebP などの画像ファイルを選択してください。',
    paletteNames: { full: 'フルカラー', retro: 'レトロ PICO-8', gameboy: 'ゲームボーイ' },
  },
  ko: {
    views: { pixel: '도트 아트', compare: '비교', original: '원본' },
    previewModeAria: '미리보기 모드',
    samples: { portrait: '인물', cat: '고양이', hero: '캐릭터' },
    exportOptions: { grid: '1px/칸', source: '원본 크기', double: '2×' },
    loadingSample: '샘플 불러오는 중…',
    loadingSampleEllipsis: '샘플 이미지를 불러오고 있습니다…',
    rendering: '변환 중…',
    blocksSuffix: ' 블록',
    dropToConvert: '여기에 놓아 변환하기',
    trySample: '샘플 체험',
    orDropFile: '또는 이미지를 여기에 끌어다 놓으세요',
    uploadButton: '이미지 업로드',
    convertingPrefix: '기기 내 변환 중: ',
    convertingSuffix: '',
    settingsAria: '변환기 설정',
    blockSize: '도트 크기',
    blockSizePresetSuffix: ' 픽셀 블록',
    palette: '색상 팔레트',
    allColors: '전체 색상',
    colorsSuffix: '색',
    effects: '효과',
    dithering: '디더링',
    ditheringDesc: 'Floyd-Steinberg 방식. 적은 색상에서도 부드러운 명암을 만듭니다.',
    showGrid: '격자선 표시',
    showGridDesc: '펄러비즈·십자수 도안 칸을 확인할 때 유용합니다.',
    exportSize: '내보내기 크기',
    downloadPng: 'PNG 다운로드',
    preparing: 'PNG 준비 중…',
    openPng: 'PNG 준비 완료 · 열어서 직접 저장',
    failedPng: 'PNG 내보내기에 실패했습니다. 다시 시도하세요.',
    paletteSectionTitle: '팔레트별 실시간 미리보기',
    paletteSectionDesc: '원하는 팔레트를 클릭하면 위 변환기에 바로 적용됩니다.',
    compareSliderAria: '슬라이더를 끌어 원본과 도트 아트를 비교하세요',
    originalBadge: '원본',
    pixelArtBadge: '도트 아트',
    invalidFileAlert: 'JPG, PNG 또는 WebP 이미지 파일을 선택해 주세요.',
    paletteNames: { full: '풀 컬러', retro: '레트로 PICO-8', gameboy: '게임보이' },
  },
  es: {
    views: { pixel: 'Pixel art', compare: 'Comparar', original: 'Original' },
    previewModeAria: 'Modo de vista',
    samples: { portrait: 'Retrato', cat: 'Gato', hero: 'Héroe' },
    exportOptions: { grid: '1 px/bloque', source: 'Tamaño real', double: '2×' },
    loadingSample: 'Cargando ejemplo…',
    loadingSampleEllipsis: 'Cargando imagen de ejemplo…',
    rendering: 'Procesando…',
    blocksSuffix: ' bloques',
    dropToConvert: 'Suelta aquí para convertir',
    trySample: 'Probar ejemplo',
    orDropFile: 'o arrastra una imagen aquí',
    uploadButton: 'Subir imagen',
    convertingPrefix: 'Convirtiendo ',
    convertingSuffix: ' en este dispositivo',
    settingsAria: 'Ajustes del conversor',
    blockSize: 'Tamaño de píxel',
    blockSizePresetSuffix: ' bloques de píxel',
    palette: 'Paleta',
    allColors: 'todos los colores',
    colorsSuffix: ' colores',
    effects: 'Efectos',
    dithering: 'Tramado (Dithering)',
    ditheringDesc: 'Floyd-Steinberg. Degradados suaves con pocas paletas.',
    showGrid: 'Mostrar cuadrícula',
    showGridDesc: 'Solo vista previa. Útil para Hama Beads y punto de cruz.',
    exportSize: 'Tamaño PNG',
    downloadPng: 'Descargar PNG',
    preparing: 'Preparando PNG…',
    openPng: 'PNG listo · Abrir para guardar manualmente',
    failedPng: 'Error al exportar el PNG. Vuelve a intentarlo.',
    paletteSectionTitle: 'Tu imagen en cada paleta',
    paletteSectionDesc: 'Vistas previas en vivo. Pulsa una para aplicarla arriba.',
    compareSliderAria: 'Arrastra para comparar original y pixel art',
    originalBadge: 'Original',
    pixelArtBadge: 'Pixel art',
    invalidFileAlert: 'Por favor elige una imagen válida (JPG, PNG o WebP).',
    paletteNames: { full: 'Color completo', retro: 'Retro PICO-8', gameboy: 'Game Boy' },
  },
  'pt-BR': {
    views: { pixel: 'Pixel art', compare: 'Comparar', original: 'Original' },
    previewModeAria: 'Modo de visualização',
    samples: { portrait: 'Retrato', cat: 'Gato', hero: 'Herói' },
    exportOptions: { grid: '1 px/bloco', source: 'Tamanho real', double: '2×' },
    loadingSample: 'Carregando exemplo…',
    loadingSampleEllipsis: 'Carregando imagem de exemplo…',
    rendering: 'Convertendo…',
    blocksSuffix: ' blocos',
    dropToConvert: 'Solte aqui para converter',
    trySample: 'Testar exemplo',
    orDropFile: 'ou solte um arquivo aqui',
    uploadButton: 'Enviar imagem',
    convertingPrefix: 'Convertendo ',
    convertingSuffix: ' neste dispositivo',
    settingsAria: 'Ajustes do conversor',
    blockSize: 'Tamanho do pixel',
    blockSizePresetSuffix: ' blocos de pixel',
    palette: 'Paleta',
    allColors: 'todas as cores',
    colorsSuffix: ' cores',
    effects: 'Efeitos',
    dithering: 'Pontilhamento (Dithering)',
    ditheringDesc: 'Floyd-Steinberg. Suaviza transições com paletas curtas.',
    showGrid: 'Mostrar grade',
    showGridDesc: 'Apenas visualização. Útil para Perler Beads e ponto cruz.',
    exportSize: 'Escala PNG',
    downloadPng: 'Baixar PNG',
    preparing: 'Preparando PNG…',
    openPng: 'PNG pronto · Abrir para salvar manualmente',
    failedPng: 'Falha ao exportar PNG. Tente novamente.',
    paletteSectionTitle: 'Sua imagem em cada paleta',
    paletteSectionDesc: 'Prévias ao vivo. Clique em uma para aplicar no conversor.',
    compareSliderAria: 'Arraste para comparar a imagem original e a pixel art',
    originalBadge: 'Original',
    pixelArtBadge: 'Pixel art',
    invalidFileAlert: 'Escolha um arquivo de imagem válido (JPG, PNG ou WebP).',
    paletteNames: { full: 'Cor completa', retro: 'Retrô PICO-8', gameboy: 'Game Boy' },
  },
  de: {
    views: { pixel: 'Pixel-Art', compare: 'Vergleich', original: 'Original' },
    previewModeAria: 'Vorschaumodus',
    samples: { portrait: 'Porträt', cat: 'Katze', hero: 'Held' },
    exportOptions: { grid: '1 px/Block', source: 'Quellgröße', double: '2×' },
    loadingSample: 'Beispiel wird geladen…',
    loadingSampleEllipsis: 'Beispielbild wird geladen…',
    rendering: 'Wird umgewandelt…',
    blocksSuffix: ' Blöcke',
    dropToConvert: 'Zum Konvertieren hier ablegen',
    trySample: 'Beispiel testen',
    orDropFile: 'oder Datei hierher ziehen',
    uploadButton: 'Bild hochladen',
    convertingPrefix: 'Konvertiere ',
    convertingSuffix: ' lokal auf diesem Gerät',
    settingsAria: 'Konverter-Einstellungen',
    blockSize: 'Pixelgröße',
    blockSizePresetSuffix: ' Pixelblöcke',
    palette: 'Palette',
    allColors: 'alle Farben',
    colorsSuffix: ' Farben',
    effects: 'Effekte',
    dithering: 'Dithering',
    ditheringDesc: 'Floyd-Steinberg. Glättet Übergänge bei kleinen Paletten.',
    showGrid: 'Raster anzeigen',
    showGridDesc: 'Nur Vorschau. Hilfreich für Bügelperlen und Kreuzstich.',
    exportSize: 'PNG-Größe',
    downloadPng: 'PNG herunterladen',
    preparing: 'PNG wird erstellt…',
    openPng: 'PNG bereit · Zum Speichern öffnen',
    failedPng: 'PNG-Export fehlgeschlagen. Bitte erneut versuchen.',
    paletteSectionTitle: 'Dein Bild in jeder Palette',
    paletteSectionDesc: 'Live-Vorschauen. Klicke eine Palette an, um sie anzuwenden.',
    compareSliderAria: 'Ziehen zum Vergleichen von Original und Pixel-Art',
    originalBadge: 'Original',
    pixelArtBadge: 'Pixel-Art',
    invalidFileAlert: 'Bitte eine gültige Bilddatei (JPG, PNG oder WebP) wählen.',
    paletteNames: { full: 'Vollfarbe', retro: 'Retro PICO-8', gameboy: 'Game Boy' },
  },
  fr: {
    views: { pixel: 'Pixel art', compare: 'Comparer', original: 'Original' },
    previewModeAria: 'Mode d’aperçu',
    samples: { portrait: 'Portrait', cat: 'Chat', hero: 'Héros' },
    exportOptions: { grid: '1 px/bloc', source: 'Taille source', double: '2×' },
    loadingSample: 'Chargement de l’exemple…',
    loadingSampleEllipsis: 'Chargement de l’image exemple…',
    rendering: 'Conversion…',
    blocksSuffix: ' blocs',
    dropToConvert: 'Déposer ici pour convertir',
    trySample: 'Essayer un exemple',
    orDropFile: 'ou déposer un fichier ici',
    uploadButton: 'Importer une image',
    convertingPrefix: 'Conversion de ',
    convertingSuffix: ' en local sur cet appareil',
    settingsAria: 'Réglages du convertisseur',
    blockSize: 'Taille de pixel',
    blockSizePresetSuffix: ' blocs pixel',
    palette: 'Palette',
    allColors: 'toutes les couleurs',
    colorsSuffix: ' couleurs',
    effects: 'Effets',
    dithering: 'Tramage (Dithering)',
    ditheringDesc: 'Floyd-Steinberg. Adoucit les dégradés avec peu de couleurs.',
    showGrid: 'Afficher la grille',
    showGridDesc: 'Aperçu uniquement. Pratique pour perles Hama/Perler et point de croix.',
    exportSize: 'Échelle PNG',
    downloadPng: 'Télécharger PNG',
    preparing: 'Préparation du PNG…',
    openPng: 'PNG prêt · Ouvrir pour enregistrer',
    failedPng: 'Échec de l’export PNG. Veuillez réessayer.',
    paletteSectionTitle: 'Votre image dans chaque palette',
    paletteSectionDesc: 'Aperçus en direct. Cliquez sur une palette pour l’appliquer.',
    compareSliderAria: 'Glisser pour comparer l’original et le pixel art',
    originalBadge: 'Original',
    pixelArtBadge: 'Pixel art',
    invalidFileAlert: 'Choisissez un fichier image valide (JPG, PNG ou WebP).',
    paletteNames: { full: 'Couleur complète', retro: 'Rétro PICO-8', gameboy: 'Game Boy' },
  },
};

type Sample = { id: 'portrait' | 'cat' | 'hero'; label: string; sources: string[]; thumb: string };

const SAMPLES: Sample[] = [
  {
    id: 'portrait',
    label: 'Portrait',
    sources: ['/hero-portrait-v2-960.avif', '/hero-portrait-v2.jpg'],
    thumb: '/hero-portrait-v2-640.avif',
  },
  {
    id: 'cat',
    label: 'Cat',
    sources: ['/hero-cat.webp', '/hero-cat.jpg'],
    thumb: '/hero-cat.webp',
  },
  {
    id: 'hero',
    label: 'Game hero',
    sources: ['/hero-character.webp', '/hero-character.jpg'],
    thumb: '/hero-character.webp',
  },
];

type Source = {
  canvas: HTMLCanvasElement;
  id: string;
  kind: 'sample' | 'upload';
  label: string;
};

type GridResult = { canvas: HTMLCanvasElement; source: Source; pixelSize: number; paletteId: string; dither: boolean };

type PngExport = {
  grid: HTMLCanvasElement;
  size: ExportSize;
  status: 'pending' | 'error' | 'ready';
  url?: string;
};

type PixelStudioProps = {
  defaultPixelSize?: number;
  defaultPaletteId?: string;
  locale?: Locale;
};

function toSourceCanvas(image: HTMLImageElement) {
  const nw = image.naturalWidth;
  const nh = image.naturalHeight;
  if (!nw || !nh) return null;
  const scale = Math.min(1, MAX_DIM / Math.max(nw, nh));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(nw * scale));
  canvas.height = Math.max(1, Math.round(nh * scale));
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function swatchColors(palette: Palette) {
  if (palette.colors.length === 0) return RAINBOW;
  const colors =
    palette.colors.length > 8
      ? palette.colors.filter((_, index) => index % 2 === 0)
      : palette.colors;
  return colors.map((c) => `rgb(${c.r}, ${c.g}, ${c.b})`);
}

function paletteCount(palette: Palette, copy: PixelStudioCopy) {
  return palette.colors.length === 0
    ? copy.allColors
    : `${palette.colors.length}${copy.colorsSuffix}`;
}

function exportScale(size: ExportSize, pixelSize: number, cols: number, rows: number) {
  const wanted = size === 'grid' ? 1 : size === 'source' ? pixelSize : pixelSize * 2;
  const cap = Math.max(1, Math.floor(MAX_EXPORT_DIM / Math.max(cols, rows, 1)));
  return Math.max(1, Math.min(wanted, cap));
}

function drawGridLines(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cols: number,
  rows: number,
  dpr: number,
) {
  const cellW = width / cols;
  const cellH = height / rows;
  if (cellW < 6 * dpr) return; // 太密就不画,画了只是一片灰
  ctx.save();
  ctx.strokeStyle = 'rgba(23, 23, 26, 0.28)';
  ctx.lineWidth = Math.max(1, Math.round(dpr));
  ctx.beginPath();
  for (let i = 1; i < cols; i += 1) {
    const x = Math.round(i * cellW) + 0.5;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let j = 1; j < rows; j += 1) {
    const y = Math.round(j * cellH) + 0.5;
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawCompareHandle(ctx: CanvasRenderingContext2D, x: number, height: number, dpr: number) {
  const y = height / 2;
  const r = 16 * dpr;
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - dpr, 0, 2 * dpr, height);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 8 * dpr;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#17171a';
  ctx.beginPath();
  ctx.moveTo(x - 9 * dpr, y);
  ctx.lineTo(x - 3 * dpr, y - 5 * dpr);
  ctx.lineTo(x - 3 * dpr, y + 5 * dpr);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 9 * dpr, y);
  ctx.lineTo(x + 3 * dpr, y - 5 * dpr);
  ctx.lineTo(x + 3 * dpr, y + 5 * dpr);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  stretch = false,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  stretch?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`gap-0.5 rounded-[10px] bg-st-sunken p-[3px] ${stretch ? 'grid grid-cols-3' : 'flex flex-wrap'}`}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-9 rounded-lg px-2 text-sm font-medium sm:px-3 transition-colors ${
              active
                ? 'bg-st-surface text-st-ink shadow-[0_1px_2px_rgba(23,23,26,0.14)] dark:bg-[#3a3a40]'
                : 'text-st-ink-2 hover:text-st-ink'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  title,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-11 w-full items-center gap-3 rounded-lg py-1 text-left text-st-ink"
    >
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-[13px] leading-snug text-st-ink-3">{description}</span>
      </span>
      <span
        aria-hidden="true"
        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-st-accent' : 'bg-st-track'
        }`}
      >
        <span
          className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-[left] ${
            checked ? 'left-[19px]' : 'left-[3px]'
          }`}
        />
      </span>
    </button>
  );
}

export function PixelStudio({
  defaultPixelSize = 12,
  defaultPaletteId = 'full',
  locale = 'en',
}: PixelStudioProps) {
  const copy = PIXEL_STUDIO_COPY[locale] ?? PIXEL_STUDIO_COPY.en;
  const [source, setSource] = useState<Source | null>(null);
  const [grid, setGrid] = useState<GridResult | null>(null);
  const [pixelSize, setPixelSize] = useState(defaultPixelSize);
  const [paletteId, setPaletteId] = useState(() => getPalette(defaultPaletteId).id);
  const [dither, setDither] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [view, setView] = useState<View>('compare');
  const [split, setSplit] = useState(50);
  const [exportSize, setExportSize] = useState<ExportSize>('source');
  const [isRendering, setIsRendering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState({ width: 0, height: 0 });

  const wellRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadTokenRef = useRef(0);
  const loadingSource = useRef(false);
  const initialized = useRef(false);
  const renderTokenRef = useRef(0);
  const trackedGridRef = useRef('');
  const paletteCanvasRefs = useRef(new Map<string, HTMLCanvasElement>());

  const currentGrid = grid && source && grid.source === source ? grid.canvas : null;
  const exportReady = grid && grid.source === source && grid.pixelSize === pixelSize &&
    grid.paletteId === paletteId && grid.dither === dither && !isRendering;
  const cols = currentGrid?.width ?? 0;
  const rows = currentGrid?.height ?? 0;

  const loadSample = useCallback((sample: Sample) => {
    const token = ++loadTokenRef.current;
    loadingSource.current = true;
    const tryLoad = (index: number) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        if (token !== loadTokenRef.current) return;
        loadingSource.current = false;
        const canvas = toSourceCanvas(image);
        if (!canvas) return;
        setSource({ canvas, id: `sample:${sample.id}`, kind: 'sample', label: sample.label });
        setError(null);
      };
      image.onerror = () => {
        if (token !== loadTokenRef.current) return;
        if (index + 1 < sample.sources.length) {
          tryLoad(index + 1);
        } else {
          loadingSource.current = false;
          setError('The sample could not be loaded. Upload your own image instead.');
        }
      };
      image.src = sample.sources[index];
    };
    tryLoad(0);
  }, []);

  const loadFile = useCallback(
    (file: File, inputMethod: 'file_or_drop' | 'chrome_extension' = 'file_or_drop') => {
      if (!file.type.startsWith('image/')) {
        setError(copy.invalidFileAlert);
        return;
      }
      setError(null);
      trackEvent(PIXVAEL_EVENTS.uploadStarted, {
        product_mode: 'pixel',
        file_type: file.type.slice('image/'.length) || 'unknown',
        file_size_kb: Math.max(1, Math.round(file.size / 1024)),
        input_method: inputMethod,
      });
    const token = ++loadTokenRef.current;
    loadingSource.current = true;
    const url = URL.createObjectURL(file);
    const sourceId = `${file.name}:${file.size}:${file.lastModified}`;
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      if (token !== loadTokenRef.current) return;
      loadingSource.current = false;
      try {
        // 同一标签页里打开 Minecraft 工具时带上这张图;存不下也不影响转换
        rememberImageForMinecraftMode(image, sourceId);
      } catch {
        /* sessionStorage 不可用 */
      }
      const canvas = toSourceCanvas(image);
      if (!canvas) {
        setError('Could not read that image.');
        return;
      }
      setSource({ canvas, id: sourceId, kind: 'upload', label: file.name });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      if (token !== loadTokenRef.current) return;
      loadingSource.current = false;
      setError('Could not load that image. It may be corrupted or too large.');
    };
    image.src = url;
  }, [copy.invalidFileAlert]);

  // Chrome 插件导入:插件抓取右键图片后向页面 postMessage,这里转成 File 复用 loadFile。
  // 契约(与 extension/background.js 对应):插件轮询 documentElement 上的
  // data-pixvael-import-ready 标记,就绪后发 { source: 'pixvael-extension', dataUrl }。
  useEffect(() => {
    const importFromExtension = (event: MessageEvent) => {
      const data = event.data as { source?: unknown; dataUrl?: unknown } | null;
      if (
        !data ||
        data.source !== 'pixvael-extension' ||
        typeof data.dataUrl !== 'string' ||
        !data.dataUrl.startsWith('data:image/')
      ) {
        return;
      }
      const dataUrl = data.dataUrl;
      void (async () => {
        try {
          const blob = await (await fetch(dataUrl)).blob();
          const type = blob.type || 'image/png';
          const name = `chrome-extension-import.${type.split('/')[1] ?? 'png'}`;
          loadFile(new File([blob], name, { type }), 'chrome_extension');
        } catch {
          setError('The image from the extension could not be loaded.');
        }
      })();
    };
    window.addEventListener('message', importFromExtension);
    document.documentElement.dataset.pixvaelImportReady = 'true';
    return () => {
      window.removeEventListener('message', importFromExtension);
      delete document.documentElement.dataset.pixvaelImportReady;
    };
  }, [loadFile]);

  useEffect(() => registerStudio(() => {
    if (!source || loadingSource.current) return null;
    const png = source.kind === 'upload' ? source.canvas.toDataURL('image/png') : undefined;
    if (png !== undefined && !png.startsWith('data:image/png;base64,')) return null;
    return {
      source: { id: source.id, label: source.label, png },
      pixelSize, paletteId, dither, showGrid, view, split, exportSize,
    };
  }), [source, pixelSize, paletteId, dither, showGrid, view, split, exportSize]);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const saved = takeStudioTransfer();
    if (!saved) {
      loadSample(SAMPLES[0]);
      return;
    }
    // Restore once after hydration. Do not repeat upload analytics or alter the Minecraft cache.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is available only in the browser
    setPixelSize(saved.pixelSize);
    setPaletteId(saved.paletteId);
    setDither(saved.dither);
    setShowGrid(saved.showGrid);
    setView(saved.view);
    setSplit(saved.split);
    setExportSize(saved.exportSize);
    const { id, label, png } = saved.source;
    if (!png) {
      loadSample(SAMPLES.find((sample) => id === `sample:${sample.id}`) ?? SAMPLES[0]);
      return;
    }
    const token = ++loadTokenRef.current;
    loadingSource.current = true;
    const image = new Image();
    image.onload = () => {
      if (token !== loadTokenRef.current) return;
      loadingSource.current = false;
      const canvas = toSourceCanvas(image);
      if (!canvas) return setError(copy.invalidFileAlert);
      trackedGridRef.current = id;
      setSource({ canvas, id, kind: 'upload', label });
    };
    image.onerror = () => {
      if (token !== loadTokenRef.current) return;
      loadingSource.current = false;
      setError(copy.invalidFileAlert);
    };
    image.src = png;
  }, [loadSample, copy.invalidFileAlert]);

  // 预览区尺寸
  useEffect(() => {
    const well = wellRef.current;
    if (!well || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      setStage({ width: well.clientWidth, height: well.clientHeight });
    });
    observer.observe(well);
    return () => observer.disconnect();
  }, []);

  // 像素化:后台 worker,参数变化 60ms 后重算,过期结果丢弃
  useEffect(() => {
    if (!source) return;
    const token = ++renderTokenRef.current;
    let worker: Worker | null = null;

    const accept = (result: ImageData) => {
      if (token !== renderTokenRef.current) return;
      const canvas = document.createElement('canvas');
      canvas.width = result.width;
      canvas.height = result.height;
      canvas.getContext('2d')?.putImageData(result, 0, 0);
      setGrid({ canvas, source, pixelSize, paletteId, dither });
      setIsRendering(false);
      if (source.kind === 'upload' && trackedGridRef.current !== source.id) {
        trackedGridRef.current = source.id;
        trackEvent(PIXVAEL_EVENTS.gridReady, {
          product_mode: 'pixel',
          source_width: source.canvas.width,
          source_height: source.canvas.height,
          grid_columns: result.width,
          grid_rows: result.height,
        });
      }
    };

    const timer = window.setTimeout(() => {
      const ctx = source.canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      const data = ctx.getImageData(0, 0, source.canvas.width, source.canvas.height);
      setIsRendering(true);
      try {
        worker = new Worker(new URL('../../workers/pixelize.worker.ts', import.meta.url), {
          type: 'module',
          name: 'pixvael-pixelizer',
        });
      } catch {
        // 不支持模块 worker 的浏览器:在主线程算
        accept(pixelize(data, { pixelSize, palette: getPalette(paletteId), dither }));
        return;
      }
      worker.onmessage = (event: MessageEvent<PixelizeWorkerResponse>) => {
        worker?.terminate();
        worker = null;
        accept(event.data.result);
      };
      worker.onerror = () => {
        worker?.terminate();
        worker = null;
        if (token !== renderTokenRef.current) return;
        setError('Could not render the image in the background worker.');
        setIsRendering(false);
      };
      const request: PixelizeWorkerRequest = {
        source: data,
        pixelSize,
        paletteId,
        dither,
        includeMinecraftMaterials: false,
      };
      worker.postMessage(request, [data.data.buffer]);
    }, 60);

    return () => {
      window.clearTimeout(timer);
      worker?.terminate();
    };
  }, [source, pixelSize, paletteId, dither]);

  // 画预览:像素画 / 对比 / 原图
  useEffect(() => {
    const canvas = previewRef.current;
    if (!canvas || !source || stage.width === 0) return;
    const pad = stage.width < 640 ? 12 : 24;
    const maxW = Math.max(120, stage.width - pad * 2);
    const maxH = Math.max(120, stage.height - pad * 2);
    const aspect = source.canvas.width / source.canvas.height;
    let w = maxW;
    let h = w / aspect;
    if (h > maxH) {
      h = maxH;
      w = h * aspect;
    }
    w = Math.floor(w);
    h = Math.floor(h);
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // 新图还在算的时候先显示原图,不显示上一张图的结果
    if (view === 'original' || !currentGrid) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(source.canvas, 0, 0, W, H);
      return;
    }

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(currentGrid, 0, 0, W, H);
    if (showGrid) drawGridLines(ctx, W, H, currentGrid.width, currentGrid.height, dpr);

    if (view === 'compare') {
      const x = Math.round((W * split) / 100);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, x, H);
      ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(source.canvas, 0, 0, W, H);
      ctx.restore();
      drawCompareHandle(ctx, x, H, dpr);
    }
  }, [source, currentGrid, stage, view, split, showGrid]);

  // 每种调色板的小预览(主线程,缩到最多 160 列;换调色板本身不触发重算)
  useEffect(() => {
    if (!source || cols === 0 || rows === 0) return;
    const timer = window.setTimeout(() => {
      const previewCols = Math.min(cols, PREVIEW_MAX_COLUMNS);
      const previewRows = Math.max(1, Math.round((rows * previewCols) / cols));
      const small = document.createElement('canvas');
      small.width = previewCols;
      small.height = previewRows;
      const smallCtx = small.getContext('2d', { willReadFrequently: true });
      if (!smallCtx) return;
      smallCtx.imageSmoothingEnabled = true;
      smallCtx.imageSmoothingQuality = 'high';
      smallCtx.drawImage(source.canvas, 0, 0, previewCols, previewRows);
      const base = smallCtx.getImageData(0, 0, previewCols, previewRows);
      for (const palette of PALETTES) {
        const target = paletteCanvasRefs.current.get(palette.id);
        if (!target) continue;
        const copy = new ImageData(new Uint8ClampedArray(base.data), previewCols, previewRows);
        const result = pixelize(copy, { pixelSize: 1, palette, dither });
        target.width = result.width;
        target.height = result.height;
        target.getContext('2d')?.putImageData(result, 0, 0);
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [source, cols, rows, dither]);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer.files[0];
      if (file) loadFile(file);
    },
    [loadFile],
  );

  const [png, setPng] = useState<PngExport | null>(null);
  // Discard the result permanently when its settings change, even if the user switches back.
  if (png && (!exportReady || png.grid !== currentGrid || png.size !== exportSize)) {
    setPng(null);
  }
  const exportToken = useRef(0);
  const pngUrl = png?.url;
  useEffect(() => () => {
    exportToken.current++;
    if (pngUrl) URL.revokeObjectURL(pngUrl);
  }, [currentGrid, exportSize, exportReady, pngUrl]);

  async function downloadPng() {
    if (!currentGrid || !source || !exportReady || png?.status === 'pending') return;
    const request = { grid: currentGrid, size: exportSize };
    const token = ++exportToken.current;
    let url = pngUrl;
    try {
      if (!url) {
        setPng({ ...request, status: 'pending' });
        const out = document.createElement('canvas');
        out.width = cols * scale;
        out.height = rows * scale;
        const ctx = out.getContext('2d');
        if (!ctx) throw new Error('PNG canvas context unavailable');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(currentGrid, 0, 0, out.width, out.height);
        const blob = await encodePng(out);
        if (token !== exportToken.current) return;
        url = URL.createObjectURL(blob);
      }
      setPng({ ...request, status: 'ready', url });
      triggerDownload(url, 'pixvael-pixel-art.png');
    } catch (error) {
      if (token !== exportToken.current) return;
      console.error('PNG export failed', error);
      setPng({ ...request, status: 'error', url });
      return;
    }
    trackEvent(PIXVAEL_EVENTS.imageDownloaded, {
      product_mode: 'pixel',
      export_type: 'png',
      export_size: exportSize,
      pixel_size: pixelSize,
      palette: paletteId,
      grid_columns: cols,
      grid_rows: rows,
      source_kind: source.kind,
    });
  }

  const scale = exportScale(exportSize, pixelSize, cols, rows);
  const statusText = !source
    ? copy.loadingSample
    : isRendering || !currentGrid
      ? copy.rendering
      : `${cols} × ${rows}`;
  const showBlocksSuffix = Boolean(source && currentGrid && !isRendering);
  const activePalette = getPalette(paletteId);
  const activePaletteName = copy.paletteNames[activePalette.id] ?? activePalette.name;
  const viewOptions: { value: View; label: string }[] = [
    { value: 'pixel', label: copy.views.pixel },
    { value: 'compare', label: copy.views.compare },
    { value: 'original', label: copy.views.original },
  ];
  const exportOptions: { value: ExportSize; label: string }[] = [
    { value: 'grid', label: copy.exportOptions.grid },
    { value: 'source', label: copy.exportOptions.source },
    { value: 'double', label: copy.exportOptions.double },
  ];

  return (
    <div id="tool" className="scroll-mt-4">
      <div className="overflow-clip rounded-2xl border border-st-line bg-st-surface shadow-[0_1px_2px_rgba(23,23,26,0.04),0_10px_30px_rgba(23,23,26,0.06)]">
        <div className="flex flex-col lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col border-st-line lg:border-r">
            <div className="flex w-full items-center justify-center gap-3 border-b border-st-line p-3">
              <span className="order-last hidden text-[13px] text-st-ink-3 sm:inline">
                {copy.orDropFile}
              </span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[10px] bg-st-invert px-4 text-sm font-semibold text-st-on-invert transition-opacity hover:opacity-90 sm:flex-none"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 16V4" />
                  <path d="M7 9l5-5 5 5" />
                  <path d="M4 20h16" />
                </svg>
                {copy.uploadButton}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-st-line px-3 py-2.5 sm:px-4">
              <Segmented label={copy.previewModeAria} options={viewOptions} value={view} onChange={setView} />
              <p className="ml-auto font-mono text-[13px] text-st-ink-3" aria-live="polite">
                {statusText}
                {showBlocksSuffix && <span className="hidden sm:inline">{copy.blocksSuffix}</span>}
              </p>
            </div>

            <div
              ref={wellRef}
              className="st-well relative flex h-[280px] items-center justify-center sm:h-[440px] lg:h-auto lg:min-h-[540px] lg:flex-1"
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
                setIsDragging(false);
              }}
              onDrop={handleDrop}
            >
              <div
                className={`st-compare-wrap relative leading-[0] shadow-[0_1px_2px_rgba(23,23,26,0.08),0_14px_36px_rgba(23,23,26,0.16)] ${
                  source ? '' : 'invisible'
                }`}
              >
                <canvas
                  ref={previewRef}
                  role="img"
                  aria-label={
                    source
                      ? `${view === 'original' ? 'Original' : 'Pixel art'} preview of ${source.label}`
                      : 'Pixel art preview'
                  }
                  className="block"
                  style={{ imageRendering: 'pixelated' }}
                />
                {view === 'compare' && source && (
                  <>
                    <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-[rgba(23,23,26,0.72)] px-2 py-1.5 text-xs font-semibold leading-none text-white">
                      {copy.originalBadge}
                    </span>
                    <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-[rgba(51,70,240,0.92)] px-2 py-1.5 text-xs font-semibold leading-none text-white">
                      {copy.pixelArtBadge}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={split}
                      onChange={(event) => setSplit(Number(event.target.value))}
                      aria-label={copy.compareSliderAria}
                      className="st-compare absolute inset-0 m-0 h-full w-full"
                    />
                  </>
                )}
              </div>

              {!source && !error && (
                <p className="absolute text-sm text-st-ink-3">{copy.loadingSampleEllipsis}</p>
              )}

              {isDragging && (
                <div className="pointer-events-none absolute inset-3 flex items-center justify-center rounded-xl border-2 border-dashed border-st-accent bg-st-surface/85 text-base font-semibold text-st-ink">
                  {copy.dropToConvert}
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="absolute inset-x-4 bottom-4 mx-auto max-w-md rounded-lg bg-st-invert px-4 py-2.5 text-center text-sm leading-snug text-st-on-invert"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 border-t border-st-line px-3 py-3 sm:px-4">
              <span className="text-[13px] font-medium text-st-ink-3">{copy.trySample}</span>
              <div className="flex flex-wrap gap-2">
                {SAMPLES.map((sample) => {
                  const active = source?.id === `sample:${sample.id}`;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => loadSample(sample)}
                      className={`flex min-h-11 items-center gap-2 rounded-[10px] border-[1.5px] bg-st-surface py-1 pl-1 pr-3 text-sm text-st-ink transition-colors ${
                        active ? 'border-st-accent' : 'border-st-line hover:border-st-line-strong'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- 小缩略图,不需要 next/image 的包装 */}
                      <img
                        src={sample.thumb}
                        alt=""
                        width={52}
                        height={34}
                        loading="lazy"
                        decoding="async"
                        className="h-[34px] w-[52px] rounded-md object-cover"
                      />
                      {copy.samples[sample.id]}
                    </button>
                  );
                })}
              </div>
              {source?.kind === 'upload' && (
                <p className="w-full truncate text-[13px] text-st-ink-3">
                  {copy.convertingPrefix}
                  <span className="text-st-ink">{source.label}</span>
                  {copy.convertingSuffix}
                </p>
              )}
            </div>
          </div>

          <aside
            aria-label={copy.settingsAria}
            className="contents lg:flex lg:w-[340px] lg:shrink-0 lg:flex-col"
          >
            <div className="flex flex-col gap-7 border-t border-st-line p-4 sm:p-5 lg:border-t-0">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="st-block-size" className="text-sm font-semibold">
                    {copy.blockSize}
                  </label>
                  <span className="font-mono text-[13px] text-st-accent-text">{pixelSize} px</span>
                </div>
                <input
                  id="st-block-size"
                  type="range"
                  min={2}
                  max={32}
                  step={1}
                  value={pixelSize}
                  onChange={(event) => setPixelSize(Number(event.target.value))}
                  className="st-range h-6 w-full"
                />
                <div className="grid grid-cols-6 gap-1.5">
                  {BLOCK_PRESETS.map((size) => {
                    const active = pixelSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${size}${copy.blockSizePresetSuffix}`}
                        onClick={() => setPixelSize(size)}
                        className={`min-h-10 rounded-lg border font-mono text-[13px] transition-colors ${
                          active
                            ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                            : 'border-st-line text-st-ink hover:border-st-line-strong'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <fieldset className="flex flex-col gap-2.5">
                <legend className="mb-2.5 flex w-full items-baseline justify-between text-sm font-semibold">
                  {copy.palette}
                </legend>
                {PALETTES.map((palette) => {
                  const active = palette.id === paletteId;
                  const displayName = copy.paletteNames[palette.id] ?? palette.name;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPaletteId(palette.id)}
                      className={`flex min-h-11 items-center gap-3 rounded-[10px] border-[1.5px] p-2 text-left transition-colors ${
                        active
                          ? 'border-st-accent bg-st-accent-tint/60'
                          : 'border-st-line hover:border-st-line-strong'
                      }`}
                    >
                      <span className="flex h-5 w-24 shrink-0 overflow-hidden rounded" aria-hidden="true">
                        {swatchColors(palette).map((color, index) => (
                          <span key={`${color}-${index}`} className="flex-1" style={{ background: color }} />
                        ))}
                      </span>
                      <span className="flex-1 text-sm font-semibold text-st-ink">{displayName}</span>
                      <span className="font-mono text-xs text-st-ink-3">{paletteCount(palette, copy)}</span>
                    </button>
                  );
                })}
              </fieldset>

              <div className="flex flex-col gap-1">
                <span className="mb-1 text-sm font-semibold">{copy.effects}</span>
                <Toggle
                  checked={dither}
                  onChange={setDither}
                  title={copy.dithering}
                  description={copy.ditheringDesc}
                />
                <Toggle
                  checked={showGrid}
                  onChange={setShowGrid}
                  title={copy.showGrid}
                  description={copy.showGridDesc}
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold">{copy.exportSize}</span>
                <Segmented
                  label={copy.exportSize}
                  options={exportOptions}
                  value={exportSize}
                  onChange={setExportSize}
                  stretch
                />
              </div>
            </div>
            <div className="sticky bottom-0 z-10 mt-auto flex shrink-0 flex-col gap-2 border-t border-st-line bg-st-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:p-5">
              <div className="st-px-wrap">
                <button
                  type="button"
                  onClick={downloadPng}
                  disabled={!exportReady || png?.status === 'pending'}
                  className="st-px flex h-[52px] w-full items-center justify-center gap-2.5 bg-st-accent text-base font-semibold text-white transition-colors hover:bg-st-accent-hover disabled:cursor-wait disabled:opacity-60"
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v12" />
                    <path d="M7 11l5 5 5-5" />
                    <path d="M4 20h16" />
                  </svg>
                  {png?.status === 'pending' ? copy.preparing : copy.downloadPng}
                </button>
              </div>
              {png?.status === 'error' && <p role="alert" className="text-center text-sm">{copy.failedPng}</p>}
              {pngUrl && (
                <a href={pngUrl} target="_blank" rel="noopener noreferrer" className="text-center text-sm text-st-accent-text underline">
                  {copy.openPng}
                </a>
              )}
              <p role="status" className="text-center font-mono text-xs text-st-ink-3">
                {cols > 0 ? `${cols * scale} × ${rows * scale} px PNG · ${activePaletteName}` : 'PNG'}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <input
        ref={fileInputRef}
        id="pixvael-image-input"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) loadFile(file);
        }}
      />

      <section aria-labelledby="palette-previews-title" className="mt-16">
        <h2 id="palette-previews-title" className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-st-ink">
          {copy.paletteSectionTitle}
        </h2>
        <p className="mt-2 max-w-[64ch] text-base leading-relaxed text-st-ink-2">
          {copy.paletteSectionDesc}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {PALETTES.map((palette) => {
            const active = palette.id === paletteId;
            const displayName = copy.paletteNames[palette.id] ?? palette.name;
            return (
              <button
                key={palette.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setPaletteId(palette.id);
                  document.getElementById('tool')?.scrollIntoView({ block: 'start' });
                }}
                className={`flex flex-col overflow-hidden rounded-xl border-[1.5px] bg-st-surface text-left transition-colors ${
                  active ? 'border-st-accent' : 'border-st-line hover:border-st-line-strong'
                }`}
              >
                <span className="st-well flex h-40 items-center justify-center p-3">
                  <canvas
                    ref={(element) => {
                      if (element) paletteCanvasRefs.current.set(palette.id, element);
                      else paletteCanvasRefs.current.delete(palette.id);
                    }}
                    aria-hidden="true"
                    className="block h-full w-full object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </span>
                <span className="flex items-baseline justify-between gap-3 px-3 py-2.5">
                  <span className="text-sm font-semibold text-st-ink">{displayName}</span>
                  <span className="font-mono text-xs text-st-ink-3">{paletteCount(palette, copy)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
