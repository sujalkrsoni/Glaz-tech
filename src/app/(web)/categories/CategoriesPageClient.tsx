"use client";

import { motion } from "framer-motion";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import CategoryCard from "./components/CategoryCard";
import { useCategories } from "@/app/(web)/hooks/useCategories";
import { CategoryGridSkeleton } from "@/app/(web)/skeletons/CategorySkeleton";
import { ShieldCheck, Award, Headset,  MoveUpRight } from "lucide-react";
import BlueCTA from "../sections/blue-cta";

export default function CategoriesPage() {
  const { categories, loading } = useCategories();

  return (
    <div className="min-h-screen bg-white">
      {/* 1. HERO SECTION */}
      <DynamicHeroSection
        pageName="Product Categories"
        description="A comprehensive portfolio of high-performance glass and aluminum solutions engineered for visionary architecture."
        backgroundImage="/assets/image/hero2.png"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Categories" }]}
        ctaButton={{ text: "View All Systems", href: "#categories-grid" }}
      />

      {/* 2. GRID SECTION */}
      <section
        id="categories-grid"
        className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20 lg:py-24 relative"
      >
        {/* Decorative Background Element */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-50 rounded-full blur-[100px]" />
        </div>

        {/* HEADER AREA */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 md:gap-8 lg:gap-10 mb-12 md:mb-16 lg:mb-20 relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-600 font-bold tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-2 md:mb-4 block"
            >
              Our Expertise
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tighter leading-[0.9] text-slate-900">
              Explore <br />
              <span className="italic font-serif text-slate-400">
                All Categories.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-slate-500 text-xs md:text-sm leading-relaxed border-l border-cyan-500/30 pl-4 md:pl-6">
            Explore our curated selection of frameless, bi-folding, and
            automatic systems tailored for luxury and performance.
          </p>
        </div>

        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 xl:gap-12 relative z-10">
          {loading ? (
            <div className="col-span-full">
              <CategoryGridSkeleton count={6} />
            </div>
          ) : categories.length > 0 ? (
            categories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
              >
                <CategoryCard category={category} index={index} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="text-slate-600 text-sm">No categories available</p>
            </div>
          )}
        </div>

        {/* 3. TRUST PILLARS (INFO SECTION) */}
        <div className="mt-16 md:mt-24 lg:mt-32 pt-12 md:pt-16 lg:pt-24 border-t border-slate-100 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12 xl:gap-16">
            {/* Pillar 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="space-y-4 md:space-y-6 group"
            >
              <div className="w-12 md:w-14 h-12 md:h-14 bg-slate-50 rounded-xl md:rounded-2xl flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <ShieldCheck size={24} />
              </div>
              <div className="space-y-2 md:space-y-3">
                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs">
                  Premium Quality
                </h4>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-light">
                  All systems are engineered and tested to exceed UAE building
                  standards and international safety regulations.
                </p>
              </div>
            </motion.div>

            {/* Pillar 2 */}
            <motion.div whileHover={{ y: -5 }} className="space-y-6 group">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Award size={28} />
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs">
                  Expert Installation
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  Our certified team handles every installation with precision,
                  ensuring perfect fit and long-term performance.
                </p>
              </div>
            </motion.div>

            {/* Pillar 3 */}
            <motion.div whileHover={{ y: -5 }} className="space-y-6 group">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Headset size={28} />
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs">
                  Lifetime Support
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  Access 24/7 technical assistance and maintenance services for
                  all your architectural glass installations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER CALL-OUT */}
      <section className="bg-slate-50 py-20 text-center border-y border-slate-100">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-400 mb-4">
          Request a Consultation
        </p>
        <h3 className="text-3xl font-serif italic text-slate-900 mb-8">
          Can&apos;t find a specific system?
        </h3>

        <BlueCTA
          text="Get Expert Advice"
          href="/contact-us"
          icon={<MoveUpRight size={18} />}
          className="px-12 py-5 scale-110"
        />
      </section>
    </div>
  );
}
