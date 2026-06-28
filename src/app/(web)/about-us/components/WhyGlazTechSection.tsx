"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Layers,
  Leaf,
} from "lucide-react";
import VisionMissionValuesSection from "../../sections/VisionMissionValuesSection";

const WhyGlazTechSection: React.FC = () => {
  return (
    <section className="relative pt-10 md:pt-14 lg:pt-16 pb-10 md:pb-14 lg:pb-16 overflow-hidden bg-blue-50/10">
      {/* Background Soft Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] left-[-5%] w-[500px] h-[50px] bg-slate-100 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 z-10 pb-16 space-y-16 md:space-y-20 lg:space-y-32">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Side – Title with Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6 md:space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 md:w-12 h-[1px] bg-cyan-500" />
              <span className="text-cyan-600 font-bold tracking-[0.4em] uppercase text-[9px] md:text-[10px]">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tighter leading-[0.9] text-slate-900">
              Why is <br />
              <span className="italic font-serif text-slate-400">
                glaz-tech
              </span>{" "}
              <br />
              <span className="font-bold">Important?</span>
            </h2>

            <div className="space-y-4 md:space-y-6">
              <p className="text-slate-500 text-base md:text-lg leading-relaxed border-l-2 border-cyan-500 pl-4 md:pl-6">
                We believe architecture is the physical manifestation of vision.
                Our work bridges imagination and reality.
              </p>

              <div className="flex gap-6 md:gap-12 pt-2 md:pt-4">
                <div>
                  <p className="text-3xl md:text-4xl font-light text-slate-900 tracking-tighter">
                    15+
                  </p>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 md:mt-2">
                    Years Excellence
                  </p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-light text-slate-900 tracking-tighter">
                    500+
                  </p>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 md:mt-2">
                    Projects Delivered
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side – The Glass Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 relative"
          >
            {/* The Main "Glass" Pane */}
            <div className="relative bg-slate-50/50 backdrop-blur-xl rounded-2xl md:rounded-[2.5rem] border border-white p-6 md:p-8 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">
              {/* Subtle Internal Reflection Line */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 space-y-6 md:space-y-8 lg:space-y-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 md:w-12 h-10 md:h-12 rounded-lg md:rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Sparkles className="text-cyan-500" size={20} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">
                    The Glaz-Tech Difference.
                  </h3>
                </div>

                <p className="text-slate-600 text-base md:text-lg leading-relaxed font-light">
                  We view architecture as a direct expression of ambition. By
                  partnering with world-class suppliers and visionary
                  architects, we achieve a synthesis of groundbreaking design,
                  certified performance, and inherent sustainability.
                </p>

                {/* Feature Grid */}
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6 lg:gap-x-10 lg:gap-y-8">
                  {[
                    {
                      icon: ShieldCheck,
                      title: "Engineered Performance",
                      desc: "Meticulously crafted to surpass regional acoustic and thermal standards.",
                    },
                    {
                      icon: Zap,
                      title: "Sleek Aesthetics",
                      desc: "Ultra-slim profiles and refined finishes for a definitive modern statement.",
                    },
                    {
                      icon: Layers,
                      title: "Bespoke Fabrication",
                      desc: "Each project is engineered from the ground up to reflect a specific vision.",
                    },
                    {
                      icon: Leaf,
                      title: "Sustainable Design",
                      desc: "Thermal-break technologies to enhance comfort and support green goals.",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <item.icon
                          className="text-cyan-500 mt-0.5 md:mt-1 shrink-0"
                          size={16}
                        />
                        <div className="space-y-0.5 md:space-y-1">
                          <h4 className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-tight">
                            {item.title}
                          </h4>
                          <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Interactive Trigger */}
              <div className="mt-6 md:mt-8 lg:mt-12 pt-6 md:pt-8 lg:pt-8 border-t border-slate-200/60 flex justify-between items-center">
                <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Glaztech Intelligence
                </span>
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-cyan-600 transition-colors cursor-pointer group shrink-0">
                  <ArrowUpRight
                    size={16}
                    className="group-hover:rotate-45 transition-transform"
                  />
                </div>
              </div>
            </div>

            {/* Decorative Outlined Square */}
            <div className="absolute -bottom-4 md:-bottom-6 -right-4 md:-right-6 w-24 md:w-32 h-24 md:h-32 border-b-2 border-r-2 border-cyan-500/20 rounded-br-2xl md:rounded-br-[3rem] -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Linked Components */}
      <VisionMissionValuesSection />
    </section>
  );
};

export default WhyGlazTechSection;
