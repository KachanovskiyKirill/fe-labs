# Лабораторна робота №7 — React

Вихідний код React-застосунку (Vite). Зібрана версія лежить у каталозі `../lab7` і публікується на GitHub Pages.

## Запуск локально

```
npm install
npm run dev
```

Відкрити адресу, яку покаже Vite (зазвичай http://localhost:5173).

## Збирання для GitHub Pages

```
npm run build
```

Результат записується в `../lab7`.

## Структура

- `src/App.jsx` — основний компонент, перемикає завдання 1 і 2
- `src/components/Header.jsx` — Header (функціональний компонент)
- `src/components/Content.jsx` — Content (класовий компонент)
- `src/components/Image.jsx` — Image (функціональний компонент, кнопки керування зображенням)
- `src/components/GoodsCard.jsx` — картка товару, дані через props
- `src/components/Gallery.jsx` — галерея з 8 карток
- `src/goods.js` — дані товарів
