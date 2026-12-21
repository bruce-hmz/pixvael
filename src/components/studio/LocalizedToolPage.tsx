import type { ReactNode } from 'react';
import { JsonLd } from '@/components/JsonLd';
import {
  StudioFaq,
  StudioHero,
  StudioHowTo,
  StudioInfoGrid,
  StudioPage,
  StudioProse,
  StudioRelatedTools,
} from '@/components/studio/StudioSections';
import {
  SHELL_COPY,
  SITE_URL,
  getLocalizedPath,
  type LocalizedRoute,
  type NonDefaultLocale,
} from '@/lib/i18n';
import { getLocalizedPageSpec } from '@/lib/i18n-pages';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebAppSchema,
  buildWebSiteSchema,
} from '@/lib/structured-data';

export function LocalizedToolPage({
  locale,
  route,
  tool,
  isHome = false,
  topLinks,
}: {
  locale: NonDefaultLocale;
  route: LocalizedRoute;
  tool: ReactNode;
  isHome?: boolean;
  topLinks?: ReactNode;
}) {
  const spec = getLocalizedPageSpec(locale, route);
  const copy = SHELL_COPY[locale];
  const path = getLocalizedPath(route, locale);
  const pageUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const homeUrl = `${SITE_URL}${getLocalizedPath('', locale)}`;

  const breadcrumbs = isHome
    ? []
    : [{ name: spec.breadcrumbName, href: path }];

  const breadcrumbSchemaItems = isHome
    ? [{ name: copy.homeLabel, url: homeUrl }]
    : [
        { name: copy.homeLabel, url: homeUrl },
        { name: spec.breadcrumbName, url: pageUrl },
      ];

  return (
    <StudioPage>
      <StudioHero
        locale={locale}
        title={spec.heroTitle}
        description={spec.heroDescription}
        facts={spec.facts}
        breadcrumbs={breadcrumbs}
        note={spec.note}
      />

      {!isHome && topLinks}
      {tool}
      {isHome && topLinks}

      <StudioHowTo howTo={spec.howTo} />

      {spec.proseSections.map((section) => (
        <StudioProse key={section.title} title={section.title}>
          {section.paragraphs.map((paragraph, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-4' : undefined}>
              {paragraph}
            </p>
          ))}
        </StudioProse>
      ))}

      <StudioInfoGrid items={spec.infoCards} />

      {isHome && (
        <>
          <JsonLd data={buildOrganizationSchema({ url: homeUrl })} />
          <JsonLd data={buildWebSiteSchema({ url: homeUrl, description: spec.seoDescription })} />
        </>
      )}
      <JsonLd data={buildFaqSchema(spec.faqs)} />
      <JsonLd
        data={buildWebAppSchema({
          name: spec.webAppName,
          description: spec.webAppDescription,
          url: pageUrl,
          featureList: spec.featureList,
        })}
      />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbSchemaItems)} />

      <StudioFaq locale={locale} faqs={spec.faqs} title={spec.faqTitle} />
      <StudioRelatedTools locale={locale} currentPath={route} />
    </StudioPage>
  );
}
