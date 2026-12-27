'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { downloadCanvasPng } from '@/lib/exporters';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { renderGridToCanvas } from '@/lib/pixel-editor';
import {
  PIXEL_TEMPLATES,
  TEMPLATE_CATEGORIES,
  decodeTemplateToGrid,
  getTemplateStats,
  type PixelTemplateDef,
  type TemplateCategoryFilter,
  type TemplateDifficulty,
} from '@/lib/templates';

type GalleryMode = 'pixel' | 'perler';

type GalleryCopy = {
  categories: Record<TemplateCategoryFilter, string>;
  difficulty: Record<TemplateDifficulty, string>;
  filterAria: string;
  showingCount: (n: number) => string;
  editInEditor: string;
  openPerlerChart: string;
  openInPerlerMaker: string;
  editPixels: string;
  downloadPng: string;
  pixelsUnit: string;
  beadsUnit: string;
  colorsUnit: string;
  boardFitLabel: string;
};

const GALLERY_COPY: Record<Locale, GalleryCopy> = {
  en: {
    categories: {
      all: 'All (18)',
      cute: 'Cute & Animals',
      gaming: 'Gaming & RPG',
      food: 'Food & Icons',
      seasonal: 'Holiday & Seasonal',
    },
    difficulty: { easy: 'Easy', medium: 'Medium' },
    filterAria: 'Filter templates by category',
    showingCount: (n) => `${n} free editable templates`,
    editInEditor: 'Edit in Pixel Editor',
    openPerlerChart: 'Perler Chart',
    openInPerlerMaker: 'Open in Perler Maker',
    editPixels: 'Edit Pixels',
    downloadPng: 'PNG',
    pixelsUnit: 'px',
    beadsUnit: 'beads',
    colorsUnit: 'colors',
    boardFitLabel: 'Fits 1×1 (29×29) board',
  },
  ja: {
    categories: {
      all: 'すべて (18)',
      cute: '動物・かわいい',
      gaming: 'ゲーム・RPG',
      food: '食べ物・アイコン',
      seasonal: '季節・イベント',
    },
    difficulty: { easy: 'かんたん', medium: '標準' },
    filterAria: 'カテゴリーで絞り込む',
    showingCount: (n) => `編集可能な無料図案 ${n} 点`,
    editInEditor: 'エディターで編集',
    openPerlerChart: 'ビーズ図案化',
    openInPerlerMaker: 'ビーズメーカーで開く',
    editPixels: 'ドット修正',
    downloadPng: 'PNG保存',
    pixelsUnit: 'マス',
    beadsUnit: '粒',
    colorsUnit: '色',
    boardFitLabel: '29×29 プレート1枚に対応',
  },
  ko: {
    categories: {
      all: '전체 (18)',
      cute: '동물 · 귀여움',
      gaming: '게임 · RPG',
      food: '음식 · 아이콘',
      seasonal: '시즌 · 홀리데이',
    },
    difficulty: { easy: '쉬움', medium: '보통' },
    filterAria: '카테고리별 도안 필터',
    showingCount: (n) => `무료 편집 도안 ${n}개`,
    editInEditor: '에디터로 편집',
    openPerlerChart: '비즈 도안 열기',
    openInPerlerMaker: '펄러비즈로 열기',
    editPixels: '도트 편집',
    downloadPng: 'PNG 저장',
    pixelsUnit: '칸',
    beadsUnit: '개',
    colorsUnit: '색',
    boardFitLabel: '29×29 판 1장 규격',
  },
  es: {
    categories: {
      all: 'Todos (18)',
      cute: 'Animales y Cute',
      gaming: 'Videojuegos y RPG',
      food: 'Comida e Iconos',
      seasonal: 'Fiestas y Temporada',
    },
    difficulty: { easy: 'Fácil', medium: 'Media' },
    filterAria: 'Filtrar plantillas por categoría',
    showingCount: (n) => `${n} plantillas editables gratis`,
    editInEditor: 'Editar en el Editor',
    openPerlerChart: 'Pasar a Hama',
    openInPerlerMaker: 'Abrir en Hama / Perler',
    editPixels: 'Editar Píxeles',
    downloadPng: 'PNG',
    pixelsUnit: 'px',
    beadsUnit: 'cuentas',
    colorsUnit: 'colores',
    boardFitLabel: 'Cabe en placa 1×1 (29×29)',
  },
  'pt-BR': {
    categories: {
      all: 'Todos (18)',
      cute: 'Animais e Fofos',
      gaming: 'Games e RPG',
      food: 'Comidas e Ícones',
      seasonal: 'Datas e Festas',
    },
    difficulty: { easy: 'Fácil', medium: 'Médio' },
    filterAria: 'Filtrar moldes por categoria',
    showingCount: (n) => `${n} modelos editáveis grátis`,
    editInEditor: 'Editar no Editor',
    openPerlerChart: 'Abrir em Perler',
    openInPerlerMaker: 'Abrir no Gerador Perler',
    editPixels: 'Editar Pixels',
    downloadPng: 'PNG',
    pixelsUnit: 'px',
    beadsUnit: 'miçangas',
    colorsUnit: 'cores',
    boardFitLabel: 'Cabe na placa 1×1 (29×29)',
  },
  de: {
    categories: {
      all: 'Alle (18)',
      cute: 'Tiere & Niedlich',
      gaming: 'Gaming & RPG',
      food: 'Essen & Symbole',
      seasonal: 'Saison & Feste',
    },
    difficulty: { easy: 'Einfach', medium: 'Mittel' },
    filterAria: 'Vorlagen nach Kategorie filtern',
    showingCount: (n) => `${n} kostenlose bearbeitbare Vorlagen`,
    editInEditor: 'Im Editor öffnen',
    openPerlerChart: 'Für Bügelperlen öffnen',
    openInPerlerMaker: 'Im Bügelperlen-Generator öffnen',
    editPixels: 'Pixel bearbeiten',
    downloadPng: 'PNG',
    pixelsUnit: 'px',
    beadsUnit: 'Perlen',
    colorsUnit: 'Farben',
    boardFitLabel: 'Passt auf 1×1-Platte (29×29)',
  },
  fr: {
    categories: {
      all: 'Tous (18)',
      cute: 'Animaux & Mignons',
      gaming: 'Jeux & RPG',
      food: 'Cuisine & Icônes',
      seasonal: 'Saisons & Fêtes',
    },
    difficulty: { easy: 'Facile', medium: 'Moyen' },
    filterAria: 'Filtrer les modèles par catégorie',
    showingCount: (n) => `${n} modèles modifiables gratuits`,
    editInEditor: 'Modifier dans l’éditeur',
    openPerlerChart: 'Ouvrir en Perler',
    openInPerlerMaker: 'Ouvrir dans le Générateur Perler',
    editPixels: 'Modifier les pixels',
    downloadPng: 'PNG',
    pixelsUnit: 'px',
    beadsUnit: 'perles',
    colorsUnit: 'couleurs',
    boardFitLabel: 'Tient sur plaque 1×1 (29×29)',
  },
};

