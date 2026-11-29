export interface Category {
  id: number;
  nombre: string;
  descripcion?: string;
}

export interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
  categoryId?: number;
  imageUrl?: string;
  category?: Category;
  createdAt?: string;
  updatedAt?: string;
}

export type Role = 'CUSTOMER' | 'ADMIN';

export interface User {
  id: number;
  nombre: string;
  email: string;
  role: Role;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
