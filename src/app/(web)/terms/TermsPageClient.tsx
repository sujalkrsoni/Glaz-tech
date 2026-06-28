"use client";

import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import { useTermsAndConditions } from "@/app/(web)/hooks/useTermsAndConditions";
import { PolicySkeleton } from "@/app/(web)/skeletons/PolicySkeleton";

function formatDate(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString();
}

export default function TermsPage() {
  const { terms, loading, error } = useTermsAndConditions();

  const effectiveFrom = formatDate(terms?.effectiveFrom);
  const lastUpdated = formatDate(terms?.updatedAt || terms?.createdAt);

  return (
    <div className="min-h-screen bg-white">
      <DynamicHeroSection
        pageName="Terms Conditions"
        description="Please review the terms that apply when using our website and services."
        backgroundImage="/assets/image/hero2.png"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        ctaButton={{ text: "Read Terms", href: "#terms" }}
      />

      <section
        id="terms"
        className="py-14 lg:py-16 max-w-9xl mx-auto px-4 md:px-6 lg:px-8"
      >
        {loading && !error ? (
          <PolicySkeleton />
        ) : error ? (
          <div className="max-w-4xl mx-auto text-center py-16">
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">
              Unable to load terms &amp; conditions
            </h2>
            <p className="text-slate-500 text-sm">Error: {error}</p>
          </div>
        ) : !terms ? (
          <div className="max-w-9xl mx-auto text-center py-16">
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">
              Terms &amp; conditions not available
            </h2>
            <p className="text-slate-500 text-sm">Please check back later.</p>
          </div>
        ) : (
          <div className="max-w-9xl mx-auto">
            <div className="mb-10">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
                {terms.title || "Terms & Conditions"}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                {terms.version ? (
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
                    Version {terms.version}
                  </span>
                ) : null}
                {effectiveFrom ? (
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
                    Effective {effectiveFrom}
                  </span>
                ) : null}
                {lastUpdated ? (
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
                    Updated {lastUpdated}
                  </span>
                ) : null}
              </div>
            </div>

            <div
              className="text-slate-600 text-[15px] leading-relaxed [&_p]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_strong]:font-semibold [&_strong]:text-slate-900 [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 [&_li]:mb-2 [&_a]:text-cyan-600 [&_a]:font-semibold [&_a:hover]:text-cyan-500 [&_img]:max-w-full [&_img]:h-auto"
              dangerouslySetInnerHTML={{ __html: terms.content }}
            />
          </div>
        )}
      </section>
    </div>
  );
}
