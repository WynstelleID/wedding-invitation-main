import {data} from "../../assets/data/data.js";

// Desktop photo panel next to the invitation column: first gallery photo, couple names and the wedding date.
const panel = () => {
    const {bride: {L, P, couple}, time: {marriage: {day, date, month, year}}, galeri = []} = data;
    const aside = document.createElement('aside');
    aside.className = 'cover-panel';
    aside.setAttribute('aria-hidden', 'true');
    aside.style.backgroundImage = `url("${galeri[0]?.image ?? couple}")`;
    aside.innerHTML = `
        <h2>The Wedding Of</h2>
        <p>${L.name.split(' ')[0]} &<br>${P.name.split(' ')[0]}</p>
        <p>${day}, ${date} ${month} ${year}</p>`;
    document.body.append(aside);
};

export const sections = {panel};
