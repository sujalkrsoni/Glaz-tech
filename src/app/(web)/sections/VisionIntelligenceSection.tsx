"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Office Partitions",
    image: "/assets/image/offer12.png",
    category: "Interior",
  },
  {
    title: "Bi-Folding Doors",
    image: "/assets/image/offer13.png",
    category: "Structural",
  },
  {
    title: "Automatic Systems",
    image: "/assets/image/offer14.png",
    category: "Automation",
  },
  {
    title: "Minimalist Windows",
    image: "/assets/image/offer15.png",
    category: "Glass",
  },
  {
    title: "Retractable Roof",
    image: "/assets/image/offer16.png",
    category: "Innovation",
  },
];

export default function VisionIntelligenceSection() {
  const sectionRef = useRef(null);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: false })],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={sectionRef}
      className="relative py-10 sm:py-14 lg:py-16 max-w-9xl mx-auto bg-white text-slate-900 overflow-hidden"
    >
      {/* Light Premium Background Accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-50/50 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[50%] bg-blue-50/50 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        {/* Header Section: Asymmetric Layout */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-end mb-12 sm:mb-16 md:mb-24 lg:mb-32">
          <motion.div style={{ y: textY }} className="w-full lg:w-2/3">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-block text-cyan-600 font-semibold tracking-[0.2em] uppercase text-[9px] sm:text-xs mb-3 sm:mb-4"
            >
              Excellence in Engineering
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight text-slate-900">
              Your{" "}
              <span className="italic font-serif text-slate-700">Vision</span>.
              <br />
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-700 font-bold">
                Intelligence.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="w-full lg:w-1/3 pb-2 sm:pb-4"
          >
            <p className="text-slate-500 text-sm sm:text-base md:text-lg leading-relaxed border-l-2 border-cyan-500/20 pl-3 sm:pl-4 md:pl-6">
              Glaztech transforms architectural imagination into durable reality
              through world-class industrial fabrication and precision
              engineering.
            </p>
          </motion.div>
        </div>

        {/* Featured Hero: Split Reveal */}
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          // ADD THIS LINE BELOW
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="relative aspect-[21/9] sm:aspect-[18/9] md:aspect-[21/9] w-full rounded-lg sm:rounded-xl overflow-hidden mb-16 sm:mb-24 lg:mb-32 group shadow-lg sm:shadow-2xl shadow-slate-200"
        >
          <Image
            src="/assets/image/vision.png"
            alt="Visionary Engineering"
            fill
            className="object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-700" />
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white" />
              <p className="text-white drop-shadow-md tracking-widest uppercase text-[10px] sm:text-xs font-medium">
                Featured Installation 2024
              </p>
            </div>
          </div>
        </motion.div>

        {/* Carousel Section */}
        <div className="relative ">
          <div className="flex justify-between items-end mb-8 sm:mb-12 ">
            <div>
              <h3 className="text-2xl sm:text-3xl font-light italic font-serif text-slate-800">
                Portfolio Highlights
              </h3>
              <p className="text-slate-500 mt-2 font-medium tracking-tight">
                Global Industry Solutions
              </p>
            </div>

            <div className="flex gap-2 sm:gap-4 ">
              <button
                onClick={scrollPrev}
                className="group p-2 sm:p-4 rounded-full border border-slate-200 bg-white hover:border-cyan-500 hover:shadow-lg transition-all text-slate-600 hover:text-cyan-600"
              >
                <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={scrollNext}
                className="group p-2 sm:p-4 rounded-full border border-slate-200 bg-white hover:border-cyan-500 hover:shadow-lg transition-all text-slate-600 hover:text-cyan-600"
              >
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="overflow-visible" ref={emblaRef}>
            <div className="flex gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-4 lg:px-14">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="flex-[0_0_80%] md:flex-[0_0_45%] lg:flex-[0_0_35%] min-w-0"
                >
                  <motion.div
                    animate={{
                      opacity: selectedIndex === i ? 1 : 0.5,
                      scale: selectedIndex === i ? 1 : 0.95,
                    }}
                    className="relative h-[300px] sm:h-[400px] lg:h-[500px] group cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105 shadow-sm group-hover:shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity rounded-2xl" />

                    <div className="absolute bottom-8 left-8 right-8 text-white">
                      <p className="text-cyan-400 text-[8px] sm:text-xs tracking-widest uppercase mb-2 font-bold">
                        {project.category}
                      </p>
                      <h4 className="text-lg sm:text-2xl font-semibold flex justify-between items-center">
                        {project.title}
                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-cyan-400" />
                      </h4>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar (Light Version) */}
          <div className="h-[2px] w-full bg-slate-100 mt-12 sm:mt-16 relative overflow-hidden">
            <motion.div
              className="absolute h-full bg-cyan-600 left-0 top-0"
              animate={{
                width: `${((selectedIndex + 1) / scrollSnaps.length) * 100}%`,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
