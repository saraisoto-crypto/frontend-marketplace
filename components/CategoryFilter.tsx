import Link from 'next/link';
import type { Category } from '@/types/product';

export default function CategoryFilter({
  categories,
  activeId,
}: {
  categories: Category[];
  activeId?: string;
}) {
  const chips = [{ id: undefined as number | undefined, nombre: 'Todas' }, ...categories];

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none]">
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {chips.map((c) => {
          const active = c.id === undefined ? !activeId : String(c.id) === activeId;
          return (
            <Link
              key={c.id ?? 'all'}
              href={c.id === undefined ? '/' : `/?category=${c.id}`}
              scroll={false}
              aria-current={active ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active
                  ? 'border-lime bg-lime text-ink shadow-[0_0_24px_-4px_rgba(212,255,58,0.6)]'
                  : 'border-white/10 bg-white/[0.04] text-white/60 hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {c.nombre}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
