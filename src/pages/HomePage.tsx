import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/products';
import type { Product } from '../types';

function HomePage({ onAdd }: { onAdd: (p: Product) => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) return <p>加载中…</p>;
  if (error) return <p>无法连接后端,请确认后端已经启动。</p>;

  return (
    <>
      <input
        className="search"
        placeholder="搜索商品"
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>没有找到「{keyword}」相关的商品</p>
      ) : (
        <div className="list">
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.title}
              price={p.price}
              image={p.image_url}
              onAdd={() => onAdd(p)}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default HomePage;