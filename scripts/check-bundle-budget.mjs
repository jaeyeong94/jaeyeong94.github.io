import { gzipSync } from 'node:zlib';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Render-blocking CSS is mostly next/font's @font-face rules (~62 KiB gzip for the three families),
// so a fourth weight or family trips maxCssGzipBytes.
const budgets = [
  // The root page only redirects and loads no fonts; ko/ is the Korean home.
  { route: 'index.html', maxGzipBytes: 190 * 1024, maxCssGzipBytes: 75 * 1024 },
  { route: 'ko/index.html', maxGzipBytes: 205 * 1024, maxCssGzipBytes: 75 * 1024 },
  { route: 'en/index.html', maxGzipBytes: 205 * 1024, maxCssGzipBytes: 75 * 1024 },
  // Detail-page budget. Was en/writing/this-site/, which is not exported while no post is listed.
  { route: 'en/projects/momentir/index.html', maxGzipBytes: 200 * 1024, maxCssGzipBytes: 75 * 1024 },
];

function formatKiB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function readRouteGzipBytes(route, ext) {
  const htmlPath = join(process.cwd(), 'out', route);
  if (!existsSync(htmlPath)) {
    throw new Error(`Exported HTML not found: ${route}. Run "pnpm build" first.`);
  }

  const html = readFileSync(htmlPath, 'utf8');
  const pattern = new RegExp(`(?:src|href)="(/_next/[^"?#]+\\.${ext})"`, 'g');
  const references = [...html.matchAll(pattern)].map((match) => decodeURIComponent(match[1]));
  const uniqueReferences = [...new Set(references)];

  return uniqueReferences.reduce((total, reference) => {
    const filePath = join(process.cwd(), 'out', reference.slice(1));
    return total + gzipSync(readFileSync(filePath)).length;
  }, 0);
}

const failures = [];

for (const budget of budgets) {
  for (const [ext, max] of [
    ['js', budget.maxGzipBytes],
    ['css', budget.maxCssGzipBytes],
  ]) {
    const size = readRouteGzipBytes(budget.route, ext);
    const summary = `${budget.route} ${ext}: ${formatKiB(size)} / budget ${formatKiB(max)}`;
    if (size > max) {
      failures.push(summary);
    } else {
      console.log(`PASS ${summary}`);
    }
  }
}

if (failures.length) {
  console.error('Bundle budget exceeded:');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}