function TemplatePreviewSvg({
  template,
  mode,
}: {
  template: PixelTemplateDef;
  mode: GalleryMode;
}) {
  const height = template.rows.length;
  const width = template.rows[0]?.length ?? 16;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-36 w-36 rounded-xl border border-st-line bg-white p-2 shadow-xs"
      shapeRendering={mode === 'pixel' ? 'crispEdges' : 'geometricPrecision'}
      role="img"
      aria-label={template.copy.en.title}
    >
      {template.rows.map((row, y) =>
        Array.from(row).map((ch, x) => {
          const hex = ch !== '.' ? template.legend[ch] : undefined;
          if (!hex) {
            return mode === 'perler' ? (
              <circle
                key={`${x}-${y}`}
                cx={x + 0.5}
                cy={y + 0.5}
                r={0.09}
                fill="#e2e2e8"
              />
            ) : null;
          }
          if (mode === 'perler') {
            return (
              <g key={`${x}-${y}`}>
                <circle cx={x + 0.5} cy={y + 0.5} r={0.44} fill={hex} />
                <circle cx={x + 0.5} cy={y + 0.5} r={0.14} fill="#ffffff" />
              </g>
            );
          }
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={hex}
            />
          );
        }),
      )}
    </svg>
  );
}

export function TemplateGallery({
  mode,
  locale = 'en',
}: {
  mode: GalleryMode;
  locale?: Locale;
}) {
  const [category, setCategory] = useState<TemplateCategoryFilter>('all');
  const copy = GALLERY_COPY[locale] ?? GALLERY_COPY.en;

  const visibleTemplates = useMemo(
    () =>
      category === 'all'
        ? PIXEL_TEMPLATES
        : PIXEL_TEMPLATES.filter((t) => t.category === category),
    [category],
  );

  function handleQuickDownload(id: string) {
    const grid = decodeTemplateToGrid(id);
    if (!grid) return;
    const canvas = document.createElement('canvas');
    renderGridToCanvas(grid, canvas, {
      scale: 16,
      background: mode === 'perler' ? 'white' : 'transparent',
      showGrid: mode === 'perler',
    });
    downloadCanvasPng(
      canvas,
      mode === 'perler' ? `pixvael-perler-${id}.png` : `pixvael-${id}-16x16.png`,
    );
  }

  return (
    <section id="tool" className="scroll-mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-st-line bg-st-surface p-3 sm:px-5 sm:py-3.5">
        <div
          role="group"
          aria-label={copy.filterAria}
          className="flex flex-wrap gap-1.5"
        >
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`min-h-9 rounded-lg border px-3 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                    : 'border-st-line bg-st-bg text-st-ink-2 hover:border-st-line-strong hover:text-st-ink'
                }`}
              >
                {copy.categories[cat]}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-st-ink-3">
          {copy.showingCount(visibleTemplates.length)}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTemplates.map((template) => {
          const stats = getTemplateStats(template);
          const localizedCopy = template.copy[locale] ?? template.copy.en;
          const editorHref = `${getLocalizedPath('/pixel-art-editor', locale)}?template=${template.id}#tool`;
          const perlerHref = `${getLocalizedPath('/perler-bead-pattern-maker', locale)}?template=${template.id}#tool`;
          const primaryHref = mode === 'perler' ? perlerHref : editorHref;
          const secondaryHref = mode === 'perler' ? editorHref : perlerHref;
          const primaryLabel =
            mode === 'perler' ? copy.openInPerlerMaker : copy.editInEditor;
          const secondaryLabel =
            mode === 'perler' ? copy.editPixels : copy.openPerlerChart;

          return (
            <article
              key={template.id}
              className="flex flex-col rounded-2xl border border-st-line bg-st-surface p-5 transition-colors hover:border-st-line-strong"
            >
              <div className="st-well flex items-center justify-center rounded-xl border border-st-line/70 py-5">
                <TemplatePreviewSvg template={template} mode={mode} />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-st-ink">
                  {localizedCopy.title}
                </h2>
                <span className="shrink-0 rounded-full border border-st-line bg-st-sunken px-2.5 py-0.5 font-mono text-[11px] font-medium text-st-ink-2">
                  {copy.difficulty[template.difficulty]}
                </span>
              </div>

              <p className="mt-1.5 text-sm leading-relaxed text-st-ink-2">
                {localizedCopy.summary}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-st-ink-3">
                <span>
                  {stats.width}×{stats.height}
                </span>
                <span>
                  {stats.filledPixels}{' '}
                  {mode === 'perler' ? copy.beadsUnit : copy.pixelsUnit}
                </span>
                <span>
                  {stats.colorCount} {copy.colorsUnit}
                </span>
                {mode === 'perler' && (
                  <span className="text-st-accent-text">
                    {copy.boardFitLabel}
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center gap-1">
                {stats.colors.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-5 rounded-xs border border-black/15"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-st-line pt-3.5">
                <Link
                  href={primaryHref}
                  className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl bg-st-accent px-3 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-st-accent-hover"
                >
                  {primaryLabel}
                </Link>
                <Link
                  href={secondaryHref}
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-st-line bg-st-bg px-3 py-2 text-xs font-medium text-st-ink transition-colors hover:border-st-accent"
                >
                  {secondaryLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => handleQuickDownload(template.id)}
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-st-line bg-st-bg px-2.5 py-2 font-mono text-xs font-semibold text-st-ink-2 transition-colors hover:border-st-ink hover:text-st-ink"
                  title={`${copy.downloadPng} (${template.id})`}
                >
                  {copy.downloadPng}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
