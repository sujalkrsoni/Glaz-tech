"use client";

import Image from "next/image";
import Link from "next/link";
import { Category } from "@/app/(web)/hooks/useCategories";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export default function CategoryCard({
  category,
  index = 0,
}: CategoryCardProps) {
  // Default category background image
  const categoryImage = "/assets/image/about1.png";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      className="group h-[300px] sm:h-[360px] md:h-[420px] lg:h-[480px]"
    >
      <Link href={`/categories/${category.slug}`} className="block h-full">
        <div className="relative h-full rounded-[2.5rem] md:rounded-xl lg:rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-sm transition-all duration-700 hover:shadow-2xl">
          {/* 1. BACKGROUND IMAGE LAYER */}
          <div className="absolute inset-0 z-0">
            <Image
              src={categoryImage}
              alt={category.name}
              fill
              className="object-cover opacity-60 transition-transform duration-[2s] group-hover:scale-110 group-hover:opacity-40"
            />
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-cyan-900/20 transition-colors duration-700" />
          </div>

          {/* 2. CONTENT LAYER */}
          <div className="relative z-10 h-full p-4 md:p-6 lg:p-10 flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex justify-between items-start">
              <div className="space-y-2 md:space-y-3">
                <span className="text-[8px] md:text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
                  Engineering
                </span>
                <div className="h-[2px] w-6 md:w-8 bg-cyan-500 group-hover:w-12 md:group-hover:w-16 transition-all duration-700" />
              </div>

              {/* Floating Action Button */}
              <div className="w-9 md:w-10 lg:w-12 h-9 md:h-10 lg:h-12 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-all duration-500 shadow-xl flex-shrink-0">
                <ArrowUpRight
                  size={16}
                  className="md:size-[18px] lg:size-[20px] transition-transform group-hover:rotate-45"
                />
              </div>
            </div>

            {/* Middle Section: Title & Description */}
            <div className="space-y-2 md:space-y-3 lg:space-y-4 transform translate-y-2 md:translate-y-3 lg:translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter text-white leading-none">
                {category.name.split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {word}
                  </span>
                ))}
              </h3>

              <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                {category.shortDescription}
              </p>
            </div>

            {/* Bottom Bar: Architectural Footer */}
            <div className="pt-3 md:pt-4 lg:pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-[7px] md:text-[8px] lg:text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400">
                Glaztech Series
              </span>
              <div className="flex items-center gap-1 md:gap-2">
                <span className="text-[7px] md:text-[8px] lg:text-[9px] font-black uppercase tracking-[0.2em] text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  Discover Collection
                </span>
              </div>
            </div>
          </div>

          {/* Side Border Detail */}
          <div className="absolute top-0 right-0 h-full w-[1px] bg-white/5 group-hover:bg-cyan-500/30 transition-colors" />
        </div>
      </Link>
    </motion.div>
  );
}
