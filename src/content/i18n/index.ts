import type { Locale } from '@/lib/i18n';
import ko from './ko';
import en from './en';

const dicts = { ko, en } as const;

export function getDictionary(locale: Locale) {
  return dicts[locale];
}

export type { Dictionary } from './ko';
