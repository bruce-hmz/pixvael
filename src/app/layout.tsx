import type { Metadata } from 'next';
import Script from 'next/script';
import ReactDOM from 'react-dom';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceWorkerRegistration } from '@/components/ServiceWorkerRegistration';

// Google Analytics 4 Measurement ID & PVUV Site ID（前端嵌入，公开非敏感）
const GA_MEASUREMENT_ID = 'G-9J8DN1GE8J';
const PVUV_SITE_ID = 'r8EyQCuc';

export const metadata: Metadata = {
  // 首页(品牌+品类)与内页(关键词+站名)的分工:首页潜在用户搜的是品牌/品类,
  // title 站名在前;内页继续用 template '%s | Pixvael' 打具体关键词
  title: {
    default: 'Pixvael — Free Online Pixel Art Tools',
    template: '%s | Pixvael',
  },
  description:
    'Free online pixel art tools by Pixvael: convert any image, photo, JPG or PNG into pixel art or Minecraft blocks in your browser — no signup, no upload.',
  metadataBase: new URL('https://pixvael.com'),
  openGraph: {
    title: 'Pixvael — Free Online Pixel Art Tools',
    description:
      'Convert any image, photo, JPG or PNG into pixel art, and rebuild photos as Minecraft pixel art. Free, in-browser, no signup.',
    url: 'https://pixvael.com',
    siteName: 'Pixvael',
    type: 'website',
    images: [{ url: '/hero-portrait-v2.jpg', width: 1600, height: 900 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pixvael — Free Online Pixel Art Tools',
    description:
      'Convert any image, photo, JPG or PNG into pixel art, and rebuild photos as Minecraft pixel art. Free, in-browser, no signup.',
    images: ['/hero-portrait-v2.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 预加载首屏字体:否则字体请求要等 CSS 下载+解析完(@font-face)才发起,
  // 处于 HTML→CSS→字体 串行链上(低速 4G 手机端关键路径约 750ms)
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
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        {/* 预览部署设 NEXT_PUBLIC_DISABLE_ANALYTICS=1,不往正式 GA 里写数据 */}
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
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
