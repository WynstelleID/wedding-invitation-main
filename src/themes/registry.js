// Themes that replace a section renderer. Each module exports `sections`, e.g. {galeri: () => {...}}.
// Themes that only need CSS are not listed here.
export const themeScripts = {
    editorial: () => import('./editorial/theme.js'),
};
