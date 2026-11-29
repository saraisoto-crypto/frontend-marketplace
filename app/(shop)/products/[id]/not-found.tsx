import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
      <span className="font-display text-8xl font-bold tracking-[-0.05em] text-coral">404</span>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
        Producto no encontrado
      </h1>
      <p className="mt-3 text-white/50">Puede que haya sido eliminado o que el enlace sea incorrecto.</p>
      <Link href="/" className="btn-lime mt-8 h-11 px-6">
        Volver al catálogo
      </Link>
    </div>
  );
}
