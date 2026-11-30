'use strict';

/* Лабораторна робота №6, варіант 3.
   Рядки таблиці 2: 1 — picture, 4 — city, 5 — country, 6 — postcode, 7 — email. */

const API_URL = 'https://randomuser.me/api/';

const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const countSelect = document.getElementById('count');
const statusEl = document.getElementById('status');
const usersEl = document.getElementById('users');

function setStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.className = isError ? 'status error' : 'status';
}

// Отримання даних: fetch повертає Promise з об'єктом Response,
// response.json() — ще один Promise, який перетворює текст JSON на об'єкт JavaScript
function getUsers(count) {
    return fetch(API_URL + '?results=' + count)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            return response.json();
        })
        .then(function (data) {
            return data.results;   // масив користувачів
        });
}

// Створення картки з полями за варіантом
function createCard(user) {
    const card = document.createElement('article');
    card.className = 'card';

    // 1 — picture
    const img = document.createElement('img');
    img.src = user.picture.large;
    img.alt = 'Фото користувача';
    card.appendChild(img);

    const list = document.createElement('dl');
    const fields = [
        ['City', user.location.city],         // 4 — city
        ['Country', user.location.country],   // 5 — country
        ['Postcode', user.location.postcode], // 6 — postcode
        ['Email', user.email]                 // 7 — email
    ];

    fields.forEach(function (field) {
        const dt = document.createElement('dt');
        dt.textContent = field[0];
        const dd = document.createElement('dd');
        dd.textContent = String(field[1]);   // postcode буває числом, тому String()
        list.appendChild(dt);
        list.appendChild(dd);
    });

    card.appendChild(list);
    return card;
}

loadBtn.addEventListener('click', function () {
    const count = Number(countSelect.value);
    loadBtn.disabled = true;
    setStatus('Завантаження...', false);

    getUsers(count)
        .then(function (users) {
            usersEl.innerHTML = '';
            users.forEach(function (user) {
                usersEl.appendChild(createCard(user));
            });
            setStatus('Отримано користувачів: ' + users.length, false);
        })
        .catch(function (error) {
            setStatus('Не вдалося отримати дані: ' + error.message, true);
        })
        .finally(function () {
            loadBtn.disabled = false;
        });
});

clearBtn.addEventListener('click', function () {
    usersEl.innerHTML = '';
    setStatus('', false);
});
