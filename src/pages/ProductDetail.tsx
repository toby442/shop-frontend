import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getProduct } from "../services/products";
import type { Product } from "../types";
import "./ProductDetail.css";

function ProductDetail({ onAdd }: { onAdd: (p: Product) => void }) {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    getProduct(id)
      .then((data) => setProduct(data))
      .catch(() => setError(true));
  }, [id]);

  if (error)
    return (
      <p>
        商品不存在。<Link to="/">返回首页</Link>
      </p>
    );
  if (!product) return <p>加载中…</p>;

  return (
    <div className="detail">
      <Link to="/">← 返回首页</Link>

      <div className="detail-body">
        {product.image_url && (
          <img src={product.image_url} alt={product.title} />
        )}
        <div>
          <p>{product.category}</p>
          <h2>{product.title}</h2>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p>库存:{product.stock}</p>
          <button onClick={() => onAdd(product)}>加入购物车</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
