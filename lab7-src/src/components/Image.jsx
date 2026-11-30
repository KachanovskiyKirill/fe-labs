import { useState } from 'react';
import cityImg from '../assets/city.jpg';

const STEP = 50;
const MIN_WIDTH = 50;
const MAX_WIDTH = 1000;
const NEW_WIDTH = 300;

// Компонент Image — функціональний компонент з хуком useState.
// Стан — масив зображень з унікальним id і шириною; кнопки працюють з останнім зображенням.
function Image() {
    const [images, setImages] = useState([{ id: 1, width: 600 }]);
    const [nextId, setNextId] = useState(2);

    const isEmpty = images.length === 0;

    const add = () => {
        setImages([...images, { id: nextId, width: NEW_WIDTH }]);
        setNextId(nextId + 1);
    };

    // Змінює ширину останнього зображення на delta в межах MIN_WIDTH..MAX_WIDTH
    const resizeLast = (delta) => {
        setImages(images.map((img, i) => {
            if (i !== images.length - 1) {
                return img;
            }
            const width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, img.width + delta));
            return { ...img, width };
        }));
    };

    const removeLast = () => {
        setImages(images.slice(0, -1));
    };

    return (
        <section className="image-block">
            <div className="photos">
                {images.map((img) => (
                    <a key={img.id} href="https://kyivcity.gov.ua/" target="_blank" rel="noopener noreferrer">
                        <img src={cityImg} alt="Вид на Київ" width={img.width} />
                    </a>
                ))}
            </div>
            <div className="controls">
                <button type="button" onClick={add}>Додати</button>
                <button type="button" onClick={() => resizeLast(STEP)} disabled={isEmpty}>Збільшити</button>
                <button type="button" onClick={() => resizeLast(-STEP)} disabled={isEmpty}>Зменшити</button>
                <button type="button" onClick={removeLast} disabled={isEmpty}>Видалити</button>
            </div>
            <p className="hint">Кнопки працюють з останнім зображенням. Клік по фото веде на сайт міста Києва.</p>
        </section>
    );
}

export default Image;
