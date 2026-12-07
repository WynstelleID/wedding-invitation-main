import {data} from "../assets/data/data.js";

// Apps Script returns the guest's name as written in the "guests" sheet, or null if not invited.
export const findGuest = async (name) => {
    const response = await fetch(`${data.api}?to=${encodeURIComponent(name)}`);
    const {guest} = await response.json();
    return guest;
};
