'use strict';

/* =========================================================
   Завдання 1. Форма (варіант 13: рядки 1, 3, 4, 6, 8 таблиці 2)
   ========================================================= */

// Великі та малі українські літери
const UP = 'А-ЩЬЮЯҐЄІЇ';
const LOW = 'а-щьюяґєії';

// Поля форми: id поля, назва, регулярний вираз за форматом з таблиці 2
const fields = [
    // ТТТТТТ Т.Т. — прізвище з великої літери (можна з апострофом чи дефісом), пробіл, два ініціали з крапками
    { id: 'pib', name: 'ПІБ', re: new RegExp(`^[${UP}][${LOW}'’-]+ [${UP}]\\.[${UP}]\\.$`) },
    // ТТ-ЧЧ — дві великі літери, дефіс, дві цифри
    { id: 'group', name: 'Група', re: new RegExp(`^[${UP}]{2}-\\d{2}$`) },
    // (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ
    { id: 'phone', name: 'Телефон', re: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/ },
    // ТТТТ — чотири великі літери
    { id: 'faculty', name: 'Факультет', re: new RegExp(`^[${UP}]{4}$`) },
    // м. ЧЧЧЧЧЧ — «м.», пробіл, шість цифр
    { id: 'address', name: 'Адреса', re: /^м\. \d{6}$/ }
];

const form = document.getElementById('studentForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', function (event) {
    event.preventDefault();   // сторінка не перезавантажується

    const data = [];
    let errors = 0;

    fields.forEach(function (field) {
        const value = document.getElementById(field.id).value.trim();
        const row = document.getElementById('row-' + field.id);
        const ok = field.re.test(value);

        row.classList.toggle('error', !ok);
        if (!ok) {
            errors++;
        }
        data.push({ name: field.name, value: value });
    });

    if (errors > 0) {
        message.textContent = 'Помилок: ' + errors + '. Виправте виділені рядки.';
        message.className = 'message bad';
        return;
    }

    message.textContent = 'Усі дані введено правильно.';
    message.className = 'message good';
    showInNewWindow(data);
});

// Під час введення знімаємо виділення з рядка, який виправляють
fields.forEach(function (field) {
    document.getElementById(field.id).addEventListener('input', function () {
        document.getElementById('row-' + field.id).classList.remove('error');
    });
});

form.addEventListener('reset', function () {
    fields.forEach(function (field) {
        document.getElementById('row-' + field.id).classList.remove('error');
    });
    message.textContent = '';
});

// Виведення введених даних в окремому вікні
function showInNewWindow(data) {
    const win = window.open('', '_blank', 'width=460,height=380');
    if (!win) {
        message.textContent = 'Браузер заблокував нове вікно — дозвольте спливні вікна для цього сайту.';
        message.className = 'message bad';
        return;
    }

    const doc = win.document;
    doc.title = 'Введені дані';
    doc.body.style.fontFamily = 'Arial, sans-serif';
    doc.body.style.padding = '10px 20px';

    const h = doc.createElement('h2');
    h.textContent = 'Введені дані';
    doc.body.appendChild(h);

    const table = doc.createElement('table');
    table.style.borderCollapse = 'collapse';
    data.forEach(function (item) {
        const tr = doc.createElement('tr');
        [item.name, item.value].forEach(function (text, i) {
            const td = doc.createElement('td');
            td.textContent = text;   // textContent, а не innerHTML: введений текст не виконується як HTML
            td.style.border = '1px solid #999999';
            td.style.padding = '6px 12px';
            if (i === 0) {
                td.style.fontWeight = 'bold';
            }
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });
    doc.body.appendChild(table);
}


/* =========================================================
   Завдання 2. Таблиця 6×6 (варіант 3: головна діагональ)
   ========================================================= */

const SIZE = 6;
const TARGET = 3;   // номер клітинки = номер варіанта
const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

// Заповнюємо таблицю числами 1..36 по рядках
for (let r = 0; r < SIZE; r++) {
    const tr = document.createElement('tr');
    for (let c = 0; c < SIZE; c++) {
        const td = document.createElement('td');
        td.textContent = r * SIZE + c + 1;
        tr.appendChild(td);
    }
    grid.appendChild(tr);
}

const cells = grid.getElementsByTagName('td');
const target = cells[TARGET - 1];
target.classList.add('target');

function randomColor() {
    return '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
}

// Наведення — випадковий колір
target.addEventListener('mouseover', function () {
    target.style.backgroundColor = randomColor();
});

// Клік — колір, обраний у палітрі
target.addEventListener('click', function () {
    target.style.backgroundColor = palette.value;
});

// Подвійний клік — колір з палітри для клітинок головної діагоналі (1, 8, 15, 22, 29, 36)
target.addEventListener('dblclick', function () {
    for (let i = 0; i < SIZE; i++) {
        cells[i * SIZE + i].style.backgroundColor = palette.value;
    }
});

document.getElementById('resetTable').addEventListener('click', function () {
    for (const cell of cells) {
        cell.style.backgroundColor = '';
    }
});
