import type { Metadata } from 'next';
import '@/styles/globals.css';
import { defaultLocale } from '@/lib/i18n';
import { getDictionary } from '@/content/i18n';
import { getOgImage, siteUrl } from '@/lib/seo';

const defaultDict = getDictionary(defaultLocale);
const ogImage = getOgImage('Ted Ryu portfolio preview image');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultDict.meta.title,
  description: defaultDict.meta.description,
  manifest: '/manifest.webmanifest',
  openGraph: { images: ogImage },
  twitter: { card: 'summary_large_image', images: ogImage },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: [{ url: '/favicon-32x32.png', type: 'image/png' }],
  },
};

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
