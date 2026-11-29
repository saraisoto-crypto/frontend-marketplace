export function ProductCardSkeleton() {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="skeleton aspect-[4/3]" />
      <div className="space-y-3 p-6">
        <div className="skeleton h-5 w-2/3 rounded-full" />
        <div className="skeleton h-3 w-full rounded-full" />
        <div className="skeleton h-3 w-4/5 rounded-full" />
        <div className="flex items-center justify-between pt-4">
          <div className="skeleton h-7 w-28 rounded-full" />
          <div className="skeleton h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="skeleton mb-10 h-9 w-48 rounded-full" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="skeleton aspect-square rounded-3xl" />
        <div className="space-y-5 py-4">
          <div className="skeleton h-7 w-32 rounded-full" />
          <div className="skeleton h-14 w-4/5 rounded-2xl" />
          <div className="skeleton h-12 w-48 rounded-2xl" />
          <div className="skeleton h-4 w-full rounded-full" />
          <div className="skeleton h-4 w-11/12 rounded-full" />
          <div className="skeleton h-4 w-3/4 rounded-full" />
        </div>
      </div>
    </div>
  );
}
