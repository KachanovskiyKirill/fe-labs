// Компонент GoodsCard — картка товару. Усі дані надходять через props.
function GoodsCard({ image, name, category, weight, price }) {
    return (
        <article className="goods-card">
            <img src={image} alt={name} />
            <span className="goods-category">{category}</span>
            <h3 className="goods-name">{name}</h3>
            <p className="goods-weight">{weight}</p>
            <p className="goods-price">{price.toLocaleString('uk-UA')} грн</p>
        </article>
    );
}

export default GoodsCard;
