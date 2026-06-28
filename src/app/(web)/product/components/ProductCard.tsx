"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  product: {
    _id?: string;
    id?: string;
    name: string;
    slug: string;
    category?: any;
    shortDescription?: string;
    mainImage?: string;
    images?: string[];
    status?: string;
    priority?: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageSrc = product.mainImage || product.images?.[0] || "/assets/image/about1.png";
  const categoryName = typeof product.category === "string" 
    ? product.category 
    : product.category?.name || "Product";

  return (
    <Link href={`/product/${product.slug}`} className="group relative block cursor-pointer">
      {/* Image Container - Reduced Height to 420px */}
      <div className="relative h-[420px] w-full rounded-[2rem] overflow-hidden bg-slate-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-slate-200">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
        />
        
        {/* Dynamic Gradient Overlay - Slightly stronger at bottom for text clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Premium Badge */}
        <div className="absolute top-6 left-6 overflow-hidden">
          <motion.div 
            initial={{ y: -50 }}
            animate={{ y: 0 }}
            className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-900">
              {product.status === "active" ? "Premium Series" : "Featured"}
            </span>
          </motion.div>
        </div>

        {/* Floating Arrow interaction */}
        <div className="absolute top-6 right-6">
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 bg-cyan-600 border-cyan-600">
            <ArrowUpRight size={18} />
          </div>
        </div>

        {/* Content Area - Fixed the "View Collection" cutting bug */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end overflow-hidden">
          {/* This wrapper slides the whole block up on hover */}
          <div className="transform translate-y-20 group-hover:translate-y-0 transition-transform duration-500 ease-[0.33,1,0.68,1]">
            
            <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">
              {categoryName}
            </span>
            
            <h3 className="text-2xl font-bold text-white tracking-tighter mb-4">
              {product.name}
            </h3>
            
            {/* Description & Button are hidden below the "frame" until hover */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              <p className="text-slate-300 text-xs leading-relaxed mb-6 line-clamp-2">
                {product.shortDescription}
              </p>

              {/* Slide-Fill Button */}
              <button
                className="group/btn relative inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/30 text-[9px] font-bold uppercase tracking-[0.2em] text-white overflow-hidden transition-all"
              >
                <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10 group-hover/btn:text-slate-900 transition-colors">
                  View Collection
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}