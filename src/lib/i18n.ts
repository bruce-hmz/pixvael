import type { Metadata } from 'next';

export const SITE_URL = 'https://pixvael.com';

export const LOCALES = ['en', 'ja', 'ko', 'es', 'pt-BR', 'de', 'fr'] as const;
export const NON_DEFAULT_LOCALES = ['ja', 'ko', 'es', 'pt-BR', 'de', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const LOCALE_INFO: Record<
  Locale,
  { short: string; native: string; ogLocale: string }
> = {
  en: { short: 'EN', native: 'English', ogLocale: 'en_US' },
  ja: { short: 'JA', native: '日本語', ogLocale: 'ja_JP' },
  ko: { short: 'KO', native: '한국어', ogLocale: 'ko_KR' },
  es: { short: 'ES', native: 'Español', ogLocale: 'es_ES' },
  'pt-BR': { short: 'PT', native: 'Português (BR)', ogLocale: 'pt_BR' },
  de: { short: 'DE', native: 'Deutsch', ogLocale: 'de_DE' },
  fr: { short: 'FR', native: 'Français', ogLocale: 'fr_FR' },
};

export const LOCALIZED_ROUTES = [
  '',
  '/pixel-art-editor',
  '/pixel-art-templates',
  '/pixel-art-converter',
  '/minecraft-pixel-art-generator',
  '/minecraft-circle-generator',
  '/minecraft-banner-letters',
  '/perler-bead-pattern-maker',
  '/perler-bead-patterns',
  '/bead-loom-pattern-maker',
  '/pony-bead-pattern-generator',
  '/diamond-painting-pattern-maker',
  '/knitting-graph-paper',
  '/c2c-crochet-pattern-maker',
  '/mosaic-crochet-pattern-maker',
  '/kandi-pattern-maker',
  '/filet-crochet-pattern-maker',
  '/cross-stitch-font-generator',
  '/spreadsheet-pixel-art',
] as const;

export type LocalizedRoute = (typeof LOCALIZED_ROUTES)[number];

const NON_DEFAULT_LOCALE_SET = new Set<string>(NON_DEFAULT_LOCALES);
const LOCALIZED_ROUTE_SET = new Set<string>(LOCALIZED_ROUTES);

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return NON_DEFAULT_LOCALE_SET.has(value);
}

export function isLocalizedRoute(route: string): route is LocalizedRoute {
  const normalized = route === '/' ? '' : route.replace(/\/+$/, '');
  return LOCALIZED_ROUTE_SET.has(normalized);
}

export function normalizeBaseRoute(route: string): string {
  if (!route || route === '/') return '';
  const trimmed = route.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function getLocalizedPath(route: string, locale: Locale): string {
  const normalized = normalizeBaseRoute(route);
  if (locale === 'en') {
    return normalized || '/';
  }
  return normalized ? `/${locale}${normalized}` : `/${locale}`;
}

export function stripLocaleFromPath(pathname: string | null | undefined): {
  locale: Locale;
  basePath: string;
} {
  if (!pathname) {
    return { locale: 'en', basePath: '/' };
  }
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  for (const loc of NON_DEFAULT_LOCALES) {
    const prefix = `/${loc}`;
    if (normalized === prefix) {
      return { locale: loc, basePath: '/' };
    }
    if (normalized.startsWith(`${prefix}/`)) {
      return { locale: loc, basePath: normalized.slice(prefix.length) || '/' };
    }
  }
  return { locale: 'en', basePath: normalized || '/' };
}

export function buildHreflangAlternates(
  route: LocalizedRoute,
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const loc of LOCALES) {
    const path = getLocalizedPath(route, loc);
    map[loc] = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  }
  map['x-default'] = map.en;
  return map;
}

export function buildLocalizedMetadata(options: {
  route: LocalizedRoute;
  locale: Locale;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  ogImage?: string;
  ogWidth?: number;
  ogHeight?: number;
}): Metadata {
  const path = getLocalizedPath(options.route, options.locale);
  const canonical = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const ogImage = options.ogImage ?? '/hero-portrait-v2.jpg';
  const ogWidth = options.ogWidth ?? 1024;
  const ogHeight = options.ogHeight ?? 559;

  return {
    title: options.absoluteTitle ? { absolute: options.title } : options.title,
    description: options.description,
    alternates: {
      canonical,
      languages: buildHreflangAlternates(options.route),
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonical,
      siteName: 'Pixvael',
      locale: LOCALE_INFO[options.locale].ogLocale,
      type: 'website',
      images: [{ url: ogImage, width: ogWidth, height: ogHeight }],
    },
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
      images: [ogImage],
    },
  };
}

export type RelatedCardCopy = {
  href: string;
  title: string;
  desc: string;
};

export type ShellCopy = {
  skipToContent: string;
  homeAria: string;
  homeLabel: string;
  runsInBrowser: string;
  languageLabel: string;
  nav: {
    editor: string;
    editorShort: string;
    converter: string;
    converterShort: string;
    perler: string;
    perlerShort: string;
    crochet: string;
    crochetShort: string;
    minecraft: string;
    minecraftShort: string;
    tutorials: string;
  };
  footer: {
    tagline: string;
    groupPixel: string;
    groupMinecraft: string;
    groupCrafts: string;
    groupLanguages: string;
    privacyLabel: string;
    tutorialsLabel: string;
    links: {
      home: string;
      editor: string;
      pixelTemplates: string;
      converter: string;
      spreadsheet: string;
      mcGenerator: string;
      mcCircle: string;
      mcBanners: string;
      perler: string;
      perlerPatterns: string;
      beadLoom: string;
      ponyBead: string;
      kandi: string;
      filetCrochet: string;
      c2cCrochet: string;
      mosaicCrochet: string;
      crossStitchFont: string;
      diamondPainting: string;
      knittingGraphPaper: string;
    };
    bottomLeft: string;
    bottomRight: string;
  };
  sections: {
    quickAnswers: string;
    faqSubtitle: string;
    relatedTitle: string;
    relatedSubtitle: string;
    relatedCards: RelatedCardCopy[];
  };
};

