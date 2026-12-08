import {home} from "./js/home.js";
import {bride} from "./js/bride.js";
import {time} from "./js/time.js";
import {galeri} from "./js/galeri.js";
import {wishas} from "./js/wishas.js";
import {navbar} from "./js/navbar.js";
import {welcome} from "./js/welcome.js";
import {data} from "./assets/data/data.js";
import {getQueryParameter} from "./utils/helper.js";

// ?theme= overrides data.theme so one deploy can demo every template.
// The page stays hidden (see global.css) until the theme stylesheet has loaded.
const theme = getQueryParameter('theme') || data.theme || 'classic';
const showTheme = () => document.documentElement.dataset.theme = theme;

if (theme === 'classic') {
    showTheme();
} else {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `src/themes/${theme}/theme.css`;
    link.onload = link.onerror = showTheme;
    document.head.append(link);
}

// load content
document.addEventListener('DOMContentLoaded', () => {
    AOS.init();

    welcome();
    navbar();
    home();
    bride()
    time();
    galeri();
    wishas();
});