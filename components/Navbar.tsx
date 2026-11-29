'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import type { User } from '@/types/product';
import { logout } from '@/lib/auth';
import Logo from './Logo';
import RoleBadge from './RoleBadge';

export default function Navbar({ user }: { user: User | null }) {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: '/', label: 'Productos', active: pathname === '/' || pathname.startsWith('/products') },
    ...(user?.role === 'ADMIN'
      ? [{ href: '/admin', label: 'Admin', active: pathname.startsWith('/admin') }]
      : []),
  ];

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada');
    router.push('/login');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/60 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 sm:gap-10">
          <Logo />
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.active ? 'page' : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300 ${
                    link.active
                      ? 'bg-white/[0.08] text-lime'
                      : 'text-white/55 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              <span className="max-w-[160px] truncate text-sm text-white/70">{user.nombre}</span>
              <RoleBadge role={user.role} />
            </div>
            <div className="sm:hidden">
              <RoleBadge role={user.role} />
            </div>
            <button
              onClick={handleLogout}
              className="btn-ghost h-9 px-3 text-sm sm:px-4"
              aria-label="Cerrar sesión"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
