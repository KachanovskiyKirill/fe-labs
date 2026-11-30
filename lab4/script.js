'use strict';

/* ---------- Завдання 1. Зміна кольорів елементів ----------
   Номер елемента: (n mod 10) + 1, де n = 3 (номер варіанта) → (3 mod 10) + 1 = 4.
   Елементи сторінки за порядком: 1 — h2 з ПІБ, 2 — абзац про народження, 3 — абзац про освіту,
   4 — список хобі, 5 — список фільмів, 6 — абзац про місто, 7 — фото. */

// Елемент №4 (список хобі) знаходимо методом getElementById()
const hobbies = document.getElementById('hobbies');

// Наступний елемент №5 (список фільмів) знаходимо методом querySelector()
const movies = document.querySelector('ol.movies');

// Кожен клік змінює колір фону й тексту на наступну схему зі списку
function changeColorsOnClick(element, schemes) {
    let clicks = 0;
    element.addEventListener('click', function () {
        const scheme = schemes[clicks % schemes.length];
        element.style.backgroundColor = scheme.background;
        element.style.color = scheme.text;
        clicks++;
    });
}

changeColorsOnClick(hobbies, [
    { background: '#fff3b0', text: '#3b0a6e' },
    { background: '#3b0a6e', text: '#fff3b0' }
]);

changeColorsOnClick(movies, [
    { background: '#038f8f', text: '#001428' },
    { background: '#001428', text: '#ffffff' }
]);


/* ---------- Завдання 2. Кнопки під зображенням ----------
   Додати, збільшити, зменшити, видалити зображення (дії з останнім зображенням). */

const photos = document.getElementById('photos');
const btnAdd = document.getElementById('btnAdd');
const btnGrow = document.getElementById('btnGrow');
const btnShrink = document.getElementById('btnShrink');
const btnRemove = document.getElementById('btnRemove');

const STEP = 50;        // на скільки пікселів міняється ширина
const MIN_WIDTH = 50;
const MAX_WIDTH = 1000;
const NEW_WIDTH = 300;  // ширина доданого зображення

// Початкове зображення беремо як зразок для нових
const sample = photos.querySelector('img');
const SRC = sample.getAttribute('src');
const ALT = sample.getAttribute('alt');

function lastImage() {
    const images = photos.getElementsByTagName('img');
    return images.length > 0 ? images[images.length - 1] : null;
}

// Кнопки, яким немає з чим працювати, вимикаємо
function updateButtons() {
    const empty = lastImage() === null;
    btnGrow.disabled = empty;
    btnShrink.disabled = empty;
    btnRemove.disabled = empty;
}

btnAdd.addEventListener('click', function () {
    const img = document.createElement('img');
    img.src = SRC;
    img.alt = ALT;
    img.width = NEW_WIDTH;
    photos.appendChild(img);
    updateButtons();
});

btnGrow.addEventListener('click', function () {
    const img = lastImage();
    if (img && img.width + STEP <= MAX_WIDTH) {
        img.width += STEP;
    }
});

btnShrink.addEventListener('click', function () {
    const img = lastImage();
    if (img && img.width - STEP >= MIN_WIDTH) {
        img.width -= STEP;
    }
});

btnRemove.addEventListener('click', function () {
    const img = lastImage();
    if (img) {
        // Початкове фото лежить усередині посилання: видаляємо його разом із посиланням
        const target = img.closest('a') || img;
        photos.removeChild(target);
    }
    updateButtons();
});

updateButtons();
