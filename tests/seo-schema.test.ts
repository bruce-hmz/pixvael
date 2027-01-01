import assert from 'node:assert/strict';
import { test } from 'vitest';
import sitemap from '../src/app/sitemap';
import robots from '../src/app/robots';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebAppSchema,
  buildWebSiteSchema,
} from '../src/lib/structured-data';

test('sitemap includes all 146 canonical routes without trailing slashes, duplicates, or redirected URLs', () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  assert.equal(urls.length, 146);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes('https://pixvael.com'));
  assert.ok(urls.includes('https://pixvael.com/pixel-art-editor'));
  assert.ok(urls.includes('https://pixvael.com/pixel-art-templates'));
  assert.ok(urls.includes('https://pixvael.com/perler-bead-patterns'));
  assert.ok(urls.includes('https://pixvael.com/bead-loom-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/ja/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/ko/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/es/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/de/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/fr/pony-bead-pattern-generator'));
  assert.ok(urls.includes('https://pixvael.com/cross-stitch-font-generator'));
  assert.ok(urls.includes('https://pixvael.com/diamond-painting-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/knitting-graph-paper'));
  assert.ok(urls.includes('https://pixvael.com/c2c-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/mosaic-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ja'));
  assert.ok(urls.includes('https://pixvael.com/ja/pixel-art-editor'));
  assert.ok(urls.includes('https://pixvael.com/ja/pixel-art-templates'));
  assert.ok(urls.includes('https://pixvael.com/ja/bead-loom-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ja/cross-stitch-font-generator'));
  assert.ok(urls.includes('https://pixvael.com/ja/diamond-painting-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ko/diamond-painting-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/es/diamond-painting-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/diamond-painting-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ja/knitting-graph-paper'));
  assert.ok(urls.includes('https://pixvael.com/ko/knitting-graph-paper'));
  assert.ok(urls.includes('https://pixvael.com/es/knitting-graph-paper'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/knitting-graph-paper'));
  assert.ok(urls.includes('https://pixvael.com/ja/c2c-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ko/c2c-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/es/c2c-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/c2c-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ja/mosaic-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ko/mosaic-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/es/mosaic-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/mosaic-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ko/perler-bead-patterns'));
  assert.ok(urls.includes('https://pixvael.com/ko/bead-loom-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/ko/minecraft-banner-letters'));
  assert.ok(urls.includes('https://pixvael.com/es/pixel-art-templates'));
  assert.ok(urls.includes('https://pixvael.com/es/perler-bead-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/perler-bead-patterns'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/filet-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/de'));
  assert.ok(urls.includes('https://pixvael.com/de/filet-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/de/spreadsheet-pixel-art'));
  assert.ok(urls.includes('https://pixvael.com/fr'));
  assert.ok(urls.includes('https://pixvael.com/fr/filet-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/fr/spreadsheet-pixel-art'));
  assert.ok(urls.includes('https://pixvael.com/minecraft-pixel-art-generator'));
  assert.ok(urls.includes('https://pixvael.com/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/ja/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/ko/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/es/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/pt-BR/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/de/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/fr/minecraft-circle-generator'));
  assert.ok(urls.includes('https://pixvael.com/minecraft-banner-letters'));
  assert.ok(urls.includes('https://pixvael.com/minecraft-pixel-art'));
  assert.ok(urls.includes('https://pixvael.com/minecraft-map-art-generator'));
  assert.ok(urls.includes('https://pixvael.com/pixel-art-converter'));
  assert.ok(urls.includes('https://pixvael.com/perler-bead-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/kandi-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/crochet-tapestry-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/filet-crochet-pattern-maker'));
  assert.ok(urls.includes('https://pixvael.com/spreadsheet-pixel-art'));
  for (const route of [
    '/jpg-to-pixel-art',
    '/png-to-pixel-art',
    '/webp-to-pixel-art',
    '/photo-to-pixel-art',
    '/picture-to-pixel-art',
  ]) {
    assert.ok(urls.includes(`https://pixvael.com${route}`), `Missing ${route}`);
  }
  for (const redirected of [
    '/minecraft-pixel-art-maker',
    '/minecraft-pixel-art-converter',
    '/image-to-minecraft-pixel-art',
  ]) {
    assert.ok(!urls.includes(`https://pixvael.com${redirected}`), `Redirected route must not be in sitemap: ${redirected}`);
  }
  for (const url of urls) {
    assert.ok(!url.endsWith('/'), `Unexpected trailing slash on ${url}`);
  }
});

test('robots allows all crawlers and points to sitemap.xml', () => {
  const config = robots();
  assert.equal(config.sitemap, 'https://pixvael.com/sitemap.xml');
  assert.ok(Array.isArray(config.rules) && config.rules.length >= 1);
});

test('structured data builders produce valid schema.org payloads without fake ratings', () => {
  const website = buildWebSiteSchema();
  assert.equal(website['@type'], 'WebSite');
  assert.equal(website.url, 'https://pixvael.com');

  const org = buildOrganizationSchema();
  assert.equal(org['@type'], 'Organization');

  const app = buildWebAppSchema({ name: 'Pixvael' });
  assert.equal(app['@type'], 'WebApplication');
  assert.equal('aggregateRating' in app, false);

  const faq = buildFaqSchema([{ question: 'Q?', answer: 'A.' }]);
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, 1);

  const bc = buildBreadcrumbSchema([{ name: 'Home', url: 'https://pixvael.com' }]);
  assert.equal(bc['@type'], 'BreadcrumbList');
  assert.equal(bc.itemListElement[0].position, 1);
});
