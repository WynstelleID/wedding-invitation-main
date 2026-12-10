import {data} from "../assets/data/data.js";
import {getSlug} from "../utils/slug.js";

const QR_LIBRARY = 'https://esm.sh/qrcode-generator@1.4.4';

// Guest's QR code for the check-in desk. It opens /checkin.html for this guest; staff scan it with the phone camera.
export const checkinCard = () => {
    const section = document.querySelector('.checkin.extra');
    if (!data.checkin) return section.remove();

    const render = async () => {
        const guest = document.querySelector('#name').value;
        if (!guest) return section.remove();

        const slug = getSlug();
        const url = `${location.origin}/checkin.html?${slug ? `id=${encodeURIComponent(slug)}&` : ''}guest=${encodeURIComponent(guest)}`;
        const {default: qrcode} = await import(QR_LIBRARY);
        const qr = qrcode(0, 'M');
        qr.addData(url);
        qr.make();

        section.querySelector('.checkin-qr').innerHTML = qr.createSvgTag({cellSize: 4, margin: 2, scalable: true});
        section.querySelector('figcaption').textContent = guest;
    };

    document.querySelector('.welcome button')?.addEventListener('click', render, {once: true});
};
