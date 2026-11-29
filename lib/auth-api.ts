'use client';

import type { User } from '@/types/product';
import { API_URL } from './config';
import { setSession } from './auth';
import { decodeJwt } from './jwt';

interface AuthResult {
  token: string;
  user: User;
}

type Json = Record<string, unknown>;

/** Extrae token y usuario de las formas de respuesta más comunes del backend. */
function extractAuth(json: Json): AuthResult | null {
  const data = (json.data && typeof json.data === 'object' ? json.data : json) as Json;
  const token = (data.token ?? data.accessToken ?? json.token) as string | undefined;
  if (!token) return null;

  let user = (data.user ?? json.user) as User | undefined;
  if (!user) {
    const p = decodeJwt(token);
    if (!p) return null;
    user = {
      id: Number(p.id ?? p.sub ?? 0),
      nombre: String(p.nombre ?? p.name ?? p.email ?? ''),
      email: String(p.email ?? ''),
      role: p.role === 'ADMIN' ? 'ADMIN' : 'CUSTOMER',
    };
  }
  return { token, user };
}

async function post(path: string, body: unknown): Promise<Json> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. ¿Está el backend encendido?');
  }

  const json = (await res.json().catch(() => ({}))) as Json;
  if (!res.ok || json.success === false) {
    const msg =
      (typeof json.message === 'string' && json.message) ||
      (res.status === 401 ? 'Credenciales incorrectas' : `Error ${res.status}`);
    throw new Error(msg);
  }
  return json;
}

export async function login(email: string, password: string): Promise<User> {
  const json = await post('/auth/login', { email, password });
  const auth = extractAuth(json);
  if (!auth) throw new Error('Respuesta inesperada del servidor');
  setSession(auth.token, auth.user);
  return auth.user;
}

export async function register(nombre: string, email: string, password: string): Promise<User> {
  const json = await post('/auth/register', { nombre, email, password });
  const auth = extractAuth(json);
  if (auth) {
    setSession(auth.token, auth.user);
    return auth.user;
  }
  // Si el registro no devuelve token, iniciamos sesión con las mismas credenciales.
  return login(email, password);
}
