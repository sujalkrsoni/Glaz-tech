"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import VisionMissionValuesSection from "@/app/(web)/sections/VisionMissionValuesSection";

const products = [
  { title: "Bi Folding Doors", image: "/assets/image/about1.png" },
  { title: "Retractable Roofs", image: "/assets/image/about2.png" },
  { title: "Sliding System", image: "/assets/image/about3.png" },
];

const partners = [
  { name: "Airclos", country: "Spain" },
  { name: "GU", country: "Germany" },
  { name: "Amuller", country: "Germany" },
  { name: "20Milimetros", country: "Portugal" },
  { name: "Dormakaba", country: "India" },
];

const Counter = ({ to, duration = 2 }: { to: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = to;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function AboutUsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={sectionRef}
      className="relative py-10 sm:py-14 lg:py-16 max-w-9xl mx-auto bg-white text-slate-900 overflow-hidden font-sans"
    >
      {/* Premium Light Accents (No Grid) */}
      <div className="absolute top-0 left-0 max-w-9xl w-full h-full pointer-events-none">
        <div className="absolute top-[5%] right-[-10%] w-[500px] h-[500px] bg-cyan-50/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/40 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-14 lg:mb-16">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-cyan-600 font-bold tracking-[0.4em] uppercase text-[11px] mb-4 block"
            >
              About Glaztech
            </motion.span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tighter leading-[0.85] text-slate-900">
              Crafting the <br />
              <span className="italic font-serif text-slate-400">
                Future
              </span>{" "}
              of Spaces
            </h2>
          </div>
          <div className="h-[2px] w-24 bg-cyan-600 mb-4 hidden lg:block" />
        </div>

        {/* TOP PRODUCT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-16 sm:mb-24 lg:mb-32">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative h-[300px] sm:h-[380px] lg:h-[450px] rounded-[2rem] overflow-hidden bg-slate-200 cursor-pointer shadow-sm hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Image with smooth zoom on hover */}
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-[1.5s] cubic-bezier(0.33, 1, 0.68, 1) group-hover:scale-110"
              />

              {/* Dynamic Overlay: Darker on bottom for text legibility, Cyan tint on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:bg-cyan-900/40 group-hover:opacity-90 transition-all duration-500" />

              {/* Content Container */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end overflow-hidden">
                {/* Title always visible, moves up slightly on hover */}
                <h3 className="text-2xl font-bold text-white tracking-tight transform transition-transform duration-500 group-hover:-translate-y-8">
                  {product.title}
                </h3>

                {/* Explore Button: Slides up from out of view */}
                <div className="absolute bottom-10 left-10 flex items-center gap-2 text-cyan-400 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    View Details
                  </span>
                  <div className="p-2 rounded-full border border-cyan-400/30 group-hover:bg-cyan-400 group-hover:text-black transition-colors duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>

              {/* Subtle top light reflection that appears on hover */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* MAIN BIOGRAPHY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start mb-16 sm:mb-24 lg:mb-32">
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ y: yParallax }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/assets/image/about4.png"
                alt="about"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-[12px] border-white/10 pointer-events-none rounded-3xl" />
            </motion.div>

            {/* STAT CARDS */}
            <div className="absolute -bottom-8 sm:-bottom-10 -left-4 sm:-left-6 bg-white p-4 sm:p-8 shadow-xl lg:shadow-2xl rounded-xl sm:rounded-2xl border border-slate-50 min-w-[160px] sm:min-w-[180px] z-10">
              <p className="text-5xl font-light text-cyan-600 tracking-tighter">
                <Counter to={20} />+
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2">
                Years of Experience
              </p>
            </div>
            <div className="absolute -top-8 sm:-top-10 -right-4 sm:-right-6 bg-slate-900 p-4 sm:p-8 shadow-xl lg:shadow-2xl rounded-xl sm:rounded-2xl min-w-[160px] sm:min-w-[180px] text-white z-10">
              <p className="text-5xl font-light text-cyan-400 tracking-tighter">
                <Counter to={500} />+
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2">
                Projects Completed
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 sm:space-y-6 -mt-10 ">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Redefining Excellence in Aluminium & Glass Systems
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Glaztech is a Dubai-based expert in custom aluminum and
              architectural glass systems. Since 2009, we’ve redefined modern
              living by merging European precision with climate-smart
              engineering. Whether it’s bi folding doors, retractable roofs, or
              frameless sliding glass, we build solutions that connect nature,
              comfort, and innovation.
            </p>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 italic font-serif">
              Engineered for Excellence. Designed for You.
            </h3>

            <ul className="space-y-4 text-gray-600">
              <li className="flex items-center gap-3">
                <span className="text-cyan-500 font-bold">✓</span>
                <span>Over 20 years of industry experience</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-cyan-500 font-bold">✓</span>
                <span>Projects across UAE, GCC, and Africa</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-cyan-500 font-bold">✓</span>
                <span>Collaboration with Europe’s best:</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="px-3 sm:px-4 py-2 bg-slate-50 rounded-full text-xs font-bold text-slate-600 border border-slate-200 uppercase tracking-tighter"
                >
                  {partner.name}{" "}
                  <span className="text-cyan-600">({partner.country})</span>
                </div>
              ))}
            </div>

            <p className="text-gray-600 text-base sm:text-lg">
              From consultation to after-sales service, we deliver seamless
              experiences.
            </p>

            <Link
              href="/about-us"
              className="inline-flex items-center gap-3 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-slate-900 text-white rounded-full hover:bg-cyan-600 transition-all group shadow-lg sm:shadow-xl"
            >
              <span className="font-bold text-sm">Discover Our Story</span>
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
      {/* VISION, MISSION, VALUES */}
      <VisionMissionValuesSection />
    </section>
  );
}
