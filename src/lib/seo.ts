import { resume } from '@/content/resume';
import type { Locale } from '@/lib/i18n';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');

export const siteUrl = configuredSiteUrl || 'https://jaeyeong.me';
export const personName = 'Jaeyeong You';
export const personAlternateNames = ['유재영', 'Ted Ryu'] as const;
export const personJobTitle = 'Full-stack Developer';
export const publisherName = 'Ted Ryu';
// Writing bodies are Korean-only; other locales translate just the post header.
export const writingLocale = 'ko' satisfies Locale;

export const openGraphLocaleMap: Record<Locale, string> = {
  ko: 'ko_KR',
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
};

export const personProfiles = [resume.profile.github, resume.profile.linkedin, resume.profile.dio];

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

// GitHub Pages picks Content-Type from the file extension, so image routes end in .png.
export function getOgImage(alt: string, path = '/og.png') {
  return [{ url: absoluteUrl(path), width: 1200, height: 630, type: 'image/png', alt }];
}

export function getAbsoluteOgImageUrl() {
  return absoluteUrl('/og.png');
}

export function getPublisher() {
  return {
    '@type': 'Person',
    name: personName,
    alternateName: [...personAlternateNames],
    url: siteUrl,
    sameAs: personProfiles,
  };
}
