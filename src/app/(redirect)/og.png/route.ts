import { createOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';

export function GET() {
  return createOgImage({
    eyebrow: 'Jaeyeong You · Ted Ryu',
    title: 'Backend engineer',
    summary:
      'Tech lead at Kalron. I have built SaaS and AI orchestration backends.',
    meta: 'AWS · Next.js · NestJS',
    siteName: 'jaeyeong.me',
  });
}
