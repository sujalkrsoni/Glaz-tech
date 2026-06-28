"use client";

export function CategoryCardSkeleton() {
  return (
    <div className="group block space-y-6 md:space-y-8 animate-pulse">
      {/* Image Container */}
      <div className="relative aspect-[4/5] rounded-lg md:rounded-2xl lg:rounded-[2.5rem] overflow-hidden shadow-sm bg-slate-200">
        <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
      </div>

      {/* Text Content */}
      <div className="px-2 md:px-3 space-y-3">
        <div className="h-3 bg-slate-200 rounded w-20" />
        <div className="h-5 bg-slate-200 rounded w-32" />
      </div>
    </div>
  );
}

export function CategoryGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CategoryFilterSkeleton() {
  return (
    <div className="mb-10 md:mb-14 lg:mb-16 border-b border-slate-100 pb-6 md:pb-8 animate-pulse">
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-4 md:gap-6 lg:gap-x-10 min-w-min pb-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-4 bg-slate-200 rounded w-20 shrink-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
