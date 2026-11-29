import { cookies } from 'next/headers';
import type { ApiResponse, Category, Product, User } from '@/types/product';
import { API_URL, TOKEN_COOKIE, USER_COOKIE } from './config';

/** Usuario actual leído de la cookie "user" (sólo para mostrar en UI). */
export async function getServerUser(): Promise<User | null> {
  const raw = (await cookies()).get(USER_COOKIE)?.value;
  if (!raw) return null;
  for (const candidate of [raw, safeDecode(raw)]) {
    try {
      return JSON.parse(candidate) as User;
    } catch {
      /* intenta la siguiente variante */
    }
  }
  return null;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

async function apiGet<T>(path: string): Promise<T | null> {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!res.ok) return null;
    const json: ApiResponse<T> = await res.json();
    return json.success ? json.data : null;
  } catch (error) {
    console.error(`Error GET ${path}:`, error);
    return null;
  }
}

export async function getProducts(categoryId?: string): Promise<Product[]> {
  const qs = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : '';
  return (await apiGet<Product[]>(`/products${qs}`)) ?? [];
}

export async function getProduct(id: string): Promise<Product | null> {
  return apiGet<Product>(`/products/${encodeURIComponent(id)}`);
}

export async function getCategories(): Promise<Category[]> {
  return (await apiGet<Category[]>('/categories')) ?? [];
}
