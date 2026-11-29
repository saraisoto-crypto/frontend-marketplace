# 🌙 Mini Marketplace — Frontend

Frontend del **Mini Marketplace** desarrollado con **Next.js (App Router), TypeScript y Tailwind CSS**. Consume la API del [backend-marketplace](https://github.com/saraisoto-crypto/backend-marketplace) e incluye login, registro, rutas protegidas por rol y filtro por categorías.

> Laboratorio GLAB-S15 — Desarrollo de Aplicaciones Web Avanzado (Tecsup)

## ✨ Características

- 🎨 Diseño editorial nocturno con glassmorphism y acentos lima/coral
- 🔐 Inicio de sesión y registro con JWT guardado en cookies
- 🛡️ Middleware de rutas según el rol del usuario
- 🏷️ Filtro de productos por categorías
- 🖼️ Productos con imagen, categoría y precio en soles
- 🧑‍💼 Panel de administración con CRUD completo y estadísticas
- 📱 Diseño responsive

## 🚀 Tecnologías

- Next.js (App Router) + TypeScript
- Tailwind CSS
- js-cookie y sonner (notificaciones)
- Despliegue en Vercel

## 🛡️ Matriz de acceso

| Rol        | Páginas                                   |
|------------|-------------------------------------------|
| Sin sesión | `/login`, `/register`                     |
| CUSTOMER   | `/`, `/products/[id]`                     |
| ADMIN      | `/`, `/products/[id]`, `/admin`           |

Un CUSTOMER que intenta entrar a `/admin` es redirigido a `/`.

## 📁 Estructura

```
app/
├── login/              # Inicio de sesión
├── register/           # Registro
├── products/[id]/      # Detalle de producto
├── admin/              # Panel de administración (ADMIN)
├── layout.tsx
└── page.tsx            # Catálogo con filtro por categorías
components/             # Navbar, Footer y componentes de UI
lib/auth.ts             # Helpers de sesión y authFetch
types/product.ts        # Tipos: Product, Category, User, ApiResponse
```

## ⚙️ Instalación

```bash
git clone https://github.com/saraisoto-crypto/frontend-marketplace.git
cd frontend-marketplace
npm install
```

Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Ejecuta:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El backend debe estar corriendo.

## 🔑 Usuarios de prueba

| Rol      | Email                    | Contraseña  |
|----------|--------------------------|-------------|
| ADMIN    | admin@marketplace.com    | Admin123!   |
| CUSTOMER | cliente@marketplace.com  | Cliente123! |

## 🌐 Despliegue

- **Frontend:** Vercel
- **Backend:** Render
- **Base de datos:** Railway (MySQL)

En Vercel se configura la variable:
```env
NEXT_PUBLIC_API_URL=https://tu-backend.onrender.com/api
```

## 👩‍💻 Autora

**Sarai Soto López** — Tecsup, Diseño y Desarrollo de Software
