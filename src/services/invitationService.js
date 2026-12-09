import {supabaseConfig} from "../assets/data/supabase.js";

// Returns the client's invitation data (same shape as data.js), or null if the slug does not exist.
export const loadInvitation = async (slug) => {
    const {url, anonKey} = supabaseConfig;
    const response = await fetch(`${url}/rest/v1/rpc/get_invitation`, {
        method: 'POST',
        headers: {apikey: anonKey, 'Content-Type': 'application/json'},
        body: JSON.stringify({p_slug: slug}),
    });
    return response.ok ? response.json() : null;
};
