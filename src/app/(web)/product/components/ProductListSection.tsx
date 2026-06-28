"use client";

import { useState, useMemo } from "react";
import { useProducts } from "@/app/(web)/hooks/useProducts";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { ProductGridSkeleton } from "@/app/(web)/skeletons/ProductSkeleton";
import { CategoryFilterSkeleton } from "@/app/(web)/skeletons/CategorySkeleton";

export default function ProductListSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { products, categories, loading, error } = useProducts();

  const categoryOptions = useMemo(() => {
    return ["All", ...categories.map((cat) => cat.name)];
  }, [categories]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((product) => {
      const catName = typeof product.category === "string" ? product.category : product.category?.name;
      return catName === selectedCategory;
    });
  }, [selectedCategory, products]);

  return (
    <section className="py-10 md:py-14 lg:py-16 bg-white overflow-hidden">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 lg:gap-10 mb-12 md:mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-600 font-bold tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-2 md:mb-4 block"
            >
              Collections
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tighter leading-[0.9] text-slate-900">
              Our <span className="italic font-serif text-slate-400">Products</span> <br />
            </h2>
          </div>
          <p className="max-w-xs text-slate-500 text-xs md:text-sm leading-relaxed border-l border-slate-100 pl-4 md:pl-6">
            Innovative entrance solutions engineered for high-performance architecture.
          </p>
        </div>

        {/* Category Filter - Horizontally Scrollable */}
        <div className="mb-10 md:mb-14 lg:mb-16 border-b border-slate-100 pb-6 md:pb-8">
          {loading ? (
            <CategoryFilterSkeleton />
          ) : (
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-4 md:gap-6 lg:gap-x-10 min-w-min pb-2">
                {categoryOptions.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative py-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-300 whitespace-nowrap shrink-0 ${
                      selectedCategory === category ? "text-cyan-600" : "text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {category}
                    {selectedCategory === category && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-600"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && !error && (
          <ProductGridSkeleton count={6} />
        )}

        {/* Error State */}
        {error && (
          <div className="py-20 md:py-24 lg:py-32 text-center">
            <p className="text-red-500 text-lg">Error loading products: {error}</p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product._id || product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="py-20 md:py-24 lg:py-32 text-center">
            <p className="italic font-serif text-lg md:text-2xl text-slate-400">No projects found in this collection.</p>
          </div>
        )}
      </div>
    </section>
  );
}