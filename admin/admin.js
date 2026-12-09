import {createClient} from "https://esm.sh/@supabase/supabase-js@2.119.2";
import {supabaseConfig} from "/src/assets/data/supabase.js";
import {greetings} from "/src/assets/data/greetings.js";
import {themeNames} from "/src/themes/registry.js";

const BUCKET = 'invitations';
const DEFAULT_AUDIO = '/src/assets/audio/wedding.mp3';
const BANK_ICONS = {BCA: '/src/assets/images/bca.png', BRI: '/src/assets/images/bri.png'};
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

const $ = (selector, root = document) => root.querySelector(selector);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);

const supabase = supabaseConfig.url ? createClient(supabaseConfig.url, supabaseConfig.anonKey) : null;
const views = {login: $('#login'), list: $('#list'), editor: $('#editor')};
const show = (name) => Object.entries(views).forEach(([key, view]) => view.hidden = key !== name);

const form = $('#invitation-form');
const field = (name) => form.elements[name];
const status = $('#status');

// editor state
let current = {data: {}};
let media = {};
let gallery = [];
let banks = [];
const rows = {story: [], rundown: []};
const ROW_FIELDS = {
    story: [['date', 'Tahun'], ['title', 'Judul'], ['text', 'Cerita']],
    rundown: [['time', 'Jam'], ['title', 'Acara'], ['text', 'Keterangan (opsional)']],
};

const setStatus = (message, ok = false) => {
    status.textContent = message;
    status.classList.toggle('ok', ok);
};

// Runs an async task with a status message and the form buttons disabled.
const withStatus = async (message, task, done = '') => {
    setStatus(message, true);
    form.querySelectorAll('button').forEach((button) => button.disabled = true);
    try {
        await task();
        setStatus(done, true);
    } catch (error) {
        setStatus(error.message);
    } finally {
        form.querySelectorAll('button').forEach((button) => button.disabled = false);
    }
};

/* ---------- auth ---------- */

const route = async () => {
    if (!supabase) {
        show('login');
        $('#login .error').textContent = 'Isi url dan anonKey di src/assets/data/supabase.js dulu.';
        return;
    }
    const {data: {session}} = await supabase.auth.getSession();
    if (!session) return show('login');
    await renderList();
};

$('#login-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!supabase) return;
    const {email, password} = Object.fromEntries(new FormData(event.target));
    const {error} = await supabase.auth.signInWithPassword({email, password});
    $('#login .error').textContent = error?.message ?? '';
    if (!error) route();
});

$('#logout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    route();
});

/* ---------- list ---------- */

const formatEvent = (event) => event ? `${event.day}, ${event.date} ${event.month} ${event.year}` : '';

