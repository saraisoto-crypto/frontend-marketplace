import { Suspense } from 'react';
import CategoryFilter from '@/components/CategoryFilter';
import ProductCard from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/Skeletons';
import { getCategories, getProducts } from '@/lib/server';

async function ProductGrid({ categoryId }: { categoryId?: string }) {
  const products = await getProducts(categoryId);

  if (products.length === 0) {
    return (
      <div className="glass flex flex-col items-center rounded-3xl px-6 py-20 text-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-coral/30 bg-coral/10 text-2xl text-coral">
          ∅
        </span>
        <p className="font-display text-xl font-semibold text-white">Nada por aquí todavía</p>
        <p className="mt-2 text-sm text-white/50">
          No hay productos {categoryId ? 'en esta categoría' : 'disponibles'}.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { category } = await searchParams;
  const categoryId = typeof category === 'string' && category ? category : undefined;

  const [categories, allProducts] = await Promise.all([getCategories(), getProducts()]);
  const activeCategory = categories.find((c) => String(c.id) === categoryId);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* HERO */}
      <section className="relative pb-16 pt-16 sm:pt-24 lg:pb-24 lg:pt-32">
        <div className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-lime/10 blur-[100px]" />
        <p className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/60 backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
          Nueva colección disponible
        </p>
        <h1 className="animate-fade-up font-display text-[clamp(3rem,10vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-white [animation-delay:80ms]">
          Tecnología
          <br />
          que se <span className="text-lime">siente.</span>
        </h1>
        <div className="mt-10 flex animate-fade-up flex-col gap-8 [animation-delay:160ms] sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/55">
            Equipos seleccionados para quienes trabajan, crean y juegan de noche. Diseño, potencia y
            precio justo en un solo lugar.
          </p>
          <dl className="flex gap-10">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/40">Productos</dt>
              <dd className="font-display text-5xl font-bold tracking-tight text-white">
                {allProducts.length}
                <span className="text-lime">+</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/40">Categorías</dt>
              <dd className="font-display text-5xl font-bold tracking-tight text-white">
                {categories.length}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-6 border-t border-white/10 pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {activeCategory ? activeCategory.nombre : 'Todo el catálogo'}
            </h2>
            {activeCategory?.descripcion && (
              <p className="hidden max-w-sm text-right text-sm text-white/45 md:block">
                {activeCategory.descripcion}
              </p>
            )}
          </div>
          <CategoryFilter categories={categories} activeId={categoryId} />
        </div>

        <Suspense key={categoryId ?? 'all'} fallback={<ProductGridSkeleton />}>
          <ProductGrid categoryId={categoryId} />
        </Suspense>
      </section>
    </div>
  );
}
