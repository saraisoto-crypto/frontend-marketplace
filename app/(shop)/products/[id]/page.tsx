import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductImage from '@/components/ProductImage';
import { formatPrice } from '@/lib/format';
import { getProduct } from '@/lib/server';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product ? `${product.nombre} — ProductStore` : 'Producto — ProductStore' };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Link href="/" className="btn-ghost group mb-10 h-10 px-4 text-sm">
        <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
        Volver al catálogo
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="group glass relative animate-fade-up overflow-hidden rounded-3xl">
          <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-lime/20 via-transparent to-coral/20 opacity-60" />
          <ProductImage
            src={product.imageUrl}
            alt={product.nombre}
            className="relative aspect-square h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div className="flex animate-fade-up flex-col py-2 [animation-delay:100ms] lg:py-6">
          {product.category && (
            <Link
              href={`/?category=${product.category.id}`}
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-coral transition-colors duration-300 hover:bg-coral/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              {product.category.nombre}
            </Link>
          )}

          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl">
            {product.nombre}
          </h1>

          <div className="glass mt-8 inline-flex w-fit flex-col rounded-2xl px-6 py-4">
            <span className="text-xs uppercase tracking-[0.2em] text-white/40">Precio</span>
            <span className="font-display text-4xl font-bold tracking-tight text-lime drop-shadow-[0_0_24px_rgba(212,255,58,0.35)] sm:text-5xl">
              {formatPrice(product.precio)}
            </span>
          </div>

          {product.descripcion && (
            <div className="mt-10">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Descripción
              </h2>
              <p className="max-w-prose text-lg leading-relaxed text-white/70">
                {product.descripcion}
              </p>
            </div>
          )}

          <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-white/10 pt-8 text-sm">
            <div>
              <dt className="text-white/40">Código</dt>
              <dd className="mt-1 font-mono text-white/80">#{String(product.id).padStart(4, '0')}</dd>
            </div>
            <div>
              <dt className="text-white/40">Disponibilidad</dt>
              <dd className="mt-1 inline-flex items-center gap-2 text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> En stock
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