export const SHELL_COPY: Record<Locale, ShellCopy> = {
  en: {
    skipToContent: 'Skip to content',
    homeAria: 'Pixvael home',
    homeLabel: 'Home',
    runsInBrowser: 'Runs in your browser',
    languageLabel: 'Select language',
    nav: {
      editor: 'Pixel Editor',
      editorShort: 'Editor',
      converter: 'Pixel Art Converter',
      converterShort: 'Converter',
      perler: 'Perler Beads',
      perlerShort: 'Perler',
      crochet: 'Crochet',
      crochetShort: 'Crochet',
      minecraft: 'Minecraft Generator',
      minecraftShort: 'Minecraft',
      tutorials: 'Tutorials',
    },
    footer: {
      tagline:
        'Free browser-based image to pixel art converter, pixel art editor, Perler bead pattern maker, and Minecraft block art generator. Your images stay on your device — no signup, no upload, no watermark.',
      groupPixel: 'Pixel Art & Editor',
      groupMinecraft: 'Minecraft Pixel Art',
      groupCrafts: 'Craft Patterns & Guides',
      groupLanguages: 'Languages',
      privacyLabel: 'Privacy Policy',
      tutorialsLabel: 'Minecraft Pixel Art Tutorials',
      links: {
        home: 'Image to Pixel Art',
        editor: 'Pixel Art Editor',
        pixelTemplates: 'Free Pixel Art Templates',
        converter: 'Pixel Art Converter',
        spreadsheet: 'Spreadsheet Pixel Art (.xlsx)',
        mcGenerator: 'Minecraft Pixel Art Generator',
        mcCircle: 'Minecraft Circle Generator',
        mcBanners: 'Minecraft Banner Letters',
        perler: 'Perler Bead Pattern Maker',
        perlerPatterns: 'Free Perler Bead Patterns',
        beadLoom: 'Bead Loom Pattern Maker',
        ponyBead: 'Pony Bead Pattern Generator',
        kandi: 'Kandi Pattern Maker',
        filetCrochet: 'Filet Crochet Pattern Maker',
        c2cCrochet: 'C2C Crochet Pattern Maker',
        mosaicCrochet: 'Mosaic Crochet Pattern Maker',
        crossStitchFont: 'Cross Stitch Font Generator',
        diamondPainting: 'Diamond Painting Pattern Maker',
        knittingGraphPaper: 'Knitting Graph Paper',
      },
      bottomLeft: 'Pixvael · Deterministic Canvas Pixelator (No AI)',
      bottomRight: '100% local processing · Zero uploads',
    },
    sections: {
      quickAnswers: 'Quick answers',
      faqSubtitle:
        'Practical notes about privacy, exporting, and getting cleaner pixel art from real photos.',
      relatedTitle: 'Related pixel art tools',
      relatedSubtitle:
        'Every Pixvael tool runs locally in your browser with zero uploads and watermark-free export.',
      relatedCards: [
        {
          href: '/',
          title: 'Image to Pixel Art Converter',
          desc: 'Main online pixelator & pixel generator with before/after comparison and retro palettes.',
        },
        {
          href: '/pixel-art-editor',
          title: 'Pixel Art Editor & Drawing Canvas',
          desc: 'Draw sprites from scratch with symmetry mode, fill bucket, templates, and crisp PNG export.',
        },
        {
          href: '/pixel-art-templates',
          title: 'Free Editable Pixel Art Templates',
          desc: '18 ready-to-edit 16×16 sprites (animals, RPG, food, seasonal) you can remix or download.',
        },
        {
          href: '/pixel-art-converter',
          title: 'Pixel Art Converter & Pixelator',
          desc: 'Universal format-agnostic pixelator with grid overlay, dithering, and 1px/2× PNG export.',
        },
        {
          href: '/photo-to-pixel-art',
          title: 'Photo to Pixel Art',
          desc: 'Subject-tuned grid recipes for portraits, pets, and scenic camera photos.',
        },
        {
          href: '/picture-to-pixel-art',
          title: 'Picture to Pixel Art',
          desc: 'Convert illustrations, drawings, and screenshots into crisp pixel art.',
        },
        {
          href: '/jpg-to-pixel-art',
          title: 'JPG to Pixel Art',
          desc: 'Clean JPG compression noise with 8-bit palettes and Floyd-Steinberg dithering.',
        },
        {
          href: '/png-to-pixel-art',
          title: 'PNG to Pixel Art',
          desc: 'Preserve alpha transparency for game sprites, icons, logos, and stickers.',
        },
        {
          href: '/webp-to-pixel-art',
          title: 'WebP to Pixel Art',
          desc: 'Convert browser-saved WebP images straight into crisp, compatible PNG pixel art.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'Minecraft Pixel Art Generator',
          desc: 'Map any photo to 52 real Minecraft blocks and export .litematic, .mcstructure, or .schematic.',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'Minecraft Circle Generator',
          desc: 'Pixel circles, ovals, thick rings, domes & 3D spheres with 64-stacks and PNG/CSV.',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'Minecraft Banner Letters',
          desc: 'A–Z and 0–9 survival Loom banner alphabet recipes and /give commands.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'Perler Bead Pattern Maker',
          desc: '29×29 pegboard fuse bead patterns with 32 bead colors, exact counts, and watermark-free export.',
        },
        {
          href: '/perler-bead-patterns',
          title: 'Free Perler Bead Patterns (29×29)',
          desc: '18 easy fuse bead templates sized for 1×1 pegboards with one-click editing and bead tallies.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'Bead Loom Pattern Maker (Miyuki Delica)',
          desc: 'Design Miyuki Delica 11/0 loom bracelets with DB color codes, word bands, warp math, and row guides.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'Pony Bead Pattern Generator (9×6mm)',
          desc: 'Create 9×6mm pony bead keychains, bracelets & tapestries with BeadTin colors, 500-pc bag counts, and PNG/CSV.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'Diamond Painting Pattern Maker',
          desc: 'Convert photos into 2.5mm square or 2.8mm round DMC drill charts with 200-drill bag counts and PNG/CSV export.',
        },
        {
          href: '/knitting-graph-paper',
          title: 'Knitting Graph Paper Generator',
          desc: 'Printable rectangular graph paper scaled to your exact stitch and row gauge with RS/WS numbering and vector SVG.',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Kandi Pattern Maker',
          desc: 'Peyote & Multi-Stitch 9×6mm pony bead cuff designer with photo converter, wrist sizing, and cord calculator.',
        },
        {
          href: '/crochet-tapestry-pattern-maker',
          title: 'Crochet Tapestry Pattern Maker',
          desc: 'Numbered bottom-up RS/WS crochet charts with automatic yarn reduction and stitch counts.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: 'Filet Crochet Pattern Maker',
          desc: 'Turn names, text, or silhouettes into 3-dc and 4-dc filet mesh charts with foundation chain math and live row tracking.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'C2C Crochet Pattern Maker',
          desc: 'Photo-to-C2C diagonal crochet charts with INC/TURN/DEC written rows, live row tracker, and yarn skein estimates.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'Mosaic Crochet Pattern Maker',
          desc: 'Two-color overlay mosaic crochet X charts with Row 3+ flo dc solver, US/UK written rows, and yarn estimates.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'Cross Stitch Font Generator',
          desc: 'Create custom cross-stitch lettering with serif, cursive script, block, and mini fonts, Aida sizing, and DMC floss counts.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Spreadsheet Pixel Art Maker',
          desc: 'Export real Excel & Google Sheets .xlsx pixel art and classroom Color-by-Number conditional formatting workbooks.',
        },
      ],
    },
  },
  ja: {
    skipToContent: 'メインコンテンツへ移動',
    homeAria: 'Pixvael ホーム',
    homeLabel: 'ホーム',
    runsInBrowser: 'ブラウザ内で完結・画像送信なし',
    languageLabel: '言語を切り替え',
    nav: {
      editor: 'ドット絵メーカー',
      editorShort: 'ドット絵作成',
      converter: 'ドット絵変換',
      converterShort: '変換',
      perler: 'アイロンビーズ',
      perlerShort: 'ビーズ',
      crochet: '方眼編み',
      crochetShort: '編み図',
      minecraft: 'マイクラドット絵',
      minecraftShort: 'マイクラ',
      tutorials: 'ガイド',
    },
    footer: {
      tagline:
        '完全無料・登録不要で使えるドット絵メーカー、画像ドット絵変換、アイロンビーズ図案作成、マイクラドット絵設計図ツール。すべての処理がお使いのブラウザ内で完結します。',
      groupPixel: 'ドット絵・エディター',
      groupMinecraft: 'マイクラ建築・ドット絵',
      groupCrafts: '手芸図案・スプレッドシート',
      groupLanguages: '表示言語',
      privacyLabel: 'プライバシーポリシー',
      tutorialsLabel: 'マイクラ ドット絵チュートリアル',
      links: {
        home: '画像ドット絵変換',
        editor: 'ドット絵メーカー（エディター）',
        pixelTemplates: '無料ドット絵テンプレート集',
        converter: 'ドット絵コンバーター',
        spreadsheet: 'Excel ドット絵 (.xlsx)',
        mcGenerator: 'マイクラ ドット絵メーカー',
        mcCircle: 'マイクラ 円・球体ジェネレーター',
        mcBanners: 'マイクラ 旗アルファベット',
        perler: 'アイロンビーズ 図案メーカー',
        perlerPatterns: '無料アイロンビーズ図案集',
        beadLoom: 'ビーズ織り 図案メーカー (デリカ)',
        ponyBead: 'ポニービーズ図案 (9×6mm)',
        kandi: 'ペヨーテステッチ Kandi 図案',
        filetCrochet: '方眼編み 編み図メーカー',
        c2cCrochet: 'C2C 斜め編み図メーカー',
        mosaicCrochet: 'モザイククロッシェ編み図',
        crossStitchFont: 'クロスステッチ 文字図案',
        diamondPainting: 'ダイヤモンドアート 図案メーカー',
        knittingGraphPaper: '編み物用 方眼紙メーカー',
      },
      bottomLeft: 'Pixvael · 非AI・決定的キャンバス処理',
      bottomRight: '完全ローカル処理・透かしなし',
    },
    sections: {
      quickAnswers: 'よくある質問',
      faqSubtitle: 'プライバシー保護、PNG・設計図書き出し、きれいなドット絵のコツについて。',
      relatedTitle: '関連ツール',
      relatedSubtitle: 'Pixvael の全ツールはサーバー送信なし・登録不要・透かしなしでそのまま使えます。',
      relatedCards: [
        {
          href: '',
          title: '画像ドット絵変換ツール',
          desc: '写真やイラストを比較ビューとレトロパレットで即座にドット絵化。',
        },
        {
          href: '/pixel-art-editor',
          title: 'ドット絵メーカー（エディター）',
          desc: '対称描画・塗りつぶし・テンプレート付きでゼロからドット絵を作成。',
        },
        {
          href: '/pixel-art-templates',
          title: '無料ドット絵テンプレート集',
          desc: '動物・ゲーム・食べ物・季節の16×16ドット絵見本18種をワンクリック編集。',
        },
        {
          href: '/pixel-art-converter',
          title: 'ドット絵コンバーター',
          desc: 'グリッド表示・ディザリング・1px/2× PNG 書き出し対応の高精度変換。',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'マイクラ ドット絵メーカー',
          desc: '52種類の実ブロックに変換し、.litematic・.mcstructure・.schematic を書き出し。',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'マイクラ 円・球体ジェネレーター',
          desc: '直径3〜64の円・楕円・ドーム・3D球体の設計図、64スタック計算、PNG/CSV出力。',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'マイクラ 旗 アルファベット文字',
          desc: 'A〜Z・0〜9の織り機レシピ、必要染料数、/give コマンドを一覧生成。',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'アイロンビーズ 図案メーカー',
          desc: '29×29 プレート区切り線と32色ビーズ集計CSVを透かし無料で出力。',
        },
        {
          href: '/perler-bead-patterns',
          title: '無料アイロンビーズ図案集',
          desc: '29×29プレート1枚で作れる動物・ハート・季節の簡単ビーズ図案18種。',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'ビーズ織り図案メーカー（デリカ 11/0）',
          desc: 'ミユキデリカDB色番・たて糸本数・段ごとの拾い数ガイド付きの無料ビーズ織りツール。',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'ポニービーズ図案ジェネレーター（9×6mm）',
          desc: '9×6mmポニービーズのキーホルダーやブレスレット図案を写真・文字から作成し必要数を自動集計。',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'ダイヤモンドアート図案メーカー',
          desc: '写真や図案を四角2.5mm・丸2.8mmのDMCビーズ図案に変換し200粒袋数を自動計算。',
        },
        {
          href: '/knitting-graph-paper',
          title: '編み物用方眼紙ジェネレーター',
          desc: '目数・段数ゲージに合わせた実寸長方形グリッドを作成し、ベクターSVGや300 DPI PNGで無料印刷。',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'クロスステッチ文字・フォント図案',
          desc: '明朝・筆記体・ブロック・ミニの4書体で名前や文章の刺繍図案を作成し、DMC糸数とアイーダ寸法を計算。',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Kandi ブレスレット図案',
          desc: '9×6mm ポニービーズのペヨーテ・マルチステッチ対応ブレスレット設計。',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: '方眼編み 編み図メーカー',
          desc: '名前や文字・イラストから鎖目計算付きの無料方眼編み図を作成。',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'C2C（ダイアゴナル）かぎ針編み図メーカー',
          desc: '写真変換・右下R1からの斜め段文章パターン・毛糸玉数計算・PNG/TXT出力対応。',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'モザイククロッシェ編み図メーカー',
          desc: '2色オーバーレイ・モザイク編みのX記号チャート・文章パターン・毛糸量計算を無料生成。',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Excel ドット絵・塗り絵 (.xlsx)',
          desc: 'Excel / Google スプレッドシート用の色付きドット絵と条件付き書式塗り絵を出力。',
        },
      ],
    },
  },
  ko: {
    skipToContent: '본문으로 건너뛰기',
    homeAria: 'Pixvael 홈',
    homeLabel: '홈',
    runsInBrowser: '브라우저 로컬 처리 · 서버 전송 없음',
    languageLabel: '언어 선택',
    nav: {
      editor: '도트 찍기',
      editorShort: '에디터',
      converter: '도트 변환기',
      converterShort: '변환기',
      perler: '펄러비즈 도안',
      perlerShort: '비즈',
      crochet: '방안뜨기 도안',
      crochetShort: '코바늘',
      minecraft: '마크 도트',
      minecraftShort: '마크',
      tutorials: '가이드',
    },
    footer: {
      tagline:
        '회원가입·워터마크 없는 무료 온라인 도트 변환기, 픽셀 아트 에디터, 펄러비즈 도안, 마인크래프트 도트 설계기. 모든 변환은 내 기기 브라우저 안에서만 실행됩니다.',
      groupPixel: '픽셀 아트 · 도트 에디터',
      groupMinecraft: '마인크래프트 도트 · 현수막',
      groupCrafts: '공예 도안 · 스프레드시트',
      groupLanguages: '언어 설정',
      privacyLabel: '개인정보 처리방침',
      tutorialsLabel: '마인크래프트 도트 튜토리얼',
      links: {
        home: '이미지 도트 변환기',
        editor: '도트 찍기 에디터',
        pixelTemplates: '무료 도트 템플릿 모음',
        converter: '픽셀 아트 변환기',
        spreadsheet: '엑셀 픽셀 아트 (.xlsx)',
        mcGenerator: '마크 도트 변환기',
        mcCircle: '마크 원·구체 생성기',
        mcBanners: '마크 현수막 알파벳',
        perler: '펄러비즈 도안 만들기',
        perlerPatterns: '무료 펄러비즈 도안 모음',
        beadLoom: '비즈룸 팔찌 도안 (미유키)',
        ponyBead: '포니비즈 도안 생성기 (9×6mm)',
        kandi: '캔디 비즈 팔찌 도안',
        filetCrochet: '방안뜨기 도안 메이커',
        c2cCrochet: 'C2C 대각선 코바늘 도안',
        mosaicCrochet: '모자이크 코바늘 도안 메이커',
        crossStitchFont: '십자수 폰트 도안 생성기',
        diamondPainting: '보석십자수 도안 생성기',
        knittingGraphPaper: '뜨개질 모눈종이 생성기',
      },
      bottomLeft: 'Pixvael · AI 없는 정밀 캔버스 픽셀화',
      bottomRight: '100% 브라우저 처리 · 서버 업로드 없음',
    },
    sections: {
      quickAnswers: '자주 묻는 질문',
      faqSubtitle: '개인정보 보호, 깔끔한 PNG/도안 내보내기, 선명한 도트 제작 팁.',
      relatedTitle: '관련 픽셀 아트 도구',
      relatedSubtitle: 'Pixvael의 모든 도구는 서버 업로드와 워터마크 없이 브라우저에서 무료로 동작합니다.',
      relatedCards: [
        {
          href: '',
          title: '이미지 도트 변환기',
          desc: '사진이나 일러스트를 비교 슬라이더와 레트로 팔레트로 즉시 도트 변환.',
        },
        {
          href: '/pixel-art-editor',
          title: '도트 찍기 (픽셀 아트 에디터)',
          desc: '대칭 그리기, 채우기, 기본 템플릿과 PNG 저장을 지원하는 무료 도트 캔버스.',
        },
        {
          href: '/pixel-art-templates',
          title: '무료 도트 템플릿 모음',
          desc: '동물·게임·음식·홀리데이 16×16 무료 도트 도안 18종을 바로 수정하세요.',
        },
        {
          href: '/pixel-art-converter',
          title: '픽셀 아트 컨버터',
          desc: '그리드 오버레이, 디더링, 1px/2× 고화질 PNG 내보내기 지원.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: '마크 도트 변환기',
          desc: '52종 마인크래프트 블록 매핑 및 .litematic·.mcstructure·.schematic 내보내기.',
        },
        {
          href: '/minecraft-circle-generator',
          title: '마크 원·구체 도안 생성기',
          desc: '지름 3–64 원·타원·돔·3D 구체 층별 설계도, 64스택 계산, PNG/CSV 저장.',
        },
        {
          href: '/minecraft-banner-letters',
          title: '마크 현수막 글자 조합법',
          desc: 'A–Z, 0–9 베틀 제작 순서, 염료 수량 및 /give 명령어 생성기.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: '펄러비즈 도안 만들기',
          desc: '29×29 판 기준선과 32색 비즈 수량 CSV를 워터마크 없이 다운로드.',
        },
        {
          href: '/perler-bead-patterns',
          title: '무료 펄러비즈 도안 모음 (29×29)',
          desc: '표준 페그보드 1장에 쏙 들어가는 쉬운 펄러비즈 도안 18종.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: '비즈룸 팔찌 도안 메이커 (미유키 델리카)',
          desc: '미유키 11/0 DB 색상표, 날실 개수 계산, 행별 비즈 순서 가이드와 PNG 저장 지원.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: '포니비즈 도안 생성기 (9×6mm)',
          desc: '사진·글자로 9×6mm 포니비즈 키링·팔찌 도안을 만들고 색상별 수량과 PNG/CSV를 저장하세요.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: '보석십자수 도안 생성기',
          desc: '사각 2.5mm·원형 2.8mm DMC 비즈 도안 변환 및 200개 봉지 수 자동 계산.',
        },
        {
          href: '/knitting-graph-paper',
          title: '뜨개질 모눈종이 생성기',
          desc: '코·단 게이지 비율에 맞춘 실측 직사각형 모눈종이를 벡터 SVG·300 DPI PNG로 무료 인쇄.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: '십자수 폰트·이니셜 도안 생성기',
          desc: '세리프·필기체·블록·미니 4종 글꼴로 이름 도안을 만들고 아이다 크기와 DMC 실 타래를 계산하세요.',
        },
        {
          href: '/kandi-pattern-maker',
          title: '캔디 비즈 팔찌 도안',
          desc: '9×6mm 포니비즈 페요테·멀티스티치 팔찌 도안과 줄 길이 계산기.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: '방안뜨기 도안 메이커',
          desc: '이름·텍스트·실루엣을 3-dc / 4-dc 코바늘 방안뜨기 차트로 자동 생성.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'C2C 대각선 코바늘 도안 메이커',
          desc: '사진 변환, 대각선 단 서술형 도안(코늘림/코줄임), 실 소요량 계산 및 PNG/TXT 저장.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: '모자이크 코바늘 도안 메이커',
          desc: '2색 오버레이 모자이크 코바늘 X 기호 차트, 단별 서술형 도안 및 실 소요량 계산.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: '엑셀 픽셀 아트 (.xlsx)',
          desc: '엑셀·구글 시트 색칠 픽셀 아트 및 조건부 서식 번호 칠하기 파일 생성.',
        },
      ],
    },
  },
  es: {
    skipToContent: 'Ir al contenido',
    homeAria: 'Inicio de Pixvael',
    homeLabel: 'Inicio',
    runsInBrowser: '100% local en tu navegador',
    languageLabel: 'Idioma',
    nav: {
      editor: 'Editor Pixel Art',
      editorShort: 'Editor',
      converter: 'Conversor Pixel Art',
      converterShort: 'Conversor',
      perler: 'Hama y Perler',
      perlerShort: 'Hama',
      crochet: 'Crochet Filet',
      crochetShort: 'Crochet',
      minecraft: 'Minecraft',
      minecraftShort: 'Minecraft',
      tutorials: 'Guías',
    },
    footer: {
      tagline:
        'Conversor y editor de pixel art gratis en el navegador, creador de patrones Hama/Perler y generador de bloques Minecraft. Sin registro, sin subir archivos y sin marcas de agua.',
      groupPixel: 'Pixel Art y Editor',
      groupMinecraft: 'Minecraft Pixel Art',
      groupCrafts: 'Patrones y Hojas Excel',
      groupLanguages: 'Idiomas',
      privacyLabel: 'Política de privacidad',
      tutorialsLabel: 'Guías de Pixel Art en Minecraft',
      links: {
        home: 'Imagen a Pixel Art',
        editor: 'Editor de Pixel Art',
        pixelTemplates: 'Plantillas Pixel Art Gratis',
        converter: 'Conversor de Pixel Art',
        spreadsheet: 'Pixel Art en Excel (.xlsx)',
        mcGenerator: 'Generador Pixel Art Minecraft',
        mcCircle: 'Generador de Círculos Minecraft',
        mcBanners: 'Letras en Estandartes Minecraft',
        perler: 'Patrones Hama / Perler Beads',
        perlerPatterns: 'Patrones Hama Beads Gratis',
        beadLoom: 'Patrones Telar Miyuki Delica',
        ponyBead: 'Generador Pony Beads (9×6mm)',
        kandi: 'Patrones Kandi (Peyote)',
        filetCrochet: 'Patrones de Crochet Filet',
        c2cCrochet: 'Patrones de Crochet C2C',
        mosaicCrochet: 'Patrones de Crochet Mosaico',
        crossStitchFont: 'Letras en Punto de Cruz',
        diamondPainting: 'Patrones Pintura con Diamantes',
        knittingGraphPaper: 'Papel Cuadriculado para Tejido',
      },
      bottomLeft: 'Pixvael · Pixelador Determinista (Sin IA)',
      bottomRight: 'Procesamiento local · Cero subidas',
    },
    sections: {
      quickAnswers: 'Preguntas frecuentes',
      faqSubtitle:
        'Notas prácticas sobre privacidad, exportación sin pérdida y mejores resultados.',
      relatedTitle: 'Más herramientas gratuitas de pixel art',
      relatedSubtitle:
        'Todas las herramientas de Pixvael funcionan en tu navegador sin subir imágenes ni marcas de agua.',
      relatedCards: [
        {
          href: '',
          title: 'Conversor de Imagen a Pixel Art',
          desc: 'Convierte fotos e ilustraciones con comparativa en vivo y paletas retro.',
        },
        {
          href: '/pixel-art-editor',
          title: 'Editor de Pixel Art Online',
          desc: 'Dibuja sprites desde cero con simetría, bote de pintura, plantillas y exportación PNG.',
        },
        {
          href: '/pixel-art-templates',
          title: 'Plantillas de Pixel Art Editables',
          desc: '18 diseños 16×16 gratis (animales, juegos, comida y fiestas) listos para editar.',
        },
        {
          href: '/pixel-art-converter',
          title: 'Conversor y Pixelador Pixel Art',
          desc: 'Cuadrícula visible, tramado Floyd-Steinberg y exportación 1px o 2×.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'Generador Pixel Art Minecraft',
          desc: 'Mapea fotos a 52 bloques reales y exporta .litematic, .mcstructure y .schematic.',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'Generador de Círculos Minecraft',
          desc: 'Círculos, óvalos, cúpulas y esferas 3D por capas con stacks de 64 y PNG/CSV.',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'Letras en Estandartes Minecraft',
          desc: 'Alfabeto A–Z y 0–9 con pasos de telar, conteo de tintes y comando /give.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'Creador de Patrones Hama y Perler',
          desc: 'Tableros de 29×29, paleta de 32 colores y lista CSV exacta sin marca de agua.',
        },
        {
          href: '/perler-bead-patterns',
          title: 'Patrones Hama y Perler Gratis (29×29)',
          desc: '18 plantillas fáciles para placa estándar 1×1 con edición directa y conteo.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'Creador de Patrones de Telar (Miyuki Delica)',
          desc: 'Pulseras en telar con códigos DB 11/0, nombres, urdimbre y guía fila por fila.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'Generador de Patrones Pony Beads (9×6mm)',
          desc: 'Diseña llaveros, pulseras y tapices con colores BeadTin, conteo de bolsas y exportación PNG/CSV.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'Generador de Letras en Punto de Cruz',
          desc: 'Crea abecedarios serif, cursiva, bloque y mini con tamaño en tela Aida y cálculo de hilos DMC.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'Creador de Patrones de Pintura con Diamantes',
          desc: 'Convierte fotos en gráficos DMC cuadrados (2.5mm) o redondos (2.8mm) con bolsas de 200u.',
        },
        {
          href: '/knitting-graph-paper',
          title: 'Papel Cuadriculado para Tejido',
          desc: 'Genera cuadrículas rectangulares según tu muestra exacta de puntos y vueltas en SVG y PNG 300 DPI.',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Creador de Patrones Kandi',
          desc: 'Pulseras Peyote y Multi-Stitch con cuentas de 9×6 mm y calculadora de muñeca.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: 'Creador de Crochet Filet',
          desc: 'Convierte nombres o siluetas en gráficos de red 3-pa / 4-pa con cadenetas base.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'Creador de Patrones C2C',
          desc: 'Convierte fotos en gráficos diagonales de esquina a esquina con filas escritas y cálculo de lana.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'Creador de Crochet Mosaico',
          desc: 'Gráficos de crochet mosaico overlay en 2 colores con símbolos X, filas escritas US/UK y cálculo de hilo.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Pixel Art en Excel y Google Sheets (.xlsx)',
          desc: 'Exporta celdas coloreadas y hojas para colorear por números con formato condicional.',
        },
      ],
    },
  },
  'pt-BR': {
    skipToContent: 'Ir para o conteúdo',
    homeAria: 'Início do Pixvael',
    homeLabel: 'Início',
    runsInBrowser: 'Roda 100% no navegador',
    languageLabel: 'Idioma',
    nav: {
      editor: 'Editor Pixel Art',
      editorShort: 'Editor',
      converter: 'Conversor Pixel',
      converterShort: 'Conversor',
      perler: 'Perler / Hama',
      perlerShort: 'Miçangas',
      crochet: 'Crochê Filé',
      crochetShort: 'Crochê',
      minecraft: 'Minecraft',
      minecraftShort: 'Minecraft',
      tutorials: 'Tutoriais',
    },
    footer: {
      tagline:
        'Conversor e editor de pixel art grátis no navegador, gerador de gráficos para miçangas Perler/Hama e pixel art de Minecraft. Sem cadastro, sem envio de fotos e sem marca d’água.',
      groupPixel: 'Pixel Art e Editor',
      groupMinecraft: 'Minecraft Pixel Art',
      groupCrafts: 'Gráficos e Planilhas',
      groupLanguages: 'Idiomas',
      privacyLabel: 'Política de Privacidade',
      tutorialsLabel: 'Tutoriais de Pixel Art no Minecraft',
      links: {
        home: 'Imagem para Pixel Art',
        editor: 'Editor de Pixel Art',
        pixelTemplates: 'Modelos de Pixel Art Grátis',
        converter: 'Conversor de Pixel Art',
        spreadsheet: 'Pixel Art no Excel (.xlsx)',
        mcGenerator: 'Gerador Pixel Art Minecraft',
        mcCircle: 'Gerador de Círculos Minecraft',
        mcBanners: 'Letras em Estandartes Minecraft',
        perler: 'Gráficos Perler / Hama Beads',
        perlerPatterns: 'Gráficos Perler Beads Grátis',
        beadLoom: 'Gráficos Tear Miyuki Delica',
        ponyBead: 'Gerador Pony Beads (9×6mm)',
        kandi: 'Gráficos Kandi (Peyote)',
        filetCrochet: 'Gerador de Crochê Filé',
        c2cCrochet: 'Gerador de Crochê C2C',
        mosaicCrochet: 'Gerador de Crochê Mosaico',
        crossStitchFont: 'Letras em Ponto Cruz',
        diamondPainting: 'Gráficos Pintura Diamante',
        knittingGraphPaper: 'Papel Quadriculado para Tricô',
      },
      bottomLeft: 'Pixvael · Pixelador Determinístico (Sem IA)',
      bottomRight: 'Processamento local · Zero uploads',
    },
    sections: {
      quickAnswers: 'Perguntas frequentes',
      faqSubtitle:
        'Notas práticas sobre privacidade, exportação sem borrões e melhores resultados.',
      relatedTitle: 'Mais ferramentas de pixel art',
      relatedSubtitle:
        'Todas as ferramentas do Pixvael rodam direto no seu navegador, sem uploads nem marca d’água.',
      relatedCards: [
        {
          href: '',
          title: 'Conversor de Imagem para Pixel Art',
          desc: 'Transforme fotos e desenhos com comparação ao vivo e paletas retrô.',
        },
        {
          href: '/pixel-art-editor',
          title: 'Editor de Pixel Art Online',
          desc: 'Desenhe sprites do zero com simetria, balde de tinta, modelos prontos e PNG nítido.',
        },
        {
          href: '/pixel-art-templates',
          title: 'Modelos Editáveis de Pixel Art',
          desc: '18 sprites 16×16 gratuitos (animais, games, comidas e festas) para editar ou baixar.',
        },
        {
          href: '/pixel-art-converter',
          title: 'Conversor e Pixelador Pixel Art',
          desc: 'Grade visível, dithering Floyd-Steinberg e exportação 1px ou 2×.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'Gerador de Pixel Art Minecraft',
          desc: 'Mapeie imagens em 52 blocos reais e exporte .litematic, .mcstructure e .schematic.',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'Gerador de Círculos Minecraft',
          desc: 'Círculos, ovais, cúpulas e esferas 3D por camadas com packs de 64 e PNG/CSV.',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'Letras em Estandartes Minecraft',
          desc: 'Alfabeto A–Z e 0–9 com passo a passo no Tear, contagem de corantes e /give.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'Gerador de Gráficos Perler e Hama',
          desc: 'Placas 29×29 com divisórias, 32 cores e lista CSV sem marca d’água.',
        },
        {
          href: '/perler-bead-patterns',
          title: 'Moldes Grátis Perler e Hama (29×29)',
          desc: '18 gráficos fáceis para placa padrão 1×1 com edição com 1 clique.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'Criador de Gráficos de Tear (Miyuki Delica)',
          desc: 'Pulseiras no tear com códigos DB 11/0, palavras, fios de urdidura e guia por fileira.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'Gerador de Moldes Pony Beads (9×6mm)',
          desc: 'Crie chaveiros, pulseiras e painéis com cores BeadTin, cálculo de pacotes e PNG/CSV grátis.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'Gerador de Letras em Ponto Cruz',
          desc: 'Crie nomes e frases em fonte serifa, cursiva, bloco ou mini com medida Aida e meadas DMC.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'Criador de Gráficos de Pintura Diamante',
          desc: 'Converta fotos em gráficos DMC quadrados (2.5mm) ou redondos (2.8mm) com saquinhos de 200u.',
        },
        {
          href: '/knitting-graph-paper',
          title: 'Papel Quadriculado para Tricô',
          desc: 'Gere grades retangulares na proporção real da sua amostra de pontos e carreiras em SVG e PNG 300 DPI.',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Criador de Gráficos Kandi',
          desc: 'Pulseiras Peyote e Multi-Stitch para miçangas 9×6 mm com medida do pulso.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: 'Gerador de Crochê Filé',
          desc: 'Converta nomes ou silhuetas em gráficos de rede 3-pa e 4-pa com correntinhas.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'Gerador de Crochê C2C',
          desc: 'Transforme fotos em gráficos diagonais C2C com carreiras escritas e cálculo de novelos.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'Gerador de Crochê Mosaico',
          desc: 'Gráficos de crochê mosaico overlay em 2 cores com símbolos X, receita escrita e cálculo de fios.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Pixel Art no Excel e Google Sheets (.xlsx)',
          desc: 'Exporte células coloridas e planilhas de colorir por número prontas para aula.',
        },
      ],
    },
  },
  de: {
    skipToContent: 'Zum Inhalt springen',
    homeAria: 'Pixvael Startseite',
    homeLabel: 'Start',
    runsInBrowser: 'Läuft zu 100 % im Browser',
    languageLabel: 'Sprache',
    nav: {
      editor: 'Pixel-Art-Editor',
      editorShort: 'Editor',
      converter: 'Pixel-Konverter',
      converterShort: 'Konverter',
      perler: 'Bügelperlen',
      perlerShort: 'Perlen',
      crochet: 'Filethäkeln',
      crochetShort: 'Häkeln',
      minecraft: 'Minecraft',
      minecraftShort: 'Minecraft',
      tutorials: 'Anleitungen',
    },
    footer: {
      tagline:
        'Kostenloser Pixel-Art-Konverter & Editor im Browser, Bügelperlen-Generator (Hama/Perler) und Minecraft-Pixel-Art. Ohne Konto, ohne Uploads, ohne Wasserzeichen.',
      groupPixel: 'Pixel Art & Editor',
      groupMinecraft: 'Minecraft Pixel Art',
      groupCrafts: 'Handarbeit & Tabellen',
      groupLanguages: 'Sprachen',
      privacyLabel: 'Datenschutz',
      tutorialsLabel: 'Minecraft-Pixel-Art-Anleitungen',
      links: {
        home: 'Bild in Pixel Art',
        editor: 'Pixel-Art-Editor',
        pixelTemplates: 'Kostenlose Pixel-Art-Vorlagen',
        converter: 'Pixel-Art-Konverter',
        spreadsheet: 'Tabellen-Pixel-Art (.xlsx)',
        mcGenerator: 'Minecraft-Pixel-Art-Generator',
        mcCircle: 'Minecraft-Kreis-Generator',
        mcBanners: 'Minecraft-Banner-Buchstaben',
        perler: 'Hama- & Perler-Vorlagen',
        perlerPatterns: 'Kostenlose Bügelperlen-Muster',
        beadLoom: 'Perlenwebrahmen (Miyuki Delica)',
        ponyBead: 'Pony-Beads-Generator (9×6mm)',
        kandi: 'Kandi-Perlen-Generator (Peyote)',
        filetCrochet: 'Filethäkel-Muster-Generator',
        c2cCrochet: 'C2C-Häkelmuster-Generator',
        mosaicCrochet: 'Mosaikhäkel-Generator',
        crossStitchFont: 'Kreuzstich-Schriftgenerator',
        diamondPainting: 'Diamond-Painting-Generator',
        knittingGraphPaper: 'Strick-Millimeterpapier',
      },
      bottomLeft: 'Pixvael · Deterministischer Pixelizer (ohne KI)',
      bottomRight: 'Lokale Verarbeitung · Keine Uploads',
    },
    sections: {
      quickAnswers: 'Häufige Fragen',
      faqSubtitle:
        'Kurze Hinweise zu Datenschutz, scharfen Pixel-Exporten und optimalen Ergebnissen.',
      relatedTitle: 'Weitere Pixel-Art-Tools',
      relatedSubtitle:
        'Alle Pixvael-Tools laufen direkt in deinem Browser – ohne Uploads und ohne Wasserzeichen.',
      relatedCards: [
        {
          href: '',
          title: 'Bild-zu-Pixel-Art-Konverter',
          desc: 'Fotos & Zeichnungen mit Live-Vergleich und Retro-Paletten verpixeln.',
        },
        {
          href: '/pixel-art-editor',
          title: 'Online-Pixel-Art-Editor',
          desc: 'Sprites von Grund auf zeichnen mit Symmetrie, Fülleimer, Vorlagen & scharfem PNG.',
        },
        {
          href: '/pixel-art-templates',
          title: 'Bearbeitbare Pixel-Art-Vorlagen',
          desc: '18 kostenlose 16×16-Sprites (Tiere, Gaming, Essen & Saison) zum Bearbeiten oder Laden.',
        },
        {
          href: '/pixel-art-converter',
          title: 'Pixel-Art-Konverter & Pixelizer',
          desc: 'Sichtbare Rasterlinien, Floyd-Steinberg-Dithering und 1px- oder 2×-Export.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'Minecraft-Pixel-Art-Generator',
          desc: 'Fotos auf 52 echte Blöcke mappen und als .litematic, .mcstructure oder .schematic exportieren.',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'Minecraft-Kreis- & Kugel-Generator',
          desc: 'Pixelkreise, Ovale, Kuppeln & 3D-Kugeln bis 64 Blöcke mit 64er-Stacks und PNG/CSV.',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'Minecraft-Banner-Buchstaben',
          desc: 'A–Z & 0–9 mit Webstuhl-Schritten, Farbstoff-Zähler und /give-Befehl.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'Hama- & Perler-Bügelperlen-Generator',
          desc: '29×29-Steckplatten, 32 Perlenfarben und exakte CSV-Einkaufsliste ohne Wasserzeichen.',
        },
        {
          href: '/perler-bead-patterns',
          title: 'Kostenlose Bügelperlen-Vorlagen (29×29)',
          desc: '18 einfache Muster für Standard-Steckplatten mit 1-Klick-Bearbeitung.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'Perlenwebrahmen-Generator (Miyuki Delica)',
          desc: 'Webarmbänder mit DB-11/0-Codes, Namen, Kettfäden & Reihen-Anleitung.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'Pony-Beads-Mustergenerator (9×6mm)',
          desc: 'Anhänger, Armbänder & Wandbilder mit BeadTin-Farben, 500er-Beutelrechner und PNG/CSV.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'Kreuzstich-Schriftgenerator',
          desc: 'Namen & Sprüche in Serif, Kursiv, Block oder Mini mit Aida-Maß & DMC-Garnrechner.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'Diamond-Painting-Generator',
          desc: 'Fotos in DMC-Steine (2,5 mm eckig / 2,8 mm rund) mit 200er-Beutel-Rechner umwandeln.',
        },
        {
          href: '/knitting-graph-paper',
          title: 'Strick-Millimeterpapier (Maschenprobe)',
          desc: 'Rechteckige Strickraster nach deiner Maschenprobe als 100-%-SVG und 300-DPI-PNG.',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Kandi-Perlen-Generator',
          desc: 'Peyote- & Multi-Stitch-Cuffs für 9×6-mm-Pony-Beads mit Handgelenk-Rechner.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: 'Filethäkel-Muster-Generator',
          desc: 'Namen oder Silhouetten in 3-Stb- / 4-Stb-Filetnetz mit Luftmaschen-Anschlag.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'C2C-Häkelmuster-Generator',
          desc: 'Fotos in diagonale Corner-to-Corner-Häkelcharts mit Reihenanleitung & Wollrechner.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'Mosaikhäkel-Generator',
          desc: 'Zweifarbige Overlay-Mosaikcharts mit X-Symbolen, Reihenanleitung & Garnrechner.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Pixel Art in Excel & Google Sheets (.xlsx)',
          desc: 'Gefärbte Zellen & Malen-nach-Zahlen-Arbeitsmappen mit bedingter Formatierung.',
        },
      ],
    },
  },
  fr: {
    skipToContent: 'Aller au contenu',
    homeAria: 'Accueil Pixvael',
    homeLabel: 'Accueil',
    runsInBrowser: 'Fonctionne à 100 % dans le navigateur',
    languageLabel: 'Langue',
    nav: {
      editor: 'Éditeur Pixel Art',
      editorShort: 'Éditeur',
      converter: 'Convertisseur Pixel',
      converterShort: 'Convertisseur',
      perler: 'Perles Hama / Perler',
      perlerShort: 'Perles',
      crochet: 'Crochet Filet',
      crochetShort: 'Crochet',
      minecraft: 'Minecraft',
      minecraftShort: 'Minecraft',
      tutorials: 'Tutoriels',
    },
    footer: {
      tagline:
        'Convertisseur et éditeur de pixel art gratuit dans le navigateur, générateur de grilles Perler/Hama et pixel art Minecraft. Sans inscription, sans envoi d’image et sans filigrane.',
      groupPixel: 'Pixel Art & Éditeur',
      groupMinecraft: 'Minecraft Pixel Art',
      groupCrafts: 'Loisirs créatifs & Tableur',
      groupLanguages: 'Langues',
      privacyLabel: 'Confidentialité',
      tutorialsLabel: 'Tutoriels Pixel Art Minecraft',
      links: {
        home: 'Image en Pixel Art',
        editor: 'Éditeur de Pixel Art',
        pixelTemplates: 'Modèles Pixel Art Gratuits',
        converter: 'Convertisseur Pixel Art',
        spreadsheet: 'Pixel Art sur Excel (.xlsx)',
        mcGenerator: 'Générateur Pixel Art Minecraft',
        mcCircle: 'Générateur de Cercles Minecraft',
        mcBanners: 'Lettres sur Bannières Minecraft',
        perler: 'Grilles Perles Hama / Perler',
        perlerPatterns: 'Modèles Perles Gratuits',
        beadLoom: 'Métier à Tisser (Miyuki Delica)',
        ponyBead: 'Générateur Pony Beads (9×6mm)',
        kandi: 'Générateur Kandi (Peyote)',
        filetCrochet: 'Générateur de Crochet Filet',
        c2cCrochet: 'Générateur de Crochet C2C',
        mosaicCrochet: 'Générateur de Crochet Mosaïque',
        crossStitchFont: 'Générateur de Lettres Point de Croix',
        diamondPainting: 'Générateur Diamond Painting',
        knittingGraphPaper: 'Papier Quadrillé Tricot',
      },
      bottomLeft: 'Pixvael · Pixelisateur Déterministe (Sans IA)',
      bottomRight: 'Traitement local · Zéro upload',
    },
    sections: {
      quickAnswers: 'Questions fréquentes',
      faqSubtitle:
        'Réponses pratiques sur la confidentialité, les exports nets et les meilleurs réglages.',
      relatedTitle: 'Autres outils de pixel art',
      relatedSubtitle:
        'Tous les outils Pixvael tournent directement dans votre navigateur, sans upload ni filigrane.',
      relatedCards: [
        {
          href: '',
          title: 'Convertisseur Image en Pixel Art',
          desc: 'Transformez photos et dessins avec comparaison en direct et palettes rétro.',
        },
        {
          href: '/pixel-art-editor',
          title: 'Éditeur de Pixel Art en Ligne',
          desc: 'Dessinez des sprites de zéro avec symétrie, pot de peinture, modèles et PNG net.',
        },
        {
          href: '/pixel-art-templates',
          title: 'Modèles de Pixel Art Modifiables',
          desc: '18 sprites 16×16 gratuits (animaux, jeux, cuisine et saisons) prêts à éditer.',
        },
        {
          href: '/pixel-art-converter',
          title: 'Convertisseur & Pixelisateur Pixel Art',
          desc: 'Grille visible, tramage Floyd-Steinberg et export 1px ou 2×.',
        },
        {
          href: '/minecraft-pixel-art-generator',
          title: 'Générateur Pixel Art Minecraft',
          desc: 'Convertissez vos photos en 52 vrais blocs avec export .litematic, .mcstructure et .schematic.',
        },
        {
          href: '/minecraft-circle-generator',
          title: 'Générateur de Cercles Minecraft',
          desc: 'Cercles, ovales, dômes et sphères 3D par couches avec stacks de 64 et PNG/CSV.',
        },
        {
          href: '/minecraft-banner-letters',
          title: 'Lettres sur Bannières Minecraft',
          desc: 'Alphabet A–Z et 0–9 avec étapes au métier à tisser, teintures et commande /give.',
        },
        {
          href: '/perler-bead-pattern-maker',
          title: 'Générateur de Grilles Hama & Perler',
          desc: 'Plaques 29×29, palette de 32 couleurs et liste CSV exacte sans filigrane.',
        },
        {
          href: '/perler-bead-patterns',
          title: 'Modèles Gratuits Hama & Perler (29×29)',
          desc: '18 grilles faciles pour plaque standard 1×1 modifiables en un clic.',
        },
        {
          href: '/bead-loom-pattern-maker',
          title: 'Grilles Métier à Tisser (Miyuki Delica)',
          desc: 'Bracelets tissés avec codes DB 11/0, prénoms, fils de chaîne et guide rang par rang.',
        },
        {
          href: '/pony-bead-pattern-generator',
          title: 'Générateur de Modèles Pony Beads (9×6mm)',
          desc: 'Porte-clés, bracelets et tapisseries avec couleurs BeadTin, sachets 500 perles et PNG/CSV.',
        },
        {
          href: '/cross-stitch-font-generator',
          title: 'Générateur de Lettres Point de Croix',
          desc: 'Prénoms et textes en polices serif, cursive, bloc ou mini avec taille Aïda et fils DMC.',
        },
        {
          href: '/diamond-painting-pattern-maker',
          title: 'Générateur Diamond Painting',
          desc: 'Transformez vos photos en grilles DMC carrées (2,5 mm) ou rondes (2,8 mm) avec sachets de 200.',
        },
        {
          href: '/knitting-graph-paper',
          title: 'Papier Quadrillé pour Tricot',
          desc: 'Grilles rectangulaires selon votre échantillon exact de mailles et rangs en SVG et PNG 300 DPI.',
        },
        {
          href: '/kandi-pattern-maker',
          title: 'Générateur de Grilles Kandi',
          desc: 'Bracelets Peyote et Multi-Stitch pour perles 9×6 mm avec calculateur de poignet.',
        },
        {
          href: '/filet-crochet-pattern-maker',
          title: 'Générateur de Crochet Filet',
          desc: 'Convertissez prénoms ou silhouettes en grilles 3-br / 4-br avec chaînette de base.',
        },
        {
          href: '/c2c-crochet-pattern-maker',
          title: 'Générateur de Crochet C2C',
          desc: 'Transformez vos photos en diagrammes diagonaux C2C avec rangs écrits et calcul de laine.',
        },
        {
          href: '/mosaic-crochet-pattern-maker',
          title: 'Générateur de Crochet Mosaïque',
          desc: 'Grilles de crochet mosaïque overlay 2 couleurs avec symboles X, rangs écrits et métrage.',
        },
        {
          href: '/spreadsheet-pixel-art',
          title: 'Pixel Art sur Excel & Google Sheets (.xlsx)',
          desc: 'Exportez cellules colorées et coloriages magiques par numéros avec mise en forme conditionnelle.',
        },
      ],
    },
  },
};
