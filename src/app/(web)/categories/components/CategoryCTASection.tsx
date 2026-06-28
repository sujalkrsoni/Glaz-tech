"use client";

import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryCTASectionProps {
  categoryName: string;
  productCount: number;
}

export default function CategoryCTASection({
  categoryName,
  productCount,
}: CategoryCTASectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="mt-12 md:mt-16 lg:mt-20 xl:mt-24 pb-8 md:pb-10 lg:pb-12"
    >
      {/* Container with reduced padding */}
      <div className="relative overflow-hidden bg-slate-900 rounded-xl md:rounded-2xl lg:rounded-[2.5rem] p-6 md:p-8 lg:p-12 xl:p-16 text-center lg:text-left shadow-2xl">
        
        {/* Background Sophistication (kept same) */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-12">
          
          {/* Left Content: The Pitch */}
          <div className="max-w-2xl">
            <span className="text-cyan-400 font-bold tracking-[0.5em] uppercase text-[8px] md:text-[9px] mb-3 md:mb-4 block">
              Transformation Starts Here
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tighter text-white leading-[1.1] mb-4 md:mb-6">
              Elevate your space with <br />
              <span className="italic font-serif text-slate-400">precision-engineered</span> <br />
              <span className="font-bold">{categoryName}.</span>
            </h3>
            <p className="text-slate-400 text-xs md:text-sm lg:text-base font-light leading-relaxed max-w-xl">
              From high-traffic commercial hubs to bespoke residential sanctuaries, find 
              the perfect {categoryName.toLowerCase()} solution among our {productCount} specialized systems.
            </p>
          </div>

          {/* Right Content: The Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 md:gap-4 w-full sm:w-auto">
            
            {/* Primary Action */}
            <Link
              href="#products-grid"
              className="group relative px-6 md:px-8 py-3 md:py-4 rounded-full border border-cyan-500 bg-cyan-600 font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] text-white overflow-hidden transition-all text-center min-w-fit md:min-w-[220px]"
            >
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1]" />
              <span className="relative z-10 group-hover:text-cyan-600 flex items-center justify-center gap-2 whitespace-nowrap">
                Browse {productCount} Systems <ArrowUpRight size={14} className="md:size-[16px]" />
              </span>
            </Link>

            {/* Secondary Action */}
            <Link
              href="/contact-us"
              className="group flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full border border-white/10 text-white font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-white/5 transition-all text-center min-w-fit md:min-w-[220px] whitespace-nowrap"
            >
              <MessageSquare size={12} className="md:size-[14px] text-cyan-500" />
              Get Expert Advice
            </Link>
          </div>
        </div>

        {/* Bottom Accent: Engineering Detail (reduced spacing) */}
        <div className="mt-6 md:mt-8 lg:mt-12 pt-4 md:pt-6 border-t border-white/5 flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 opacity-40">
          {["Certified Installation", "UAE Code Compliant", "24/7 Support"].map((item, i) => (
            <div key={i} className="flex items-center gap-1.5 md:gap-2 text-[7px] md:text-[8px] font-bold uppercase tracking-widest text-slate-300">
              <div className="w-1 h-1 bg-cyan-500 rounded-full" /> {item}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}