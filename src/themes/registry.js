// Every theme name, in the order the dashboard lists them. "classic" has no folder; the rest live in src/themes/<name>.
export const themeNames = ['classic', 'batik', 'islamic', 'peranakan', 'deco', 'regency', 'botanical', 'editorial', 'minimal', 'filmstrip', 'coquette'];

// Themes that replace a section renderer. Each module exports `sections`, e.g. {galeri: () => {...}}.
// Themes that only need CSS are not listed here.
export const themeScripts = {
    editorial: () => import('./_shared/gallery-all.js'),
    filmstrip: () => import('./_shared/gallery-all.js'),
};
