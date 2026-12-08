import {data} from "../../assets/data/data.js";

// Polaroid grid instead of the slider: every photo at once. Slider controls are hidden in theme.css.
const galeri = () => {
    const figure = document.querySelector('.galeri .container figure');
    figure.innerHTML = data.galeri
        .map(({id, image}) => `<div><img src="${image}" alt="galeri image ${id}"></div>`)
        .join('');
};

export const sections = {galeri};
