import { pages } from './pages.js';
export const SITE_NAME = 'Unified Gallery';
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.pranav.onedrivephotos';
export const PRIVACY_URL = 'https://kar701-dot.github.io/UnifiedGallery/privacy.html';
export const SUPPORT_EMAIL = 'Kartikurkude701@gmail.com';
export function normalizePath(path) {
  if (!path || path === '/') return '/';
  const clean = path.split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}
export function getPage(path) {
  const normalized = normalizePath(path);
  return pages.find((page) => page.path === normalized) || null;
}
export function absoluteUrl(siteUrl, path = '/') {
  return `${siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}
export function getHead(page, siteUrl) {
  const canonical = page ? absoluteUrl(siteUrl, page.path) : absoluteUrl(siteUrl, '/404.html');
  const title = page?.title || 'Page not found | Unified Gallery';
  const description = page?.description || 'Explore Unified Gallery, a multi-cloud photo gallery and manager for Android.';
  const image = absoluteUrl(siteUrl, '/media/unified-gallery-social-card.png');
  const robots = page ? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' : 'noindex,follow';
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(page ? [`<link rel="canonical" href="${escapeHtml(canonical)}" />`] : []),
    `<meta property="og:site_name" content="Unified Gallery" />`,
    `<meta property="og:type" content="${page?.kind === 'article' ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Unified Gallery — one Android gallery for local and supported cloud photos" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ];
  const schemas = buildSchemas(page || { path:'/404/', title, description }, siteUrl);
  tags.push(`<script type="application/ld+json">${JSON.stringify(schemas).replace(/</g,'\\u003c')}</script>`);
  return tags.join('\n');
}
function buildSchemas(page, siteUrl) {
  const orgId = `${siteUrl.replace(/\/$/, '')}/#organization`;
  const websiteId = `${siteUrl.replace(/\/$/, '')}/#website`;
  const nodes = [
    { '@type':'Organization', '@id':orgId, name:'Unified Stack', brand:{'@type':'Brand',name:'Unified Gallery'}, url:siteUrl, logo:absoluteUrl(siteUrl,'/media/unified-gallery-logo-512.png'), email:SUPPORT_EMAIL },
    { '@type':'WebSite', '@id':websiteId, url:siteUrl, name:'Unified Gallery', publisher:{'@id':orgId}, inLanguage:'en' },
    { '@type':'WebPage', '@id':`${absoluteUrl(siteUrl,page.path)}#webpage`, url:absoluteUrl(siteUrl,page.path), name:page.title, description:page.description, isPartOf:{'@id':websiteId}, inLanguage:'en' }
  ];
  const pageLabel = (page.h1 || 'Page not found').replace(/\n/g,' ').replace(/\.$/,'');
  const crumbs = page.path === '/' ? [{name:'Home',path:'/'}] : [{name:'Home',path:'/'},{name:pageLabel,path:page.path}];
  nodes.push({'@type':'BreadcrumbList',itemListElement:crumbs.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:absoluteUrl(siteUrl,item.path)}))});
  return {'@context':'https://schema.org','@graph':nodes};
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
