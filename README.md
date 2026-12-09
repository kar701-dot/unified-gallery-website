# Unified Gallery — SEO-ready website

A static-generated React + Vite marketing website for Unified Gallery (Android). Visual direction: warm ivory, charcoal, muted sage/forest green, editorial typography and restrained motion. No purple, neon or generic AI-dashboard styling.

## What is included

- 26 individual prerendered routes with unique titles, descriptions, canonical URLs, Open Graph and Twitter metadata.
- Server-rendered HTML snapshots for every route so essential content is present without waiting for client-side JavaScript.
- Organization, WebSite, WebPage and BreadcrumbList JSON-LD where appropriate. No fake ratings, reviews, pricing or unsupported FAQ rich-result markup.
- XML sitemap, image sitemap, robots.txt and a 404 page generated at build time.
- Descriptive image filenames and alt text, responsive layout, reduced-motion support and basic security/cache headers.
- Dedicated pages for features, all four supported cloud providers, comparison intent and original practical guides.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
```

## Build and check prerendered SEO

```bash
# Set this to your canonical URL when you have a domain.
# On Cloudflare Pages, CF_PAGES_URL is used as a fallback if SITE_URL is not set.
SITE_URL=https://your-domain.example npm run build
npm run check
npm run preview
```

On Windows PowerShell:

```powershell
$env:SITE_URL="https://your-domain.example"
npm run build
npm run check
npm run preview
```

The build script uses Vite SSR to render every route to static HTML, then writes sitemap.xml, image-sitemap.xml and robots.txt into `dist/`.

## Deploy on Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, create a Pages project and connect the Git repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Set the environment variable `SITE_URL` to your canonical public URL (initially use the assigned `https://<project>.pages.dev`; later change it to your custom domain).
7. Deploy and check `/sitemap.xml`, `/image-sitemap.xml`, `/robots.txt` and several nested pages directly.

For Pages preview builds, `CF_PAGES_URL` is used as a fallback. Set `SITE_URL` explicitly on Production to avoid using a preview hostname as the canonical domain.

## Important before launch

- Choose a domain and set `SITE_URL` to it before the production build.
- Confirm the Play Store listing's website field points to the new canonical homepage once deployed.
- Review every statement against the latest production app. The four supported providers are pCloud, Dropbox, Microsoft OneDrive and Box. The app is currently Android-only.
- OCR/text recognition is included based on the product owner's confirmation; make sure it remains enabled in the public release before promoting it.
- The current site links to the privacy policy already associated with the Play listing: `https://kar701-dot.github.io/UnifiedGallery/privacy.html`. Review this policy to ensure it matches the current app and site.
- Add a terms page only after the actual terms are finalized. Do not publish guessed legal terms.
- The SVG feature illustrations are labelled as illustrative concepts, not genuine app screenshots. Replace or supplement them with real Play Store screenshots / in-app captures when available.
- Confirm the support email address in `src/seo.js` before publication.
- Verify all links, accessibility and mobile layouts after deployment.

## Google indexing checklist

1. Verify the domain in Google Search Console.
2. Submit `/sitemap.xml` (and optionally `/image-sitemap.xml`).
3. Inspect the homepage and representative feature/integration URLs.
4. Test JSON-LD with Google's Rich Results Test and Schema.org Validator. Structured data does not guarantee rich results.
5. Test mobile usability and Core Web Vitals using PageSpeed Insights after the live site has real traffic.
6. Add original screenshots and tutorials over time. Do not publish thin near-duplicate cloud pages or keyword-stuffed text.

## Routes

Home; Features; Cloud Photo Gallery; Cloud Integrations hub; AI Photo Search; Smart Albums; Duplicate Photo Cleaner; Face Recognition; OCR & Text Recognition; Offline Gallery; Cloud Transfer & Sync; Cloud Storage Insights; Android Photo Organizer; Google Photos Alternative; pCloud; Dropbox; OneDrive; Box; Guides index and four how-to pages; About; FAQ; Contact.

## Visual polish update

- Added a photo-led editorial gallery strip to the homepage using lazy-loaded Unsplash CDN photography. Replace these illustrative images with approved, optimized product imagery or self-hosted WebP/AVIF files before launch if you prefer not to depend on a third-party image CDN.
- Added subtle scroll-reveal animations to page sections and cards.
- Added header-link underline/active states, animated mobile navigation, button hover/press feedback and progressive cross-document page transitions in supported browsers.
- All decorative motion respects `prefers-reduced-motion`.
- The existing SVG product illustrations remain in `public/media/`.

## Update an existing local copy

Extract the latest ZIP over the existing project folder, allowing files to be replaced. Keep your local `.env` file and `node_modules` directory. Then run:

```bash
npm run build
npm run check
npm run preview
```

## Real app screenshots

The project includes optimized WebP screenshots captured from the Unified Gallery Android app:
- `public/media/screenshots/app-gallery.webp`
- `public/media/screenshots/app-albums.webp`
- `public/media/screenshots/app-cloud-hub.webp`
- `public/media/screenshots/app-navigation-accounts.webp`
- `public/media/screenshots/app-files.webp`

These are used in the homepage hero, feature cards, cloud hub section and relevant feature-page previews. Replace them only with updated genuine app captures, keeping the filenames or updating the component references and image sitemap.
