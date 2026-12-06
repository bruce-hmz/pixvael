import type { Metadata } from 'next';
import { DocumentShell } from '@/components/layout/DocumentShell';

export const metadata: Metadata = {
  title: {
    default: 'Image to Pixel Art — Free Pixel Art Converter | Pixvael',
    template: '%s | Pixvael',
  },
  description:
    'Convert any image, photo, JPG, PNG, or WebP to pixel art without AI. Free image pixelator, pixel generator & Minecraft block tool — no signup, no watermark.',
  metadataBase: new URL('https://pixvael.com'),
  openGraph: {
    title: 'Image to Pixel Art — Free Pixel Art Converter | Pixvael',
    description:
      'Turn any image or photo into crisp pixel art or Minecraft blocks in your browser. Free online pixelator with palettes, dithering, and watermark-free PNG export.',
    url: 'https://pixvael.com',
    siteName: 'Pixvael',
    type: 'website',
    images: [{ url: '/hero-portrait-v2.jpg', width: 1600, height: 900 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image to Pixel Art — Free Pixel Art Converter | Pixvael',
    description:
      'Turn any image or photo into crisp pixel art or Minecraft blocks in your browser. Free, local, no signup, no watermark.',
    images: ['/hero-portrait-v2.jpg'],
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}
