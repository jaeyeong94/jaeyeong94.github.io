import type { Locale } from './i18n';
import type { DateString } from '@/content/resume';

// BUILD_TIME is inlined into server and client bundles by next.config.ts, so SSR and hydration
// read the same month. Taken from the UTC ISO string so every visitor time zone agrees too.
export const BUILD_MONTH = (process.env.BUILD_TIME || new Date().toISOString()).slice(0, 7) as DateString;

export function formatDuration(
  months: number,
  locale: Locale,
  yearLabel: string,
  monthLabel: string,
): string {
  const years = Math.floor(months / 12);
  const m = months % 12;
  if (locale === 'ko') {
    const parts: string[] = [];
    if (years > 0) parts.push(`${years}${yearLabel}`);
    if (m > 0 || years === 0) parts.push(`${m}${monthLabel}`);
    return parts.join(' ');
  }
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${yearLabel}`);
  if (m > 0 || years === 0) parts.push(`${m} ${monthLabel}`);
  return parts.join(' ');
}
