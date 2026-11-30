import GoodsCard from './GoodsCard.jsx';
import goods from '../goods.js';

// Галерея: для кожного товару з масиву створюється GoodsCard, дані передаються через props
function Gallery() {
    return (
        <section className="gallery">
            <h1>Магазин спортивного харчування</h1>
            <p className="hint">Товарів у каталозі: {goods.length}</p>
            <div className="goods-grid">
                {goods.map((item) => (
                    <GoodsCard
                        key={item.id}
                        image={item.image}
                        name={item.name}
                        category={item.category}
                        weight={item.weight}
                        price={item.price}
                    />
                ))}
            </div>
        </section>
    );
}

export default Gallery;
