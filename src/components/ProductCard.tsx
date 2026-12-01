import { Link } from 'react-router';
import './ProductCard.css';

function ProductCard({ id, name, price, image, onAdd }: {
  id: number;
  name: string;
  price: number;
  image: string | null;
  onAdd: () => void;
}) {
  return (
    <div className="card">
      <Link to={`/product/${id}`} className="card-link">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="no-image">暂无图片</div>
        )}
        <h3>{name}</h3>
      </Link>
      <p className="price">${price.toFixed(2)}</p>
      <button onClick={onAdd}>加入购物车</button>
    </div>
  );
}

export default ProductCard;