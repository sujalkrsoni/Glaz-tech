"use client";

export function PolicySkeleton() {
  return (
    <div className="max-w-4xl mx-auto animate-pulse">
      <div className="space-y-3 mb-10">
        <div className="h-10 bg-slate-200 rounded w-2/3" />
        <div className="h-4 bg-slate-200 rounded w-1/3" />
        <div className="flex gap-3 pt-4">
          <div className="h-6 bg-slate-200 rounded-full w-24" />
          <div className="h-6 bg-slate-200 rounded-full w-28" />
          <div className="h-6 bg-slate-200 rounded-full w-32" />
        </div>
      </div>

      <div className="space-y-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`h-4 bg-slate-200 rounded ${
              i % 5 === 0 ? "w-5/6" : "w-full"
            }`}
          />
        ))}
        <div className="h-4 bg-slate-200 rounded w-2/3 mt-8" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={`p-${i}`} className="h-4 bg-slate-200 rounded w-full" />
        ))}
      </div>
    </div>
  );
}

