import { Component } from 'react';

// Схеми кольорів, що чергуються при кожному кліку (як у ЛР №4)
const HOBBY_COLORS = [
    { backgroundColor: '#fff3b0', color: '#3b0a6e' },
    { backgroundColor: '#3b0a6e', color: '#fff3b0' }
];
const MOVIE_COLORS = [
    { backgroundColor: '#038f8f', color: '#001428' },
    { backgroundColor: '#001428', color: '#ffffff' }
];

// Компонент Content — класовий компонент (вимога завдання).
// Стан (state) зберігає кількість кліків по кожному списку.
class Content extends Component {
    constructor(props) {
        super(props);
        this.state = { hobbyClicks: 0, movieClicks: 0 };
    }

    // Стрілкові функції як властивості класу: this завжди вказує на компонент
    handleHobbyClick = () => {
        this.setState((prev) => ({ hobbyClicks: prev.hobbyClicks + 1 }));
    };

    handleMovieClick = () => {
        this.setState((prev) => ({ movieClicks: prev.movieClicks + 1 }));
    };

    // Поки кліків не було — стиль за замовчуванням, далі схеми чергуються
    getStyle(clicks, schemes) {
        return clicks === 0 ? {} : schemes[(clicks - 1) % schemes.length];
    }

    render() {
        const { hobbyClicks, movieClicks } = this.state;

        return (
            <main className="content">
                <p>Народився 27 вересня 2006 року в місті Ізмаїл Одеської області.</p>
                <p>
                    Освіта: закінчив Ізмаїльський політехнічний ліцей. Зараз навчаюсь на 3 курсі КПІ
                    ім. Ігоря Сікорського, факультет інформатики та обчислювальної техніки (ФІОТ), група ІО-45.
                </p>

                <h3>Мої хобі</h3>
                <ul className="clickable" style={this.getStyle(hobbyClicks, HOBBY_COLORS)} onClick={this.handleHobbyClick}>
                    <li>Пишу власну музику</li>
                    <li>Слухаю рок</li>
                    <li>Програмування та веброзробка</li>
                </ul>

                <h3>Улюблені фільми</h3>
                <ol className="clickable" style={this.getStyle(movieClicks, MOVIE_COLORS)} onClick={this.handleMovieClick}>
                    <li>«Бійцівський клуб» (1999)</li>
                    <li>«Барбі» (2023)</li>
                    <li>«Кримінальне чтиво» (1994)</li>
                </ol>
                <p className="hint">Клік по списку змінює колір фону й тексту; кожен наступний клік — іншу схему.</p>

                <h3>Найвподобаніше місто — Київ</h3>
                <p>
                    Київ — столиця України і одне з найдавніших міст Європи. Тут поєднуються історичні
                    пам'ятки, як-от Софійський собор і Києво-Печерська лавра, та сучасне життя великого мегаполіса.
                </p>
            </main>
        );
    }
}

export default Content;
