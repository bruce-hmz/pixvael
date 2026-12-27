import assert from 'node:assert/strict';
import { describe, test } from 'vitest';
import {
  LOCALIZED_ROUTES,
  NON_DEFAULT_LOCALES,
  buildHreflangAlternates,
  getLocalizedPath,
  stripLocaleFromPath,
} from '../src/lib/i18n';
import { getLocalizedPageSpec } from '../src/lib/i18n-pages';
import { isStudioPath } from '../src/lib/studio';

describe('i18n path and hreflang helpers', () => {
  test('getLocalizedPath builds clean canonical paths without trailing slashes', () => {
    assert.equal(getLocalizedPath('', 'en'), '/');
    assert.equal(getLocalizedPath('/', 'en'), '/');
    assert.equal(getLocalizedPath('/pixel-art-editor', 'en'), '/pixel-art-editor');
    assert.equal(getLocalizedPath('', 'ja'), '/ja');
    assert.equal(getLocalizedPath('/', 'ko'), '/ko');
    assert.equal(getLocalizedPath('/pixel-art-editor', 'ja'), '/ja/pixel-art-editor');
    assert.equal(getLocalizedPath('/perler-bead-pattern-maker/', 'pt-BR'), '/pt-BR/perler-bead-pattern-maker');
  });

  test('stripLocaleFromPath extracts locale and normalized base route', () => {
    assert.deepEqual(stripLocaleFromPath('/'), { locale: 'en', basePath: '/' });
    assert.deepEqual(stripLocaleFromPath('/pixel-art-editor'), { locale: 'en', basePath: '/pixel-art-editor' });
    assert.deepEqual(stripLocaleFromPath('/ja'), { locale: 'ja', basePath: '/' });
    assert.deepEqual(stripLocaleFromPath('/ja/'), { locale: 'ja', basePath: '/' });
    assert.deepEqual(stripLocaleFromPath('/ja/pixel-art-editor'), { locale: 'ja', basePath: '/pixel-art-editor' });
    assert.deepEqual(stripLocaleFromPath('/pt-BR/spreadsheet-pixel-art/'), {
      locale: 'pt-BR',
      basePath: '/spreadsheet-pixel-art',
    });
    assert.deepEqual(stripLocaleFromPath(null), { locale: 'en', basePath: '/' });
  });

  test('buildHreflangAlternates emits 8 bidirectional URLs without trailing slashes', () => {
    const homeAlt = buildHreflangAlternates('');
    assert.deepEqual(Object.keys(homeAlt).sort(), ['de', 'en', 'es', 'fr', 'ja', 'ko', 'pt-BR', 'x-default']);
    assert.equal(homeAlt.en, 'https://pixvael.com');
    assert.equal(homeAlt['x-default'], 'https://pixvael.com');
    assert.equal(homeAlt.ja, 'https://pixvael.com/ja');
    assert.equal(homeAlt['pt-BR'], 'https://pixvael.com/pt-BR');
    assert.equal(homeAlt.de, 'https://pixvael.com/de');
    assert.equal(homeAlt.fr, 'https://pixvael.com/fr');

    const editorAlt = buildHreflangAlternates('/pixel-art-editor');
    assert.equal(editorAlt.en, 'https://pixvael.com/pixel-art-editor');
    assert.equal(editorAlt.ko, 'https://pixvael.com/ko/pixel-art-editor');
    for (const url of Object.values(editorAlt)) {
      assert.ok(!url.endsWith('/'), `Unexpected trailing slash in ${url}`);
    }
  });

  test('isStudioPath recognizes localized routes', () => {
    assert.equal(isStudioPath('/pixel-art-editor'), true);
    assert.equal(isStudioPath('/ja'), true);
    assert.equal(isStudioPath('/ja/pixel-art-editor'), true);
    assert.equal(isStudioPath('/pt-BR/kandi-pattern-maker'), true);
  });
});

describe('native localized page specs across all non-English locales', () => {
  test('every non-English locale x route spec has complete native copy', () => {
    for (const locale of NON_DEFAULT_LOCALES) {
      for (const route of LOCALIZED_ROUTES) {
        const spec = getLocalizedPageSpec(locale, route);
        assert.ok(spec.seoTitle.length >= 10, `${locale} ${route} title too short`);
        assert.ok(spec.seoDescription.length >= 30, `${locale} ${route} desc too short`);
        assert.ok(spec.heroTitle.length >= 4, `${locale} ${route} heroTitle missing`);
        assert.equal(spec.facts.length, 3, `${locale} ${route} facts != 3`);
        assert.ok(spec.howTo.steps.length >= 3, `${locale} ${route} howTo steps < 3`);
        assert.ok(spec.proseSections.length >= 1, `${locale} ${route} prose missing`);
        assert.equal(spec.infoCards.length, 3, `${locale} ${route} infoCards != 3`);
        assert.ok(spec.faqs.length >= 4, `${locale} ${route} faqs < 4`);
      }
    }
  });
});
