import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getValidPayload, homeForRole } from '@/lib/jwt';
import { TOKEN_COOKIE, USER_COOKIE } from '@/lib/config';
import type { Role } from '@/types/product';

/**
 * Matriz de acceso:
 *  - Sin sesión: sólo /login y /register
 *  - CUSTOMER:   /, /products/[id]
 *  - ADMIN:      /, /products/[id], /admin
 */
const AUTH_ROUTES = ['/login', '/register'];

const isProductDetail = (path: string) => /^\/products\/[^/]+\/?$/.test(path);
const isAdminRoute = (path: string) => path === '/admin' || path.startsWith('/admin/');

function canAccess(role: Role, path: string): boolean {
  if (path === '/' || isProductDetail(path)) return true;
  if (isAdminRoute(path)) return role === 'ADMIN';
  return false;
}

function redirectTo(request: NextRequest, path: string) {
  return NextResponse.redirect(new URL(path, request.url));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const payload = getValidPayload(token);
  const role: Role | undefined =
    payload?.role === 'ADMIN' || payload?.role === 'CUSTOMER' ? payload.role : undefined;
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  // ---- Sin sesión válida ----
  if (!role) {
    if (isAuthRoute) return NextResponse.next();

    const response = redirectTo(request, '/login');
    // Si había un token inválido o expirado, lo limpiamos.
    if (token) {
      response.cookies.delete(TOKEN_COOKIE);
      response.cookies.delete(USER_COOKIE);
    }
    return response;
  }

  // ---- Con sesión ----
  if (isAuthRoute) return redirectTo(request, homeForRole(role));

  if (!canAccess(role, pathname)) {
    // CUSTOMER en /admin (o cualquier ruta no permitida) -> "/"
    return redirectTo(request, role === 'ADMIN' ? '/admin' : '/');
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Todas las rutas excepto:
     * - _next/static, _next/image (assets de Next)
     * - favicon.ico y otros archivos de metadatos
     * - archivos de imagen estáticos
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico)$).*)',
  ],
};
