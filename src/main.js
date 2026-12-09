import {home} from "./js/home.js";
import {bride} from "./js/bride.js";
import {time} from "./js/time.js";
import {galeri} from "./js/galeri.js";
import {wishas} from "./js/wishas.js";
import {navbar} from "./js/navbar.js";
import {welcome} from "./js/welcome.js";
import {greeting} from "./js/greeting.js";
import {data} from "./assets/data/data.js";
import {getQueryParameter} from "./utils/helper.js";
import {themeScripts} from "./themes/registry.js";
import {loadInvitation} from "./services/invitationService.js";
import {site} from "./assets/data/site.js";
import {demo} from "./assets/data/demo.js";

// Client slug from the dashboard: /raden-dhanika?to=Budi (or ?id=raden-dhanika when there is no rewrite, e.g. local).
// Without a slug the page uses src/assets/data/data.js as before.
const PAGE_NAMES = ['index', 'invitation'];
const getSlug = () => {
    const slug = getQueryParameter('id') || location.pathname.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
    return PAGE_NAMES.includes(slug) ? undefined : slug;
};

// The page stays hidden (see global.css) until the theme stylesheet has loaded.
const applyTheme = (theme) => new Promise((resolve) => {
    const showTheme = () => resolve(document.documentElement.dataset.theme = theme);
    if (theme === 'classic') return showTheme();

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/src/themes/${theme}/theme.css`;
    link.onload = link.onerror = showTheme;
    document.head.append(link);
});

const showNotFound = () => {
    const welcomeElement = document.querySelector('.welcome');
    welcomeElement.querySelector('p').innerHTML = `Mohon maaf, undangan tidak ditemukan<br><span>Silakan hubungi mempelai</span>`;
    welcomeElement.querySelector('button').remove();
    welcomeElement.classList.add('active');
    document.documentElement.dataset.theme = 'classic';
};

const start = async () => {
    const slug = getSlug();
    if (slug === site.demoSlug) {
        Object.assign(data, demo);
    } else if (slug) {
        const invitation = await loadInvitation(slug).catch(() => null);
        if (!invitation) return showNotFound();
        Object.assign(data, invitation);
    }

    // ?theme= overrides data.theme so one deploy can demo every template.
    const theme = await applyTheme(getQueryParameter('theme') || data.theme || 'classic');
    AOS.init();

    const {sections = {}} = await (themeScripts[theme]?.() ?? {});
    const render = {greeting, welcome, navbar, home, bride, time, galeri, wishas, ...sections};
    Object.values(render).forEach((section) => section());
};

// Module scripts run after the HTML is parsed, so the DOM is ready here.
start();
