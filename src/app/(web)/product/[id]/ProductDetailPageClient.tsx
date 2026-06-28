"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useProductDetail } from "@/app/(web)/hooks/useProductDetail";
import ProductDetailSkeleton from "@/app/(web)/skeletons/ProductDetailSkeleton";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const productSlug = params.id as string;
  const { product, relatedProducts, loading, error } = useProductDetail(productSlug);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Handle image array fallback
  const displayImages =
    product?.images && product.images.length > 0
      ? product.images
      : [product?.mainImage || "/assets/image/about1.png"];

  const canNavigate = displayImages.length > 1;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? displayImages.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === displayImages.length - 1 ? 0 : prev + 1,
    );
  };

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-serif italic text-slate-400 mb-4">
            Product Not Found
          </h1>
          <Link
            href="/product"
            className="text-cyan-600 font-bold uppercase tracking-widest text-xs border-b border-cyan-600 pb-1"
          >
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[85vh] w-full overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={displayImages[currentImageIndex]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end pb-8 md:pb-16 lg:pb-20 px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="inline-block px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-cyan-600 text-white text-[8px] md:text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6 shadow-2xl">
                {product.category.name}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-light tracking-tighter leading-[0.9] text-white mb-4 md:mb-6">
                {product.name.split(" ").map((word, i) => (
                  <span key={i}>
                    {i === 1 ? (
                      <span className="italic font-serif text-slate-300">
                        {word}{" "}
                      </span>
                    ) : (
                      <span>{word} </span>
                    )}
                  </span>
                ))}
              </h1>
              <p className="text-xs md:text-base lg:text-lg xl:text-xl text-slate-200 max-w-2xl font-light leading-relaxed border-l border-cyan-500 pl-3 md:pl-6">
                {product.shortDescription}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Carousel Indicators */}
        {canNavigate && (
          <div className="absolute bottom-4 md:bottom-8 lg:bottom-10 right-4 md:right-8 lg:right-16 z-40 flex items-center gap-2 md:gap-6 flex-col sm:flex-row">
            <div className="flex gap-1.5 md:gap-2">
              {displayImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`h-0.5 md:h-1 rounded-full transition-all duration-500 ${i === currentImageIndex ? "w-8 md:w-12 bg-cyan-500" : "w-2 md:w-3 bg-white/30"}`}
                />
              ))}
            </div>
            <div className="flex gap-2 md:gap-3">
              <button
                onClick={handlePrevImage}
                className="p-2 md:p-3 lg:p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md"
              >
                <ChevronLeft size={16} className="md:size-[20px]" />
              </button>
              <button
                onClick={handleNextImage}
                className="p-2 md:p-3 lg:p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md"
              >
                <ChevronRight size={16} className="md:size-[20px]" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. MAIN SPECIFICATIONS & ZIG-ZAG SECTIONS */}
      <div className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8 pt-16 md:pt-24 lg:pt-32">
        <div className="grid grid-cols-1 gap-12 md:gap-16 lg:gap-20 xl:gap-24">
          {/* Main Content Column */}
          <div className="space-y-20 md:space-y-24 lg:space-y-32">
            {/* Overview Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 md:w-12 h-[1px] bg-cyan-600" />
                <h2 className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-slate-400 font-sans">
                  Architectural Insight
                </h2>
              </div>
              <p className="text-xl md:text-3xl lg:text-4xl text-slate-800 leading-[1.1] font-light italic font-serif">
                {product.longDescription}
              </p>
            </motion.div>

            {/* Zig-Zag Dynamic Details */}
            {product.details?.map((detail, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col gap-8 md:gap-12 lg:gap-16 xl:gap-20 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* TEXT SIDE */}
                  <div className="flex-1 space-y-6 md:space-y-8 lg:space-y-10">
                    <div className="space-y-2 md:space-y-3">
                      <span className="text-cyan-600 text-[8px] md:text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em]">
                        {detail.heading || "Engineering Phase"}
                      </span>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-slate-900 leading-tight md:leading-none">
                        {detail.name}
                      </h3>
                    </div>

                    <div
                      className="text-slate-500 leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg font-light prose prose-cyan max-w-none"
                      dangerouslySetInnerHTML={{ __html: detail.description }}
                    />

                    {/* Features List */}
                    {detail.features && (
                      <div className="grid grid-cols-1 gap-3 md:gap-4 pt-4 md:pt-6">
                        {detail.features.map((feature, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-lg md:rounded-xl lg:rounded-2xl bg-slate-50 border border-slate-100 group/item transition-colors hover:bg-white hover:border-cyan-100"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-cyan-500 mt-0.5 shrink-0 md:size-[18px]"
                            />
                            <span className="text-[11px] md:text-xs lg:text-sm font-medium text-slate-700">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* IMAGE SIDE */}
                  <div className="flex-1">
                    <div className="relative aspect-[4/5] rounded-2xl md:rounded-3xl lg:rounded-[3rem] overflow-hidden shadow-xl md:shadow-2xl bg-slate-100 group">
                      <Image
                        src={displayImages[index % displayImages.length]}
                        alt={detail.name}
                        fill
                        className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                      />
                      {/* Frame Overlay */}
                      <div className="absolute inset-4 md:inset-5 lg:inset-6 border border-white/20 rounded-xl md:rounded-2xl lg:rounded-[2.2rem] pointer-events-none" />
                      <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors duration-700" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. RELATED PRODUCTS FOOTER */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 md:mt-32 lg:mt-48 border-t border-slate-100 bg-slate-50/30 pt-16 md:pt-24 lg:pt-32 pb-12 md:pb-16 lg:pb-20">
          <div className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16 lg:mb-20 space-y-3 md:space-y-4">
              <h2 className="text-[8px] md:text-[9px] lg:text-xs font-bold uppercase tracking-[0.5em] text-cyan-600">
                Explore More
              </h2>
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic font-serif text-slate-400">
                Related Collections
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {relatedProducts.slice(0, 3).map((item, i) => (
                <Link
                  key={i}
                  href={`/product/${item.slug}`}
                  className="group block space-y-6 md:space-y-8"
                >
<div className="relative aspect-[4/5] rounded-lg md:rounded-2xl lg:rounded-[2.5rem] overflow-hidden shadow-sm transition-all duration-1000 group-hover:shadow-xl lg:group-hover:shadow-2xl group-hover:-translate-y-1 md:group-hover:-translate-y-2">
                    <Image
                      src={item.mainImage || "/assets/image/about1.png"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                  <div className="px-2 md:px-3">
                    <span className="text-[8px] md:text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-600">
                      View Series
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mt-1 md:mt-2 tracking-tighter leading-tight md:leading-none">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to Products Footer Button */}
      <div className="mt-12 md:mt-16 lg:mt-20 text-center mb-4 md:mb-5">
        <Link
          href="/product"
          className="text-[9px] md:text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-cyan-600 transition-colors border-b border-transparent hover:border-cyan-600 pb-2"
        >
          View All Collections
        </Link>
      </div>
    </div>
  );
}
