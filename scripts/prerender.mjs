import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pages } from '../src/pages.js';
import { getHead } from '../src/seo.js';

const root = process.cwd();
// Read .env for local builds; real shell/Cloudflare environment variables take precedence.
try {
  const envText = await readFile(path.join(root, '.env'), 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^['\"]|['\"]$/g, '');
  }
} catch {}
const outDir = path.join(root, 'dist');
const siteUrl = (process.env.SITE_URL || process.env.CF_PAGES_URL || 'https://unified-gallery-website.kartikurkude701.workers.dev').replace(/\/$/, '');
const webAnalyticsToken = (process.env.CF_WEB_ANALYTICS_TOKEN || '').trim();
const analyticsTag = webAnalyticsToken
  ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: webAnalyticsToken }).replaceAll("'", '&#39;')}'></script>`
  : '';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  let template = await readFile(path.join(outDir, 'index.html'), 'utf8');
  const renderPage = async (page) => {
    const html = template
      .replace('<!--SEO_HEAD-->', getHead(page, siteUrl))
      .replace('<!--APP_HTML-->', render(page.path))
      .replace('<!--WEB_ANALYTICS-->', analyticsTag);
    const target = page.path === '/' ? path.join(outDir, 'index.html') : path.join(outDir, page.path, 'index.html');
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');
  };
  for (const page of pages) await renderPage(page);
  const notFound = { path:'/404/', title:'Page not found | Unified Gallery', description:'The requested Unified Gallery page could not be found.' };
  const notFoundHtml = template
    .replace('<!--SEO_HEAD-->', getHead(null, siteUrl))
    .replace('<!--APP_HTML-->', render('/404/'))
    .replace('<!--WEB_ANALYTICS-->', analyticsTag);
  await writeFile(path.join(outDir, '404.html'), notFoundHtml, 'utf8');

  const xmlEscape = (s) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
  const urls = pages.map(p => `  <url><loc>${xmlEscape(siteUrl + p.path)}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(path.join(outDir,'sitemap.xml'),sitemap,'utf8');
  const imageFiles = ['/media/unified-gallery-social-card.png','/media/unified-gallery-logo-512.png','/media/unified-gallery-logo-192.png','/media/unified-gallery-library.svg','/media/ai-photo-search.svg','/media/smart-photo-albums.svg','/media/screenshots/app-gallery.webp','/media/screenshots/app-albums.webp','/media/screenshots/app-cloud-hub.webp','/media/screenshots/app-navigation-accounts.webp','/media/screenshots/app-files.webp'];
  const imageTags = imageFiles.map(src => `    <image:image><image:loc>${xmlEscape(siteUrl + src)}</image:loc></image:image>`).join('\n');
  const imageEntries = `  <url><loc>${xmlEscape(siteUrl + '/')}</loc>\n${imageTags}\n  </url>`;
  await writeFile(path.join(outDir,'image-sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${imageEntries}\n</urlset>\n`,'utf8');
  await writeFile(path.join(outDir,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${siteUrl}/sitemap.xml\nSitemap: ${siteUrl}/image-sitemap.xml\n`,'utf8');
  console.log(`Prerendered ${pages.length} routes for ${siteUrl}`);
  if (!process.env.SITE_URL && !process.env.CF_PAGES_URL) console.warn('SITE_URL is not set. Using the default unified-gallery-website.kartikurkude701.workers.dev URL; set SITE_URL to your real custom domain when connecting one.');
} finally { await server.close(); }
