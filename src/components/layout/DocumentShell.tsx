import type { ReactNode } from 'react';
import Script from 'next/script';
import ReactDOM from 'react-dom';
import '@/app/globals.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ServiceWorkerRegistration } from '@/components/ServiceWorkerRegistration';
import type { Locale } from '@/lib/i18n';

const GA_MEASUREMENT_ID = 'G-9J8DN1GE8J';
const PVUV_SITE_ID = 'r8EyQCuc';

export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  ReactDOM.preload('/fonts/geist-mono-latin.woff2', {
    as: 'font',
    crossOrigin: 'anonymous',
  });
  ReactDOM.preload('/fonts/pixelify-sans-latin.woff2', {
    as: 'font',
    crossOrigin: 'anonymous',
  });

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body data-theme="studio" className="flex min-h-full flex-col">
        {process.env.NODE_ENV === 'production' &&
          process.env.NEXT_PUBLIC_DISABLE_ANALYTICS !== '1' && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
              />
              <Script id="gtag-init" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}');
                `}
              </Script>
              <Script
                src="https://www.pvuv.ai/f.js"
                data-site={PVUV_SITE_ID}
                data-api="https://in.pvuv.ai"
                strategy="afterInteractive"
              />
            </>
          )}
        <Header locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
