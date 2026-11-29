import type { Metadata } from 'next';
import AuthShell from '@/components/auth/AuthShell';
import LoginForm from './LoginForm';

export const metadata: Metadata = { title: 'Iniciar sesión — ProductStore' };

export default function LoginPage() {
  return (
    <AuthShell quote="La noche es" quoteAccent="para descubrir.">
      <LoginForm />
    </AuthShell>
  );
}
