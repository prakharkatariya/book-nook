// lib/api.ts
import type { Category } from '@/lib/types';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: Category; // <- use union here
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ListResponse {
  products: Product[];
  pagination: Pagination;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Array<{ field?: string; message: string }>;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function request<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
    // Important for client components; avoid Next.js caching
    cache: 'no-store',
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || `Request failed: ${res.status}`);
  }
  return json;
}

export const api = {
  list: async (params: Record<string, string | number | undefined> = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') sp.append(k, String(v));
    });
    const qs = sp.toString();
    const r = await fetch(`/api/products${qs ? `?${qs}` : ''}`, { cache: 'no-store' });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.message || 'Failed to load');
    return j;
  },
  create: async (body: any) => {
    const r = await fetch(`/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.message || 'Create failed');
    return j;
  },
  update: async (id: string, body: any) => {
    const r = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.message || 'Update failed');
    return j;
  },
  remove: async (id: string) => {
    const r = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.message || 'Delete failed');
    return j;
  }
};

