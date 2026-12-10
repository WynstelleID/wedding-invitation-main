import {data} from "../assets/data/data.js";

// Optional sections. Each one is removed when the invitation has no data for it.
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const section = (name) => document.querySelector(`.${name}.extra`);

const youtubeId = (url = '') => url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];

const story = () => {
    const items = data.story ?? [];
    if (!items.length) return section('story').remove();
    section('story').querySelector('ol').innerHTML = items.map(({date, title, text}) => `
        <li data-aos="fade-up" data-aos-duration="1000">
            <span>${escapeHtml(date)}</span>
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(text)}</p>
        </li>`).join('');
};

const rundown = () => {
    const items = data.rundown ?? [];
    if (!items.length) return section('rundown').remove();
    section('rundown').querySelector('ol').innerHTML = items.map(({time, title, text}) => `
        <li data-aos="fade-up" data-aos-duration="1000">
            <time>${escapeHtml(time)}</time>
            <div>
                <h3>${escapeHtml(title)}</h3>
                ${text ? `<p>${escapeHtml(text)}</p>` : ''}
            </div>
        </li>`).join('');
};

const stream = () => {
    const {url, text} = data.stream ?? {};
    if (!url) return section('stream').remove();
    section('stream').querySelector('p').textContent = text || 'Bagi yang berhalangan hadir, saksikan acara kami secara langsung melalui tautan berikut.';
    section('stream').querySelector('a').href = url;
};

const video = () => {
    const id = youtubeId(data.video);
    if (!id) return section('video').remove();
    section('video').querySelector('.video-frame').innerHTML =
        `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Video" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
};

const cohosts = () => {
    const names = data.coHosts ?? [];
    if (!names.length) return section('cohosts').remove();
    section('cohosts').querySelector('ul').innerHTML = names.map((name) => `<li>${escapeHtml(name)}</li>`).join('');
};

const mapEmbed = () => {
    const address = data.time?.address;
    const container = document.querySelector('.time .map-embed');
    if (!address || data.mapEmbed === false) return container.remove();
    container.innerHTML = `<iframe src="https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed" title="Peta lokasi acara" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    container.hidden = false;
};

const giftAddress = () => {
    const {name, phone, address} = data.giftAddress ?? {};
    const aside = document.querySelector('.gift-address');
    if (!address) return aside.remove();
    const text = [name, phone, address].filter(Boolean).join('\n');
    aside.querySelector('p').innerText = text;
    aside.hidden = false;
    const button = aside.querySelector('button');
    button.addEventListener('click', async () => {
        await navigator.clipboard.writeText(text).catch(() => null);
        button.textContent = 'Berhasil menyalin';
        setTimeout(() => button.textContent = 'Salin Alamat', 2000);
    });
};

export const extras = () => [story, rundown, stream, video, cohosts, mapEmbed, giftAddress].forEach((render) => render());
