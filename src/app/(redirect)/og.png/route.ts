import { createHomeOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';

// The root URL only redirects; its card (and JSON-LD image) is the English home card.
export function GET() {
  return createHomeOgImage('en');
}
