"use client";

export default function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20 animate-pulse">
      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[85vh] w-full overflow-hidden bg-slate-200">
        <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end pb-8 md:pb-16 lg:pb-20 px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl w-full space-y-4">
            <div className="h-8 bg-slate-300 rounded-full w-32" />
            <div className="h-12 bg-slate-300 rounded w-64" />
            <div className="h-4 bg-slate-300 rounded w-96" />
            <div className="h-4 bg-slate-300 rounded w-80" />
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 py-16 md:py-20 lg:py-28">
        <div className="space-y-16">
          {/* Overview Section */}
          <div className="space-y-6">
            <div className="h-4 bg-slate-200 rounded w-24" />
            <div className="h-8 bg-slate-200 rounded w-96" />
            <div className="space-y-3">
              <div className="h-3 bg-slate-200 rounded" />
              <div className="h-3 bg-slate-200 rounded" />
              <div className="h-3 bg-slate-200 rounded w-96" />
            </div>
          </div>

          {/* Detail Sections */}
          {Array.from({ length: 3 }).map((_, sectionIdx) => (
            <div key={sectionIdx} className="lg:grid lg:grid-cols-2 gap-12 items-center">
              {/* Text */}
              <div className="space-y-6">
                <div className="h-4 bg-slate-200 rounded w-24" />
                <div className="h-8 bg-slate-200 rounded w-48" />
                <div className="space-y-3">
                  <div className="h-3 bg-slate-200 rounded" />
                  <div className="h-3 bg-slate-200 rounded" />
                </div>
                {/* Features */}
                <div className="space-y-2">
                  <div className="h-12 bg-slate-200 rounded" />
                  <div className="h-12 bg-slate-200 rounded" />
                  <div className="h-12 bg-slate-200 rounded" />
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 mt-6 lg:mt-0">
                <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Footer */}
      <section className="mt-24 md:mt-32 lg:mt-48 border-t border-slate-100 bg-slate-50/30 pt-16 md:pt-24 lg:pt-32 pb-12 md:pb-16 lg:pb-20">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12 md:mb-16 lg:mb-20 space-y-3 md:space-y-4 animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-24 mx-auto" />
            <div className="h-8 bg-slate-200 rounded w-48 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-6">
                <div className="relative aspect-[4/5] rounded-lg md:rounded-2xl overflow-hidden bg-slate-200">
                  <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
                </div>
                <div className="px-2 space-y-2">
                  <div className="h-3 bg-slate-200 rounded w-16" />
                  <div className="h-5 bg-slate-200 rounded w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
