import { createOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';

export function GET() {
  return createOgImage({
    eyebrow: 'Jaeyeong You · Ted Ryu',
    title: 'Backend engineer',
    summary:
      'Former tech lead on the FLFI fintech platform. I have built SaaS and AI orchestration backends.',
    meta: 'AWS · Kubernetes · Next.js · NestJS',
    siteName: 'jaeyeong.me',
  });
}
