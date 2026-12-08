import {data} from "../../assets/data/data.js";

// Renders every photo at once instead of the slider (polaroid grid, film strip). Each theme hides the slider controls.
const galeri = () => {
    const figure = document.querySelector('.galeri .container figure');
    figure.innerHTML = data.galeri
        .map(({id, image}) => `<div><img src="${image}" alt="galeri image ${id}"></div>`)
        .join('');
};

export const sections = {galeri};
