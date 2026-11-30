import Link from 'next/link';
import type { Metadata } from 'next';
import '@/styles/globals.css';
import { getDictionary } from '@/content/i18n';
import { defaultLocale } from '@/lib/i18n';
import { fontVariables } from '@/lib/fonts';

const dict = getDictionary(defaultLocale);
// The zh and ja pages were removed. GitHub Pages answers their old URLs with this page (status 404),
// so send shared links on to the English page at the same path.
const legacyLocaleRedirect = String.raw`(function(){var p=location.pathname.replace(/^\/(?:zh|ja)(?:\/|$)/,'/en/');if(p!==location.pathname)location.replace(p+location.search+location.hash)})();`;

export const metadata: Metadata = {
  title: dict.common.notFoundTitle,
  description: dict.common.notFoundDescription,
};

export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={fontVariables}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: legacyLocaleRedirect }} />
        <main className="section-frame flex min-h-screen flex-col items-center justify-center gap-4 py-24 text-center">
          <p className="text-[0.8125rem] text-fg-subtle">404</p>
          <h1 className="font-serif text-[1.875rem] font-medium leading-[1.32] tracking-[-0.01em] text-fg">{dict.common.notFoundTitle}</h1>
          <p className="max-w-[38rem] text-fg-muted">{dict.common.notFoundDescription}</p>
          <Link
            href={`/${defaultLocale}/`}
            className="underline underline-offset-4"
          >
            {dict.common.backHome}
          </Link>
        </main>
      </body>
    </html>
  );
}
