'use strict';

/* ---------- Мобільне меню ---------- */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', function () {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
});

// Після переходу за пунктом меню на мобільному меню закривається
menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        menu.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        closeDropdowns();
    });
});

/* ---------- Випадаючі підменю (Blog, Dropdown) ---------- */
const dropdowns = document.querySelectorAll('.has-dropdown');

function closeDropdowns(except) {
    dropdowns.forEach(function (item) {
        if (item !== except) {
            item.classList.remove('open');
            item.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
        }
    });
}

dropdowns.forEach(function (item) {
    const toggle = item.querySelector('.dropdown-toggle');
    toggle.addEventListener('click', function (event) {
        event.stopPropagation();
        closeDropdowns(item);
        const open = item.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });
});

// Клік поза меню закриває підменю
document.addEventListener('click', function () {
    closeDropdowns();
});

/* ---------- Слайдери ----------
   data-visible="4,2,1" — скільки слайдів видно на десктопі, планшеті і телефоні.
   Крапок стільки, скільки є позицій зсуву: кількість слайдів − видимі + 1. */
const tablet = window.matchMedia('(max-width: 992px)');
const phone = window.matchMedia('(max-width: 600px)');

document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = track.children;
    const dotsBox = carousel.querySelector('.carousel-dots');
    const visibleBy = carousel.dataset.visible.split(',').map(Number);
    let index = 0;
    let timer = null;

    function visibleCount() {
        if (phone.matches) {
            return visibleBy[2];
        }
        if (tablet.matches) {
            return visibleBy[1];
        }
        return visibleBy[0];
    }

    function positions() {
        return Math.max(1, slides.length - visibleCount() + 1);
    }

    function render() {
        const visible = visibleCount();
        track.style.setProperty('--visible', visible);
        index = Math.min(index, positions() - 1);
        // Зсув на ширину одного слайда (відсоток від ширини вікна слайдера)
        track.style.transform = 'translateX(' + (-index * 100 / visible) + '%)';
        dotsBox.querySelectorAll('button').forEach(function (dot, i) {
            dot.classList.toggle('active', i === index);
            dot.setAttribute('aria-selected', String(i === index));
        });
    }

    function buildDots() {
        dotsBox.innerHTML = '';
        for (let i = 0; i < positions(); i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
            dot.addEventListener('click', function () {
                index = i;
                render();
                restart();
            });
            dotsBox.appendChild(dot);
        }
        render();
    }

    // Автоматичне перемикання кожні 5 секунд, пауза під курсором
    function restart() {
        clearInterval(timer);
        timer = setInterval(function () {
            index = (index + 1) % positions();
            render();
        }, 5000);
    }
    carousel.addEventListener('mouseenter', function () { clearInterval(timer); });
    carousel.addEventListener('mouseleave', restart);

    tablet.addEventListener('change', buildDots);
    phone.addEventListener('change', buildDots);

    buildDots();
    restart();
});

/* ---------- Модальна форма (усиновлення / волонтерство) ---------- */
const formModal = document.getElementById('formModal');
const modalForm = document.getElementById('modalForm');
const formTitle = document.getElementById('formTitle');
const petField = document.getElementById('petField');
const formError = document.getElementById('formError');
const formSuccess = document.getElementById('formSuccess');
let formType = 'adopt';

document.querySelectorAll('[data-open-form]').forEach(function (button) {
    button.addEventListener('click', function () {
        formType = button.dataset.openForm;
        formTitle.textContent = formType === 'adopt' ? 'Adoption Form' : 'Volunteer Registration';
        petField.hidden = formType !== 'adopt';
        modalForm.reset();
        modalForm.hidden = false;
        formSuccess.hidden = true;
        formError.textContent = '';
        modalForm.querySelectorAll('input').forEach(function (input) { input.classList.remove('invalid'); });
        formModal.showModal();
    });
});

modalForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('fName');
    const email = document.getElementById('fEmail');
    const errors = [];

    [name, email].forEach(function (input) {
        input.classList.toggle('invalid', !input.checkValidity());
    });
    if (!name.checkValidity()) {
        errors.push('Введіть ім\'я (щонайменше 2 символи).');
    }
    if (!email.checkValidity()) {
        errors.push('Введіть коректний email.');
    }
    if (errors.length > 0) {
        formError.textContent = errors.join(' ');
        return;
    }

    const pet = document.getElementById('fPet').value;
    formSuccess.textContent = formType === 'adopt'
        ? 'Дякуємо, ' + name.value.trim() + '! Заявку на ' + pet + ' прийнято, ми напишемо на ' + email.value.trim() + '.'
        : 'Дякуємо, ' + name.value.trim() + '! Ви зареєструвались як волонтер, деталі надішлемо на ' + email.value.trim() + '.';
    modalForm.hidden = true;
    formSuccess.hidden = false;
});

/* ---------- «Відео» ---------- */
const videoModal = document.getElementById('videoModal');
document.getElementById('playBtn').addEventListener('click', function () {
    videoModal.showModal();
});

// Клік по затемненому фону закриває будь-яке модальне вікно
[formModal, videoModal].forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});
