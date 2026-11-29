'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { login } from '@/lib/auth-api';
import { homeForRole } from '@/lib/jwt';
import { FormError, FormField, PasswordField, Spinner } from '@/components/auth/FormField';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@marketplace.com', password: 'Admin123!', color: 'text-lime' },
  { label: 'Cliente', email: 'cliente@marketplace.com', password: 'Cliente123!', color: 'text-coral' },
];

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (!email.trim()) next.email = 'Ingresa tu correo';
    else if (!EMAIL_RE.test(email)) next.email = 'Correo no válido';
    if (!password) next.password = 'Ingresa tu contraseña';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      toast.success(`Bienvenido, ${user.nombre || user.email}`);
      router.replace(homeForRole(user.role));
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al iniciar sesión';
      setServerError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  const fillDemo = (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setErrors({});
    setServerError(null);
  };

  return (
    <>
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Bienvenido de vuelta
      </h1>
      <p className="mt-3 text-white/50">Inicia sesión para explorar el catálogo.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
        <FormError message={serverError} />
        <FormField
          id="email"
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <PasswordField
          id="password"
          label="Contraseña"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <button type="submit" disabled={loading} className="btn-lime h-12 w-full text-base">
          {loading ? (
            <>
              <Spinner /> Ingresando…
            </>
          ) : (
            'Iniciar sesión'
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-white/50">
        ¿No tienes cuenta?{' '}
        <Link href="/register" className="font-medium text-lime underline-offset-4 hover:underline">
          Regístrate
        </Link>
      </p>

      <div className="glass mt-10 rounded-2xl p-4">
        <p className="mb-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
          Credenciales de prueba
        </p>
        <div className="space-y-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.email}
              type="button"
              onClick={() => fillDemo(acc)}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2 text-left text-sm transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
            >
              <span className="min-w-0">
                <span className={`mr-2 font-semibold ${acc.color}`}>{acc.label}</span>
                <span className="break-all text-white/70">{acc.email}</span>
                <span className="text-white/30"> / </span>
                <span className="font-mono text-white/70">{acc.password}</span>
              </span>
              <span className="shrink-0 text-xs text-white/30 transition-colors group-hover:text-lime">
                Usar →
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
