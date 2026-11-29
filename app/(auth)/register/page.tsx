import type { Metadata } from 'next';
import AuthShell from '@/components/auth/AuthShell';
import RegisterForm from './RegisterForm';

export const metadata: Metadata = { title: 'Crear cuenta — ProductStore' };

export default function RegisterPage() {
  return (
    <AuthShell quote="Tu próxima obsesión" quoteAccent="empieza aquí.">
      <RegisterForm />
    </AuthShell>
  );
}
