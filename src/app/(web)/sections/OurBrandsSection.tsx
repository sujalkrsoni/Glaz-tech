"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const brands = [
  { name: "Brand 1", logo: "/assets/image/brand1.png" },
  { name: "Brand 2", logo: "/assets/image/brand2.png" },
  { name: "Brand 3", logo: "/assets/image/brand3.png" },
  { name: "Brand 4", logo: "/assets/image/brand4.png" },
  { name: "Brand 5", logo: "/assets/image/brand5.png" },
  { name: "Brand 6", logo: "/assets/image/brand6.png" },
  { name: "Brand 1", logo: "/assets/image/brand1.png" },
  { name: "Brand 2", logo: "/assets/image/brand2.png" },
  { name: "Brand 3", logo: "/assets/image/brand3.png" },
  { name: "Brand 4", logo: "/assets/image/brand4.png" },
  { name: "Brand 5", logo: "/assets/image/brand5.png" },
  { name: "Brand 6", logo: "/assets/image/brand6.png" },
];

const OurBrandsSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white overflow-hidden">
      <div className="max-w-9xl mx-auto px-4 sm:px-4">
        {/* Header: Centered & Minimal */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-cyan-600 font-bold tracking-[0.25em] uppercase text-[8px] sm:text-[10px] mb-2 sm:mb-3"
          >
            Global Network
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-slate-900 tracking-tight"
          >
            Our <span className="italic font-serif">Strategic</span> Partners
          </motion.h2>
          <div className="w-8 sm:w-12 h-[1px] bg-slate-200 mx-auto mt-6 sm:mt-8" />
        </div>

        {/* Seamless Marquee Effect */}
        <div className="relative group">
          {/* Fading Edges for that "Premium" look */}
          <div className="absolute inset-y-0 left-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: 30,
                ease: "linear",
              }}
              className="flex gap-8 sm:gap-12 items-center whitespace-nowrap"
            >
              {/* Render logos twice for infinite effect */}
              {[...brands, ...brands].map((brand, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center min-w-[140px] sm:min-w-[180px] hover:grayscale-0 hover:opacity-100 transition-all duration-900 cursor-pointer"
                >
                  <div className="relative w-24 h-14 sm:w-32 sm:h-20">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 sm:mt-16 lg:mt-20 text-center"
        >
          <p className="text-slate-400 text-xs sm:text-sm font-medium">
            Trusted by the architects of{" "}
            <span className="text-slate-900">tomorrow’s</span> skylines.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurBrandsSection;
