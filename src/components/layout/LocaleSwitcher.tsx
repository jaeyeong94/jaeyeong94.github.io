'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localeLabels, type Locale, isLocale } from '@/lib/i18n';

function swapLocale(path: string, next: Locale): string {
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = next;
  } else {
    segments.unshift(next);
  }
  return '/' + segments.join('/') + '/';
}

// With two locales a menu is one click too many: link straight to the same page in the other one.
export function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  return (
    <>
      {locales
        .filter((loc) => loc !== currentLocale)
        .map((loc) => (
          <Link key={loc} href={swapLocale(pathname, loc)} lang={loc} hrefLang={loc} className="tool">
            {localeLabels[loc]}
          </Link>
        ))}
    </>
  );
}
