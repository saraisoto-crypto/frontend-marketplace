import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/format';
import ProductImage from './ProductImage';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link
      href={`/products/${product.id}`}
      style={{ animationDelay: `${Math.min(index, 12) * 50}ms` }}
      className="group glass relative flex animate-fade-up flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/30 hover:bg-white/[0.07] hover:shadow-[0_24px_60px_-20px_rgba(212,255,58,0.25)]"
    >
      {/* brillo superior en hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02]">
        <ProductImage
          src={product.imageUrl}
          alt={product.nombre}
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        {product.category && (
          <span className="absolute left-4 top-4 rounded-full border border-coral/30 bg-ink/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-coral backdrop-blur-md">
            {product.category.nombre}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold tracking-tight text-white">
          {product.nombre}
        </h2>
        {product.descripcion && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/50">
            {product.descripcion}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between pt-6">
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            {formatPrice(product.precio)}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink group-hover:shadow-[0_0_24px_rgba(212,255,58,0.5)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
