"use client";

export function ProductCardSkeleton() {
  return (
    <div className="group relative animate-pulse">
      {/* Image Container */}
      <div className="relative h-[420px] w-full rounded-[2rem] overflow-hidden bg-slate-200 shadow-sm">
        <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
      </div>

      {/* Badge */}
      <div className="absolute top-6 left-6">
        <div className="bg-slate-200 px-4 py-1.5 rounded-full w-24 h-8" />
      </div>

      {/* Arrow */}
      <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-200" />

      {/* Content Area */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="space-y-3">
          <div className="h-3 bg-slate-200 rounded w-16" />
          <div className="h-6 bg-slate-200 rounded w-32" />
          <div className="h-3 bg-slate-200 rounded w-full" />
          <div className="h-3 bg-slate-200 rounded w-20" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
