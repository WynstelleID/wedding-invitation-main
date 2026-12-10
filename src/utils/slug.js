import {getQueryParameter} from "./helper.js";

// Client slug from the dashboard: /raden-dhanika?to=Budi (or ?id=raden-dhanika when there is no rewrite, e.g. local).
// Undefined means the page uses src/assets/data/data.js.
const PAGE_NAMES = ['index', 'invitation', 'checkin'];

export const getSlug = () => {
    const slug = getQueryParameter('id') || location.pathname.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
    return PAGE_NAMES.includes(slug) ? undefined : slug;
};
