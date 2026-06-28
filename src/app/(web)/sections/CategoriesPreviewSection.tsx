"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getUniqueCategories } from "@/data/categories";
import CategoryCard from "@/app/(web)/categories/components/CategoryCard";

export default function CategoriesPreviewSection() {
  const categories = getUniqueCategories().slice(0, 3); // Show top 3 categories

  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden mx-auto max-w-9xl px-4 sm:px-6 lg:px-12">
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-50/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        
        {/* HEADER AREA */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-600 font-bold tracking-[0.5em] uppercase text-[10px] mb-4 block"
            >
              Specializations
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter leading-[0.9] text-slate-900">
              Our Core <br />
              <span className="italic font-serif text-slate-400">Engineering</span> <span className="font-bold">Categories.</span>
            </h2>
          </div>
          
          <p className="max-w-xs text-slate-500 text-sm leading-relaxed border-l border-slate-100 pl-6">
            High-performance glass and aluminum solutions engineered for modern architectural excellence.
          </p>
        </div>

        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {categories.map((category, index) => (
            <motion.div
              key={category._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
            >
              <CategoryCard category={category} index={index} />
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL CTA: Signature Inverted Style */}
        <div className="flex justify-center">
          <Link
            href="/categories"
            className="group relative inline-flex items-center gap-4 px-12 py-5 rounded-full border border-slate-900 bg-slate-900 font-bold text-[11px] uppercase tracking-[0.3em] text-white overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200 active:scale-95"
          >
            {/* The Inverted Layer */}
            <div className="absolute inset-0 bg-white -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />
            
            <span className="relative z-10 group-hover:text-slate-900 transition-colors duration-500">
              Explore All Categories
            </span>
            <ArrowUpRight 
                size={18} 
                className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-slate-900" 
            />
          </Link>
        </div>
      </div>

      {/* Decorative Side Tag */}
      <div className="absolute bottom-20 left-0 -rotate-90 origin-left hidden xl:block">
        <p className="text-[10px] font-bold uppercase tracking-[1em] text-slate-100">
          PREMIUM SYSTEMS
        </p>
      </div>
    </section>
  );
}