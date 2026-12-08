// Themes that replace a section renderer. Each module exports `sections`, e.g. {galeri: () => {...}}.
// Themes that only need CSS are not listed here.
export const themeScripts = {
    editorial: () => import('./_shared/gallery-all.js'),
    filmstrip: () => import('./_shared/gallery-all.js'),
};
