import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { getCategories, getProduct, createProduct, updateProduct } from '../../services/products';
import type { Category } from '../../types';
import './AdminProductForm.css';

function AdminProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState<Category[]>([]);

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCategories().then(data => setCategories(data));
  }, []);

  useEffect(() => {
    if (!id) return;
    getProduct(id).then(p => {
      setTitle(p.title);
      setPrice(String(p.price));
      setStock(String(p.stock));
      setCategoryId(p.category_id ? String(p.category_id) : '');
      setImageUrl(p.image_url ?? '');
      setDescription(p.description ?? '');
    });
  }, [id]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title || !price || !categoryId) {
      setError('商品名、价格、分类必须填写');
      return;
    }

    setSaving(true);
    setError('');

    const data = {
      title,
      price: Number(price),
      stock: Number(stock) || 0,
      description,
      image_url: imageUrl,
      category_id: Number(categoryId),
    };

    try {
      if (id) {
        await updateProduct(id, data);
      } else {
        await createProduct(data);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存失败');
      setSaving(false);
    }
  }

  return (
    <div className="form-page">
      <Link to="/admin/products">← 返回商品列表</Link>
      <h1>{isEdit ? '编辑商品' : '新增商品'}</h1>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          商品名 *
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </label>

        <label>
          价格 *
          <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} />
        </label>

        <label>
          库存
          <input type="number" value={stock} onChange={e => setStock(e.target.value)} />
        </label>

        <label>
          分类 *
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)}>
            <option value="">请选择分类</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>

        <label>
          图片网址
          <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
        </label>

        <label>
          描述
          <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? '保存中…' : '保存'}
        </button>
      </form>
    </div>
  );
}

export default AdminProductForm;