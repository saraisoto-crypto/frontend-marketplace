'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { register } from '@/lib/auth-api';
import { homeForRole } from '@/lib/jwt';
import { FormError, FormField, PasswordField, Spinner } from '@/components/auth/FormField';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<'nombre' | 'email' | 'password' | 'confirm', string>>;

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next: Errors = {};
    if (form.nombre.trim().length < 2) next.nombre = 'Ingresa tu nombre (mín. 2 caracteres)';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Correo no válido';
    if (form.password.length < 6) next.password = 'Mínimo 6 caracteres';
    if (form.confirm !== form.password) next.confirm = 'Las contraseñas no coinciden';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await register(form.nombre.trim(), form.email.trim(), form.password);
      toast.success('¡Cuenta creada! Bienvenido a ProductStore');
      router.replace(homeForRole(user.role));
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al registrarse';
      setServerError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Crea tu cuenta
      </h1>
      <p className="mt-3 text-white/50">Únete y descubre la tecnología que se siente.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
        <FormError message={serverError} />
        <FormField
          id="nombre"
          label="Nombre"
          autoComplete="name"
          placeholder="Tu nombre"
          value={form.nombre}
          onChange={set('nombre')}
          error={errors.nombre}
        />
        <FormField
          id="email"
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={form.email}
          onChange={set('email')}
          error={errors.email}
        />
        <PasswordField
          id="password"
          label="Contraseña"
          autoComplete="new-password"
          placeholder="Mínimo 6 caracteres"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
        />
        <PasswordField
          id="confirm"
          label="Confirmar contraseña"
          autoComplete="new-password"
          placeholder="Repite tu contraseña"
          value={form.confirm}
          onChange={set('confirm')}
          error={errors.confirm}
        />
        <button type="submit" disabled={loading} className="btn-lime h-12 w-full text-base">
          {loading ? (
            <>
              <Spinner /> Creando cuenta…
            </>
          ) : (
            'Crear cuenta'
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-white/50">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-lime underline-offset-4 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
