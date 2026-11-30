import { useState } from 'react';
import Header from './components/Header.jsx';
import Content from './components/Content.jsx';
import Image from './components/Image.jsx';
import Gallery from './components/Gallery.jsx';

// Основний компонент: перемикає два завдання лабораторної
function App() {
    const [task, setTask] = useState(1);

    return (
        <div className="app">
            <nav className="tabs">
                <button type="button" className={task === 1 ? 'active' : ''} onClick={() => setTask(1)}>
                    Завдання 1: сторінка з ЛР №4
                </button>
                <button type="button" className={task === 2 ? 'active' : ''} onClick={() => setTask(2)}>
                    Завдання 2: галерея товарів
                </button>
            </nav>

            {task === 1 ? (
                <>
                    <Header />
                    <Content />
                    <Image />
                </>
            ) : (
                <Gallery />
            )}

            <footer className="footer">
                © 2026 Качановський К.С., ІО-45. Лабораторна робота №7, «Основи FE-технологій».
            </footer>
        </div>
    );
}

export default App;
