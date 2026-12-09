# Unified Gallery blank-page and app-icon patch

## What this patch fixes
- Removes the JavaScript scroll-reveal behavior that could leave the page content at `opacity: 0` when the reveal observer did not fire.
- Keeps the existing visual design, navigation interactions, hover effects and CSS page transitions.
- Sets the browser favicon and Apple touch icon to the Unified Gallery app mark.
- Configures 192x192 and 512x512 icons in the web app manifest.

## Apply
1. Back up your current project folder.
2. Extract this ZIP into a new folder, or copy/overwrite the files from this ZIP into your current project.
3. Keep your `.env` file if you already created one.
4. In PowerShell, from the project root run:

```powershell
npm install
$env:SITE_URL = "https://your-project.pages.dev"
npm run build
npm run check
npm run preview
```

5. Open `http://localhost:4173/` and hard-refresh with `Ctrl+F5`.

## Where to put your own app icon later
Replace these files, keeping the exact names and dimensions:
- `public/media/unified-gallery-logo-192.png` — 192 x 192 PNG
- `public/media/unified-gallery-logo-512.png` — 512 x 512 PNG

The browser tab favicon is `public/favicon.png`. The supplied official blue-and-white app icon has been installed in all three PNG sizes.
For best results use a square PNG with a solid background and the logo centered with safe padding.
After replacing the icons, rebuild the site.

## Android app icon versus website icon
These files control the website favicon, Apple touch icon and installable website/PWA icon. They do not change the Android app icon inside your published Google Play app. That is managed in the Android project's launcher icon resources and Play Console listing assets.
