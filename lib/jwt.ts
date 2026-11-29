import type { Role } from '@/types/product';

export interface JwtPayload {
  sub?: string | number;
  id?: number;
  email?: string;
  role?: Role;
  exp?: number;
  iat?: number;
  [key: string]: unknown;
}

/**
 * Decodifica (sin verificar la firma) el payload de un JWT.
 * Funciona en navegador, Node y en el runtime de proxy.
 * La verificación real de la firma la hace siempre el backend.
 */
export function decodeJwt(token: string | undefined | null): JwtPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    base64 += '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const payload = JSON.parse(json);
    return payload && typeof payload === 'object' ? (payload as JwtPayload) : null;
  } catch {
    return null;
  }
}

/** Devuelve el payload sólo si el token es decodificable y no ha expirado. */
export function getValidPayload(token: string | undefined | null): JwtPayload | null {
  const payload = decodeJwt(token);
  if (!payload) return null;
  if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
    return null;
  }
  return payload;
}

export function homeForRole(role: Role | undefined): string {
  return role === 'ADMIN' ? '/admin' : '/';
}
