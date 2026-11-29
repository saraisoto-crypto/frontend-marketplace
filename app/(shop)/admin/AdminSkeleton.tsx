export default function AdminSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 space-y-3">
        <div className="skeleton h-4 w-32 rounded-full" />
        <div className="skeleton h-14 w-64 rounded-2xl" />
      </div>
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="skeleton h-32 rounded-3xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="skeleton h-[560px] rounded-3xl lg:col-span-2" />
        <div className="glass space-y-4 rounded-3xl p-6 lg:col-span-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="skeleton h-12 w-12 rounded-xl" />
              <div className="skeleton h-4 flex-1 rounded-full" />
              <div className="skeleton h-4 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
