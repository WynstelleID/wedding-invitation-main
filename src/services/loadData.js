import {data} from "../assets/data/data.js";
import {demo} from "../assets/data/demo.js";
import {site} from "../assets/data/site.js";
import {loadInvitation} from "./invitationService.js";
import {getSlug} from "../utils/slug.js";

// Fills `data` for the current URL: the built-in demo, a client from Supabase, or data.js when there is no slug.
// Returns false when the slug does not exist.
export const loadData = async () => {
    const slug = getSlug();
    if (slug === site.demoSlug) return Object.assign(data, demo);
    if (!slug) return data;
    const invitation = await loadInvitation(slug).catch(() => null);
    return invitation ? Object.assign(data, invitation) : false;
};
