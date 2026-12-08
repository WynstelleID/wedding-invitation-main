import {data} from "../assets/data/data.js";
import {greetings} from "../assets/data/greetings.js";

export const getGreeting = () => ({...(greetings[data.religion] ?? greetings.islam), ...data.greeting});

export const greeting = () => {
    const text = getGreeting();

    document.querySelectorAll('[data-greeting]').forEach((element) => {
        const value = text[element.dataset.greeting];
        if (value) element.textContent = value;
        else element.remove();
    });

    if (text.verse) document.querySelector('[data-greeting-verse]').innerHTML = `${text.verse}<br><span>${text.verseSource}</span>`;
    else document.querySelector('.hadist').remove();
};
