import type { Product, Category, ProductInput } from '../types';

export async function getProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error('获取商品列表失败');
  return res.json();
}

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch('/api/products?all=true');
  if (!res.ok) throw new Error('获取商品列表失败');
  return res.json();
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`);
  if (!res.ok) throw new Error('获取商品失败');
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch('/api/categories');
  if (!res.ok) throw new Error('获取分类失败');
  return res.json();
}

export async function createProduct(data: ProductInput): Promise<Product> {
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '新增商品失败');
  }
  return res.json();
}

export async function updateProduct(id: string, data: ProductInput): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '修改商品失败');
  }
  return res.json();
}

export async function setProductActive(id: number, isActive: boolean) {
  const res = await fetch(`/api/products/${id}/active`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_active: isActive }),
  });
  if (!res.ok) throw new Error('修改状态失败');
  return res.json();
}