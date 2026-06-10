// Generates public/sitemap.xml from the canonical route list in seo.js.
// Every content page is listed once per language with two-way hreflang
// alternates so Google indexes the English and Arabic URLs correctly.
//
// Run standalone: `node scripts/sitemap.js`. Also invoked by prerender.js.

import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { CONTENT_ROUTES, urlFor } from './seo.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

// Last-modified date for the sitemap. Bump when content changes meaningfully.
const LASTMOD = '2026-06-10';

// Per-route crawl hints.
const HINTS = {
  '/': { changefreq: 'weekly', priority: '1.0' },
  '/services': { changefreq: 'monthly', priority: '0.9' },
  '/portfolio': { changefreq: 'weekly', priority: '0.8' },
  '/blog': { changefreq: 'weekly', priority: '0.8' },
  '/about': { changefreq: 'monthly', priority: '0.8' },
  '/contact': { changefreq: 'monthly', priority: '0.8' },
  '/start': { changefreq: 'monthly', priority: '0.7' },
  '/refund-policy': { changefreq: 'yearly', priority: '0.3' },
  '/terms': { changefreq: 'yearly', priority: '0.3' },
};
const blogHint = { changefreq: 'monthly', priority: '0.7' };

const altLinks = (bare) =>
  [
    `    <xhtml:link rel="alternate" hreflang="en" href="${urlFor(bare, 'en')}"/>`,
    `    <xhtml:link rel="alternate" hreflang="ar" href="${urlFor(bare, 'ar')}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(bare, 'en')}"/>`,
  ].join('\n');

const urlBlock = (bare, lang) => {
  const hint = HINTS[bare] || blogHint;
  return [
    '  <url>',
    `    <loc>${urlFor(bare, lang)}</loc>`,
    altLinks(bare),
    `    <lastmod>${LASTMOD}</lastmod>`,
    `    <changefreq>${hint.changefreq}</changefreq>`,
    `    <priority>${hint.priority}</priority>`,
    '  </url>',
  ].join('\n');
};

export function generateSitemap() {
  const blocks = [];
  for (const bare of CONTENT_ROUTES) blocks.push(urlBlock(bare, 'en'));
  for (const bare of CONTENT_ROUTES) blocks.push(urlBlock(bare, 'ar'));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${blocks.join('\n')}
</urlset>
`;
  const out = join(projectRoot, 'public', 'sitemap.xml');
  writeFileSync(out, xml, 'utf-8');
  console.log(`Sitemap written: ${out} (${CONTENT_ROUTES.length * 2} URLs)`);
  return out;
}

// Run directly?
if (import.meta.url === `file://${process.argv[1]}`) {
  generateSitemap();
}
