import {site} from "../assets/data/site.js";

const themes = [
    {name: 'batik', title: 'Batik Nusantara', category: 'Budaya', text: 'Sogan, marun dan emas dengan motif kawung dan gunungan.'},
    {name: 'islamic', title: 'Islamic Geometric', category: 'Budaya', text: 'Hijau zamrud dan emas, bintang delapan dan lengkung masjid.'},
    {name: 'peranakan', title: 'Peranakan', category: 'Budaya', text: 'Merah dan emas, 囍, lampion dan pintu bulan.'},
    {name: 'encim', title: 'Kebaya Encim', category: 'Budaya', text: 'Ubin Peranakan pastel, bunga lukis, payung dan burung kolibri.'},
    {name: 'minang', title: 'Minang Songket', category: 'Budaya', text: 'Merah, hitam dan emas dengan atap gonjong dan pucuak rabuang.'},
    {name: 'bali', title: 'Bali Tropis', category: 'Budaya', text: 'Kayu jati dan terakota, bunga kamboja dan candi bentar.'},
    {name: 'deco', title: 'Art Deco', category: 'Elegan', text: 'Hitam dan emas ala Gatsby dengan bingkai bertingkat.'},
    {name: 'regency', title: 'Regency', category: 'Elegan', text: 'Biru pastel, surat dengan segel lilin dan potret cameo.'},
    {name: 'classic', title: 'Classic', category: 'Elegan', text: 'Hitam putih sederhana dengan aksen hati.'},
    {name: 'celestial', title: 'Celestial', category: 'Elegan', text: 'Langit malam, bintang, fase bulan dan rasi emas.'},
    {name: 'botanical', title: 'Botanical', category: 'Alam', text: 'Hijau sage dan blush dengan daun dan rangkaian bunga.'},
    {name: 'watercolor', title: 'Watercolor Floral', category: 'Alam', text: 'Sapuan cat air lembut dengan bunga pastel.'},
    {name: 'mediterranean', title: 'Mediterranean', category: 'Alam', text: 'Ubin biru, lemon dan lengkung putih ala Italia.'},
    {name: 'ocean', title: 'Coastal Breeze', category: 'Alam', text: 'Biru laut, pasir, ombak dan kerang.'},
    {name: 'rustic', title: 'Rustic Kraft', category: 'Alam', text: 'Kertas kraft, kayu, tali goni dan foto polaroid.'},
    {name: 'editorial', title: 'Editorial', category: 'Modern', text: 'Gaya majalah hitam putih dengan galeri polaroid.'},
    {name: 'minimal', title: 'Minimal Luxury', category: 'Modern', text: 'Pasir dan arang, huruf tipis, banyak ruang kosong.'},
    {name: 'filmstrip', title: 'Film Strip', category: 'Modern', text: 'Bioskop dengan lampu marquee dan tiket acara.'},
    {name: 'coquette', title: 'Coquette', category: 'Ceria', text: 'Gingham pink, pita dan mutiara.'},
    {name: 'doodle', title: 'Doodle Love', category: 'Ceria', text: 'Krem dan marun dengan gambar garis tangan dan foto polaroid.'},
    {name: 'arcade', title: 'Retro Arcade', category: 'Ceria', text: 'Piksel neon, garis scan dan tombol press start.'},
];

const whatsappLink = (message) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
const demoLink = (theme) => `/${site.demoSlug}?to=${encodeURIComponent(site.demoGuest)}&theme=${theme}`;

document.querySelectorAll('[data-brand]').forEach((element) => element.textContent = site.brand);
document.title = `${site.brand} · Undangan Pernikahan Digital`;

document.querySelectorAll('[data-order]').forEach((button) => {
    if (!site.whatsapp) return button.remove();
    button.href = whatsappLink(`Halo ${site.brand}, saya ingin memesan undangan pernikahan digital.`);
    button.target = '_blank';
    button.rel = 'noopener';
});

const grid = document.querySelector('.theme-grid');
grid.innerHTML = themes.map(({name, title, category, text}) => `
    <li data-category="${category}">
        <a href="${demoLink(name)}" target="_blank" rel="noopener" class="theme-card">
            <img src="/src/assets/images/themes/${name}.jpg" alt="Contoh tema ${title}" loading="lazy" width="540" height="1140" />
            <span class="tag">${category}</span>
            <h3>${title}</h3>
            <p>${text}</p>
            <span class="link">Lihat contoh <i class="bx bx-right-arrow-alt"></i></span>
        </a>
        ${site.whatsapp ? `<a href="${whatsappLink(`Halo ${site.brand}, saya ingin memesan undangan dengan tema ${title}.`)}" target="_blank" rel="noopener" class="order">Pesan tema ini</a>` : ''}
    </li>`).join('');

const categories = ['Semua', ...new Set(themes.map(({category}) => category))];
const filters = document.querySelector('.filters');
filters.innerHTML = categories.map((category, index) => `<button type="button" aria-pressed="${index === 0}">${category}</button>`).join('');
filters.addEventListener('click', ({target}) => {
    if (target.tagName !== 'BUTTON') return;
    filters.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', button === target));
    grid.querySelectorAll('li').forEach((item) => item.hidden = target.textContent !== 'Semua' && item.dataset.category !== target.textContent);
});
