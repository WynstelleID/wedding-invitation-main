import {data} from "../assets/data/data.js";
import {loadData} from "../services/loadData.js";
import {getSlug} from "../utils/slug.js";
import {getQueryParameter} from "../utils/helper.js";

const $ = (selector) => document.querySelector(selector);
const pinKey = `checkin-pin:${getSlug() ?? 'default'}`;
const pinForm = $('#pin-form');
const manualForm = $('#manual-form');

const showResult = (kind, title, text = '') => {
    const result = $('#result');
    const icon = {ok: 'bx-check-circle', already: 'bx-time-five', fail: 'bx-x-circle', wait: 'bx-loader-alt bx-spin'}[kind];
    result.className = `card result ${kind}`;
    result.querySelector('i').className = `bx ${icon}`;
    result.querySelector('h2').textContent = title;
    result.querySelector('p').textContent = text;
    result.hidden = false;
};

const checkIn = async (guest) => {
    showResult('wait', guest, 'Memeriksa...');
    if (data.demo) return showResult('ok', `Selamat datang, ${guest}`, 'Mode demo: data tidak disimpan.');

    const pin = localStorage.getItem(pinKey);
    try {
        const response = await fetch(`${data.api}?checkin=${encodeURIComponent(guest)}&pin=${encodeURIComponent(pin)}`);
        const body = await response.json();
        if (body.status === 401) {
            localStorage.removeItem(pinKey);
            showForms();
            return showResult('fail', 'PIN salah', 'Masukkan PIN lagi, lalu scan ulang.');
        }
        if (body.status === 404) return showResult('fail', 'Tidak terdaftar', `"${guest}" tidak ada di daftar tamu.`);
        if (body.status !== 200) return showResult('fail', 'Gagal', body.message ?? 'Coba lagi.');
        if (!('checkedInAt' in body)) return showResult('fail', 'Apps Script belum diperbarui', 'Tambahkan kode check-in dari README ke Apps Script klien.');
        if (body.already) return showResult('already', body.guest, `Sudah check-in pukul ${body.checkedInAt}.`);
        showResult('ok', `Selamat datang, ${body.guest}`, `Check-in pukul ${body.checkedInAt}.`);
    } catch {
        showResult('fail', 'Tidak bisa terhubung', 'Periksa internet lalu coba lagi.');
    }
};

const showForms = () => {
    const hasPin = data.demo || localStorage.getItem(pinKey);
    pinForm.hidden = Boolean(hasPin);
    manualForm.hidden = !hasPin;
};

pinForm.addEventListener('submit', (event) => {
    event.preventDefault();
    localStorage.setItem(pinKey, pinForm.pin.value.trim());
    pinForm.reset();
    showForms();
    const guest = getQueryParameter('guest');
    if (guest) checkIn(guest);
});

manualForm.addEventListener('submit', (event) => {
    event.preventDefault();
    checkIn(manualForm.guest.value.trim());
    manualForm.reset();
});

$('#forget-pin').addEventListener('click', () => {
    localStorage.removeItem(pinKey);
    showForms();
});

const start = async () => {
    if (!await loadData()) return showResult('fail', 'Undangan tidak ditemukan');
    const {L, P} = data.bride;
    $('#couple').textContent = `${L.name.split(' ')[0]} & ${P.name.split(' ')[0]}`;
    showForms();

    const guest = getQueryParameter('guest');
    if (guest && !pinForm.hidden) showResult('fail', guest, 'Masukkan PIN penerima tamu dulu.');
    else if (guest) checkIn(guest);
};

start();