const renderList = async () => {
    show('list');
    const tbody = $('#list tbody');
    tbody.innerHTML = '<tr><td colspan="5">Memuat...</td></tr>';

    const {data: rows, error} = await supabase.from('invitations').select('id, slug, data').order('updated_at', {ascending: false});
    if (error) {
        tbody.innerHTML = `<tr><td colspan="5" class="error">${escapeHtml(error.message)}</td></tr>`;
        return;
    }

    tbody.innerHTML = rows.length ? '' : '<tr><td colspan="5">Belum ada undangan.</td></tr>';
    rows.forEach((row) => {
        const {bride = {}, time = {}, theme = 'classic'} = row.data;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="/${escapeHtml(row.slug)}" target="_blank" rel="noopener">/${escapeHtml(row.slug)}</a></td>
            <td>${escapeHtml(bride.L?.name)} &amp; ${escapeHtml(bride.P?.name)}</td>
            <td>${escapeHtml(formatEvent(time.marriage))}</td>
            <td>${escapeHtml(theme)}</td>
            <td class="row-actions">
                <button type="button" class="ghost" data-edit>Edit</button>
                <button type="button" class="danger" data-delete>Hapus</button>
            </td>`;
        $('[data-edit]', tr).addEventListener('click', () => openEditor(row));
        $('[data-delete]', tr).addEventListener('click', async () => {
            if (!confirm(`Hapus undangan /${row.slug}? Data tidak bisa dikembalikan.`)) return;
            const {error} = await supabase.from('invitations').delete().eq('id', row.id);
            if (error) alert(error.message);
            else renderList();
        });
        tbody.append(tr);
    });
};

$('#new').addEventListener('click', () => openEditor());
$('#back').addEventListener('click', () => renderList());

/* ---------- editor ---------- */

field('theme').innerHTML = themeNames.map((name) => `<option value="${name}">${name}</option>`).join('');
field('religion').innerHTML = Object.keys(greetings).map((name) => `<option value="${name}">${name}</option>`).join('');

const setMedia = (key, url = '') => {
    media[key] = url;
    const preview = $(`[data-preview="${key}"]`);
    if (url) preview.src = url;
    else preview.removeAttribute('src');
};

const updateOpenLink = () => {
    const link = $('#open-link');
    link.hidden = !current.id;
    link.href = `/${current.slug}`;
};

const openEditor = (row = {data: {}}) => {
    current = row;
    media = {};
    const data = row.data;
    form.reset();
    $('#editor-title').textContent = row.id ? `Edit /${row.slug}` : 'Undangan baru';

    field('slug').value = row.slug ?? '';
    field('theme').value = data.theme ?? 'classic';
    field('religion').value = data.religion ?? 'islam';
    field('api').value = data.api ?? '';

    for (const key of ['L', 'P']) {
        const person = data.bride?.[key] ?? {};
        for (const prop of ['name', 'child', 'father', 'mother']) field(`${key}.${prop}`).value = person[prop] ?? '';
        setMedia(`${key}.image`, person.image);
    }
    setMedia('couple', data.bride?.couple);

    for (const key of ['marriage', 'reception']) {
        const event = data.time?.[key] ?? {};
        field(`${key}.date`).value = event.iso ?? '';
        field(`${key}.start`).value = (event.hours?.start ?? '').replace('.', ':');
        field(`${key}.finish`).value = event.hours?.finish ?? 'Selesai';
    }
    field('address').value = data.time?.address ?? '';
    field('map').value = data.link?.map ?? '';
    field('calendar').value = data.link?.calendar ?? '';

    field('mapEmbed').checked = data.mapEmbed !== false;
    field('stream.url').value = data.stream?.url ?? '';
    field('stream.text').value = data.stream?.text ?? '';
    field('video').value = data.video ?? '';
    field('coHosts').value = (data.coHosts ?? []).join('\n');
    field('gift.name').value = data.giftAddress?.name ?? '';
    field('gift.phone').value = data.giftAddress?.phone ?? '';
    field('gift.address').value = data.giftAddress?.address ?? '';
    field('checkin').checked = Boolean(data.checkin);
    for (const key of Object.keys(rows)) {
        rows[key] = (data[key] ?? []).map((item) => ({...item}));
        renderRows(key);
    }

    gallery = (data.galeri ?? []).map(({image}) => image);
    banks = (data.bank ?? []).map(({name, icon, rekening}) => ({name, icon, rekening}));
    setMedia('audio', data.audio === DEFAULT_AUDIO ? '' : data.audio);

    renderGallery();
    renderBanks();
    updateOpenLink();
    setStatus('');
    show('editor');
};

/* uploads */

const upload = async (file) => {
    const slug = field('slug').value.trim();
    if (!slug || !field('slug').checkValidity()) throw new Error('Isi slug yang valid dulu sebelum upload.');
    const path = `${slug}/${Date.now()}-${file.name.replace(/[^\w.-]+/g, '-')}`;
    const {error} = await supabase.storage.from(BUCKET).upload(path, file);
    if (error) throw error;
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
};

form.querySelectorAll('input[type="file"][data-media]').forEach((input) => {
    input.addEventListener('change', async () => {
        const [file] = input.files;
        if (file) await withStatus('Mengunggah...', async () => setMedia(input.dataset.media, await upload(file)), 'Terunggah. Jangan lupa Simpan.');
        input.value = '';
    });
});

const renderGallery = () => {
    const container = $('.gallery', form);
    container.replaceChildren(...gallery.map((url, index) => {
        const figure = document.createElement('figure');
        const img = document.createElement('img');
        const remove = document.createElement('button');
        img.src = url;
        img.alt = `foto ${index + 1}`;
        remove.type = 'button';
        remove.className = 'danger';
        remove.textContent = '×';
        remove.ariaLabel = 'Hapus foto';
        remove.addEventListener('click', () => {
            gallery.splice(index, 1);
            renderGallery();
        });
        figure.append(img, remove);
        return figure;
    }));
};

$('#gallery-input').addEventListener('change', async (event) => {
    const files = [...event.target.files];
    await withStatus(`Mengunggah ${files.length} foto...`, async () => {
        for (const file of files) {
            gallery.push(await upload(file));
            renderGallery();
        }
    }, 'Terunggah. Jangan lupa Simpan.');
    event.target.value = '';
});

/* banks */

const renderBanks = () => {
    const container = $('.banks', form);
    container.replaceChildren(...banks.map((bank, index) => {
        const row = document.createElement('div');
        row.className = 'bank-row';
        const known = Object.entries(BANK_ICONS).map(([name, icon]) => `<option value="${icon}">${name}</option>`).join('');
        const custom = bank.icon && !Object.values(BANK_ICONS).includes(bank.icon) ? `<option value="${escapeHtml(bank.icon)}">Logo upload</option>` : '';
        row.innerHTML = `
            <select aria-label="Logo bank">${known}${custom}</select>
            <input placeholder="Atas nama" aria-label="Atas nama" value="${escapeHtml(bank.name)}" />
            <input placeholder="No. rekening" aria-label="No. rekening" inputmode="numeric" value="${escapeHtml(bank.rekening)}" />
            <input type="file" accept="image/*" aria-label="Upload logo bank" />
            <button type="button" class="danger" aria-label="Hapus rekening">×</button>`;
        const [select, name, rekening, logo] = row.querySelectorAll('select, input');
        select.value = bank.icon || BANK_ICONS.BCA;
        bank.icon = select.value;
        select.addEventListener('change', () => bank.icon = select.value);
        name.addEventListener('input', () => bank.name = name.value);
        rekening.addEventListener('input', () => bank.rekening = rekening.value.trim());
        logo.addEventListener('change', async () => {
            const [file] = logo.files;
            if (file) await withStatus('Mengunggah logo...', async () => {
                bank.icon = await upload(file);
                renderBanks();
            }, 'Terunggah. Jangan lupa Simpan.');
        });
        $('button', row).addEventListener('click', () => {
            banks.splice(index, 1);
            renderBanks();
        });
        return row;
    }));
};

$('#add-bank').addEventListener('click', () => {
    banks.push({name: '', icon: BANK_ICONS.BCA, rekening: ''});
    renderBanks();
});

/* story & rundown rows */

const renderRows = (key) => {
    const container = $(`[data-rows="${key}"]`, form);
    container.replaceChildren(...rows[key].map((item, index) => {
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = ROW_FIELDS[key].map(([name, label]) =>
            `<input placeholder="${label}" aria-label="${label}" data-field="${name}" value="${escapeHtml(item[name])}" />`).join('') +
            '<button type="button" class="danger" aria-label="Hapus baris">×</button>';
        row.querySelectorAll('input').forEach((input) => input.addEventListener('input', () => item[input.dataset.field] = input.value));
        $('button', row).addEventListener('click', () => {
            rows[key].splice(index, 1);
            renderRows(key);
        });
        return row;
    }));
};

form.querySelectorAll('[data-add-row]').forEach((button) => button.addEventListener('click', () => {
    rows[button.dataset.addRow].push({});
    renderRows(button.dataset.addRow);
}));

/* save */

const toEvent = (key) => {
    const iso = field(`${key}.date`).value;
    const date = new Date(`${iso}T00:00:00`);
    return {
        iso,
        year: String(date.getFullYear()),
        month: MONTHS[date.getMonth()],
        date: String(date.getDate()),
        day: DAYS[date.getDay()],
        hours: {start: field(`${key}.start`).value.replace(':', '.'), finish: field(`${key}.finish`).value.trim() || 'Selesai'},
    };
};

const toPerson = (key, id) => ({
    id,
    name: field(`${key}.name`).value.trim(),
    child: field(`${key}.child`).value.trim(),
    father: field(`${key}.father`).value.trim(),
    mother: field(`${key}.mother`).value.trim(),
    image: media[`${key}.image`],
});

const cleanRows = (key) => rows[key]
    .map((item) => Object.fromEntries(Object.entries(item).map(([name, value]) => [name, String(value ?? '').trim()])))
    .filter((item) => item.title);

// Keeps fields the form does not edit (e.g. greeting overrides) from the saved record.
const buildData = () => ({
    ...current.data,
    theme: field('theme').value,
    religion: field('religion').value,
    api: field('api').value.trim(),
    bride: {L: toPerson('L', 1), P: toPerson('P', 2), couple: media.couple},
    time: {marriage: toEvent('marriage'), reception: toEvent('reception'), address: field('address').value.trim()},
    link: {calendar: field('calendar').value.trim(), map: field('map').value.trim()},
    galeri: gallery.map((image, index) => ({id: index + 1, image})),
    bank: banks.filter((bank) => bank.rekening).map((bank, index) => ({id: index + 1, ...bank})),
    audio: media.audio || DEFAULT_AUDIO,
    mapEmbed: field('mapEmbed').checked,
    story: cleanRows('story'),
    rundown: cleanRows('rundown'),
    stream: field('stream.url').value.trim() ? {url: field('stream.url').value.trim(), text: field('stream.text').value.trim()} : undefined,
    video: field('video').value.trim() || undefined,
    coHosts: field('coHosts').value.split('\n').map((line) => line.trim()).filter(Boolean),
    giftAddress: field('gift.address').value.trim()
        ? {name: field('gift.name').value.trim(), phone: field('gift.phone').value.trim(), address: field('gift.address').value.trim()}
        : undefined,
    checkin: field('checkin').checked,
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!media['L.image'] || !media['P.image'] || !media.couple) return setStatus('Upload foto mempelai pria, wanita dan foto berdua.');
    if (!gallery.length) return setStatus('Tambahkan minimal 1 foto galeri.');

    const slug = field('slug').value.trim();
    await withStatus('Menyimpan...', async () => {
        const row = {slug, data: buildData()};
        const query = current.id
            ? supabase.from('invitations').update(row).eq('id', current.id)
            : supabase.from('invitations').insert(row);
        const {data: saved, error} = await query.select('id, slug, data').single();
        if (error) throw new Error(error.code === '23505' ? `Slug /${slug} sudah dipakai.` : error.message);
        current = saved;
        $('#editor-title').textContent = `Edit /${saved.slug}`;
        updateOpenLink();
    }, 'Tersimpan.');
});

route();
