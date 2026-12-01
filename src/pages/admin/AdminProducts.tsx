import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllProducts, setProductActive } from "../../services/products";
import type { Product } from "../../types";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  async function handleToggle(p: Product) {
    const action = p.is_active ? "下架" : "上架";
    if (!confirm(`确定要${action}「${p.title}」吗?`)) return;

    await setProductActive(p.id, !p.is_active);

    setProducts(
      products.map((x) =>
        x.id === p.id ? { ...x, is_active: !x.is_active } : x,
      ),
    );
  }

  if (loading) return <p>加载中…</p>;

  return (
    <>
      <div className="admin-header">
        <h1>商品管理</h1>
        <Link to="/admin/products/new" className="btn-primary">
          + 新增商品
        </Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>图片</th>
            <th>商品名</th>
            <th>分类</th>
            <th>价格</th>
            <th>库存</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className={p.is_active ? "" : "inactive"}>
              <td>{p.id}</td>
              <td>{p.image_url ? <img src={p.image_url} alt="" /> : "—"}</td>
              <td>{p.title}</td>
              <td>{p.category ?? "—"}</td>
              <td>${p.price.toFixed(2)}</td>
              <td className={p.stock < 10 ? "low-stock" : ""}>{p.stock}</td>
              <td>
                {p.is_active ? (
                  <span className="status on">在售</span>
                ) : (
                  <span className="status off">已下架</span>
                )}
              </td>
              <td>
                <Link to={`/admin/products/${p.id}/edit`} className="btn-link">
                  编辑
                </Link>
                <button
                  className={p.is_active ? "btn-danger" : ""}
                  onClick={() => handleToggle(p)}
                >
                  {p.is_active ? "下架" : "上架"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default AdminProducts;
