"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

interface DynamicHeroSectionProps {
  pageName: string;
  description: string;
  backgroundImage: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  ctaButton?: { text: string; href: string };
}

const DynamicHeroSection: React.FC<DynamicHeroSectionProps> = ({
  pageName,
  description,
  backgroundImage,
  breadcrumb = [{ label: "Home", href: "/" }],
  ctaButton,
}) => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] flex items-center overflow-hidden bg-black">
      {/* Background Reveal Logic */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${backgroundImage}')` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      <div className="relative z-10 max-w-9xl mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-3xl">
          {/* Breadcrumb - Architectural Minimalism */}
          <nav className="flex items-center gap-3 mt-20">
            {breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
                    {item.label}
                  </span>
                )}
                {index < breadcrumb.length - 1 && (
                  <ChevronRight size={10} className="text-white/20" />
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Title - Signature Dynamic Typography */}
          <div className="overflow-hidden ">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="text-[clamp(40px,8vw,86px)] pb-6 font-light tracking-tighter leading-[0.9] text-white line-clamp-2"
            >
              {pageName.split(" ").map((word, i) => (
                <span key={i}>
                  {i === 1 ? (
                    <span className="italic font-serif text-white/60">
                      {word}{" "}
                    </span>
                  ) : (
                    <span className="font-bold">{word} </span>
                  )}
                </span>
              ))}
            </motion.h1>
          </div>

          {/* Description - Clean & Legible */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl mb-12 border-l border-cyan-500/50 pl-6"
          >
            {description}
          </motion.p>

          {/* CTA Button - Custom Slide-Fill Animation */}
          {ctaButton && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link
                href={ctaButton.href}
                className="group relative inline-flex items-center mb-2 gap-3 px-10 py-4 rounded-full border border-cyan-500 bg-cyan-600 font-bold text-[11px] uppercase tracking-[0.2em] text-white overflow-hidden transition-all duration-500 active:scale-95"
              >
                {/* The Inverted Layer: Slides OUT on hover */}
                <div className="absolute inset-0 bg-white -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />

                <span className="relative z-10 group-hover:text-cyan-600 transition-colors duration-500">
                  {ctaButton.text}
                </span>
                <ArrowUpRight
                  size={18}
                  className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan-600"
                />
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      {/* Background Decorative Frame Line (Editorial Look) */}
      <div className="absolute bottom-10 right-10 hidden lg:block overflow-hidden">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-4"
        >
          <div className="h-[1px] w-24 bg-white/20" />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 transform rotate-90 origin-right translate-y-12">
            Glaztech Portfolio
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DynamicHeroSection;