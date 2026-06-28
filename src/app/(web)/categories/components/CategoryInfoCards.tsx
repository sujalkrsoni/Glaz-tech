"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Zap,
  Shield,
  Award,
  TrendingUp,
} from "lucide-react";

interface Category {
  _id?: string;
  slug?: string;
  name: string;
  shortDescription?: string;
  longDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  status?: string;
  priority?: number;
  image?: string;
}

interface CategoryInfoCardsProps {
  category: Category;
}

export default function CategoryInfoCards({ category }: CategoryInfoCardsProps) {
  const getFeatures = () => {
    const text = (category.longDescription || category.shortDescription || "").toLowerCase();
    const features = [];

    if (text.includes("100,000") || text.includes("50,000") || text.includes("cycles")) {
      features.push({
        icon: CheckCircle2,
        title: "Mechanical Resilience",
        description: text.includes("100,000") ? "Tested for 100,000+ high-traffic cycles" : "Tested for 50,000+ residential cycles",
      });
    }
    if (text.includes("thermal") || text.includes("insulation")) {
      features.push({
        icon: Zap,
        title: "Thermal Barrier",
        description: "Advanced thermal breaks and weather-sealing gaskets",
      });
    }
    if (text.includes("motion") || text.includes("sensor")) {
      features.push({
        icon: Zap,
        title: "Intelligent Motion",
        description: "Adaptive infrared sensing with precision speed control",
      });
    }
    if (text.includes("ada") || text.includes("accessibility")) {
      features.push({
        icon: Award,
        title: "Universal Design",
        description: "ADA compliant with intuitive manual override safety",
      });
    }
    if (text.includes("customiz") || text.includes("tailored")) {
      features.push({
        icon: TrendingUp,
        title: "Bespoke Engineering",
        description: "Tailored configurations and project-specific finishing",
      });
    }
    if (text.includes("singapore") || text.includes("engineered")) {
      features.push({
        icon: Shield,
        title: "Precision Craft",
        description: "Singapore-engineered parts with certified installation",
      });
    }

    if (features.length === 0) {
      features.push(
        { icon: CheckCircle2, title: "Structural Integrity", description: "Engineered to exceed UAE architectural standards" },
        { icon: Award, title: "Validation Protocol", description: "Rigorous laboratory testing and quality validation" },
        { icon: Shield, title: "Expert Assembly", description: "Certified technicians with extreme attention to detail" }
      );
    }
    return features;
  };

  const features = getFeatures();
  const longDescriptionText =
    category.longDescription ||
    category.shortDescription ||
    `${category.name} solutions engineered for performance, durability, and design excellence.`;

  return (
    <section className="mt-16 md:mt-24 lg:mt-32 xl:mt-40">
      {/* SECTION HEADER: Architectural DNA */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 md:gap-8 lg:gap-10 mb-12 md:mb-16 lg:mb-20 xl:mb-28">
        <div className="max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-cyan-600 font-bold tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-3 md:mb-6 block"
          >
            Capabilities
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tighter leading-[0.9] text-slate-900">
            Why <span className="italic font-serif text-slate-400">Specify</span> <br />
            <span className="font-bold">{category.name}?</span>
          </h2>
        </div>
        <p className="max-w-xs text-slate-500 text-xs md:text-sm leading-relaxed border-l border-cyan-500/30 pl-4 md:pl-6">
          Advanced performance metrics and engineering standards defined for {category.name}.
        </p>
      </div>

      {/* FEATURE GRID: Clean & Precise */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 lg:gap-x-12 lg:gap-y-24">
        {features.slice(0, 6).map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="space-y-4 md:space-y-6">
                {/* Icon: Minimalist Box */}
                <div className="w-12 md:w-14 h-12 md:h-14 bg-slate-50 border border-slate-100 rounded-lg md:rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600 transition-all duration-500 shadow-sm">
                  <Icon size={20} strokeWidth={1.5} />
                </div>

                <div className="space-y-2 md:space-y-3">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Fine Line Accent */}
                <div className="h-[1px] w-6 md:w-8 bg-slate-200 group-hover:w-full group-hover:bg-cyan-500/30 transition-all duration-700" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* DETAILED SPECIFICATION: The Studio Journal Look */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 md:mt-24 lg:mt-32 xl:mt-48"
      >
        <div className="relative p-6 md:p-10 lg:p-16 xl:p-20 rounded-2xl md:rounded-3xl lg:rounded-[3rem] bg-slate-50 border border-slate-100 overflow-hidden">
          {/* Background Decorative Text */}
          <div className="absolute top-2 md:top-6 lg:top-10 right-2 md:right-6 lg:right-10 text-6xl md:text-9xl lg:text-[12rem] font-black text-slate-200/40 select-none pointer-events-none leading-none tracking-tighter italic font-serif">
            Spec
          </div>

          <div className="relative z-10 max-w-4xl">
            <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-cyan-600 mb-6 md:mb-8">Technical Deep Dive</h3>
            <div className="space-y-6 md:space-y-8">
                <p className="text-lg md:text-2xl lg:text-3xl text-slate-700 leading-snug font-light italic font-serif">
                {longDescriptionText}
                </p>
              
              <div className="flex items-center gap-3 md:gap-4 text-slate-400 text-[8px] md:text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] pt-4 md:pt-6 border-t border-slate-200 w-fit">
                <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-cyan-500" />
                Glaztech Engineering Protocol v.2026
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
