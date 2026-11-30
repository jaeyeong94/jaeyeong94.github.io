import type { MetadataRoute } from 'next';
import { getDictionary } from '@/content/i18n';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ted Ryu · Portfolio',
    short_name: 'Ted Ryu',
    description: getDictionary('en').meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f4ee',
    theme_color: '#f7f4ee',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
