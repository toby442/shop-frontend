import type { Product, Category, ProductInput } from '../types';
import { getToken, logout } from './auth';

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

async function handleResponse(res: Response, fallback: string) {
  if (res.status === 401) {
    logout();
    window.location.href = '/login';
    throw new Error('请重新登录');
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || fallback);
  }
  return res.json();
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  return handleResponse(res, '获取商品列表失败');
}

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch('/api/products?all=true');
  return handleResponse(res, '获取商品列表失败');
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`);
  return handleResponse(res, '获取商品失败');
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch('/api/categories');
  return handleResponse(res, '获取分类失败');
}

export async function createProduct(data: ProductInput): Promise<Product> {
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res, '新增商品失败');
}

export async function updateProduct(id: string, data: ProductInput): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res, '修改商品失败');
}

export async function setProductActive(id: number, isActive: boolean) {
  const res = await fetch(`/api/products/${id}/active`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ is_active: isActive }),
  });
  return handleResponse(res, '修改状态失败');
}