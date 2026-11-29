import { ProductGridSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="space-y-6 pb-16 pt-16 sm:pt-24 lg:pb-24 lg:pt-32">
        <div className="skeleton h-7 w-56 rounded-full" />
        <div className="skeleton h-24 w-4/5 rounded-3xl sm:h-32" />
        <div className="skeleton h-24 w-3/5 rounded-3xl sm:h-32" />
      </div>
      <div className="mb-8 flex gap-2 border-t border-white/10 pt-10">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="skeleton h-9 w-24 rounded-full" />
        ))}
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
