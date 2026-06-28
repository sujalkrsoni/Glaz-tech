"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import { useGallery } from "@/app/(web)/hooks/useGallery";
import { CategoryGridSkeleton } from "@/app/(web)/skeletons/CategorySkeleton";

export default function ProjectPage() {
  const { products, loading, error } = useGallery();

  // Debug logs
  console.log("Gallery Page - Products:", products);
  console.log("Gallery Page - Loading:", loading);
  console.log("Gallery Page - Error:", error);

  // Flatten all images from products into gallery items
  const galleryItems = Array.isArray(products) ? products.flatMap(product => 
    (Array.isArray(product.images) ? product.images : []).map((image, idx) => ({
      image,
      productName: product.name,
      productSlug: product.slug,
      description: product.shortDescription || product.name,
      id: `${product._id}-${idx}`,
    }))
  ) : [];

  console.log("Gallery Items:", galleryItems);
  return (
    <div className="min-h-screen bg-white">
      <DynamicHeroSection
        pageName="Global Portfolio"
        description="A showcase of 20+ landmark installations redefining architectural glass engineering."
        backgroundImage="/assets/image/gallery1.png"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        ctaButton={{ text: "Explore Gallery", href: "#portfolio" }}
      />

      <section
        id="portfolio"
        className="py-14 lg:py-16 max-w-9xl mx-auto px-4 md:px-6 lg:px-8"
      >
        <div>
          <div className="mb-20 space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-cyan-600 font-bold tracking-[0.5em] uppercase text-[10px] block"
            >
              Featured Works
            </motion.span>
            <h2 className="text-5xl md:text-8xl font-light tracking-tighter leading-[0.9] text-slate-900">
              Engineering{" "}
              <span className="italic font-serif text-slate-400">
                Grandeur.
              </span>
            </h2>
          </div>

          {/* THE HYBRID GRID ENGINE */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10 auto-rows-[340px] grid-flow-dense">
            {loading && !error ? (
              <>
                <div className="col-span-full">
                  <p className="text-xs text-slate-400 mb-4">Loading...</p>
                </div>
                <CategoryGridSkeleton count={12} />
              </>
            ) : error ? (
              <div className="col-span-full text-center py-16">
                <p className="text-slate-400">Error: {error}</p>
              </div>
            ) : galleryItems && galleryItems.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <p className="text-slate-400">No gallery images available ({products.length} products)</p>
              </div>
            ) : galleryItems && galleryItems.length > 0 ? (
              galleryItems.map((item, index) => {
                // Featured pattern for top 6 items
                let colSpan = "lg:col-span-4";
                let rowSpan = "row-span-1";

                if (index < 6) {
                  if (index === 0) colSpan = "lg:col-span-8";
                  if (index === 1) {
                    colSpan = "lg:col-span-4";
                    rowSpan = "row-span-2";
                  }
                  if (index === 3) colSpan = "lg:col-span-8";
                } else {
                  colSpan = "lg:col-span-4";
                  rowSpan = "row-span-1";
                }

                return (
                  <Link
                    key={item.id}
                    href={`/product/${item.productSlug}`}
                    className={`block h-full ${colSpan} ${rowSpan}`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
                      className="group relative h-full w-full rounded-[2.5rem] overflow-hidden bg-slate-50 cursor-pointer"
                    >
                      <Image
                        src={item.image || "/assets/image/hero1.png"}
                        alt={item.productName}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-80 group-hover:opacity-95 transition-all duration-700" />

                      <div className="absolute inset-0 p-8 flex flex-col justify-end overflow-hidden">
                        <div className="transform translate-y-16 group-hover:translate-y-0 transition-transform duration-700 ease-[0.33,1,0.68,1]">
                          <h3
                            className={`${colSpan === "lg:col-span-8" ? "text-3xl md:text-5xl" : "text-2xl"} font-bold text-white tracking-tighter mb-4 leading-none`}
                          >
                            {item.productName}
                          </h3>

                          <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                            <p className="text-slate-300 text-xs leading-relaxed mb-8 line-clamp-2 max-w-sm">
                              {item.description}
                            </p>

                            <div className="group/btn relative inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/30 text-[9px] font-black uppercase tracking-[0.3em] text-white overflow-hidden transition-all">
                              <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                              <span className="relative z-10 group-hover/btn:text-slate-900 flex items-center gap-2 transition-colors">
                                View Product <ArrowUpRight size={14} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                );
              })
            ) : (
              <div className="col-span-full text-center py-16">
                <p className="text-slate-400">No images to display</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER STATS */}
      <section className="bg-slate-50 py-32 border-y border-slate-100">
        <div className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
          {[
            { val: "20+", label: "Installations" },
            { val: "Dubai", label: "Studio Hub" },
            { val: "100k+", label: "Tested Cycles" },
            { val: "99%", label: "Efficiency" },
          ].map((stat, i) => (
            <div key={i} className="space-y-4">
              <p className="text-5xl font-light tracking-tighter text-slate-900">
                {stat.val}
              </p>
              <div className="h-[1px] w-12 bg-cyan-500 mx-auto" />
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
