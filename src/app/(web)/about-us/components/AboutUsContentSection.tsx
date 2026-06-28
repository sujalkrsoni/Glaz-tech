"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";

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
  const [isExpanded, setIsExpanded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={sectionRef}
      className="relative py-10 md:py-14 lg:py-16 bg-white text-slate-900 overflow-hidden font-sans "
    >
      {/* Background Soft Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[5%] right-[-10%] w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/40 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 md:gap-10 mb-12 md:mb-20">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-600 font-bold tracking-[0.4em] uppercase text-[9px] md:text-[11px] mb-3 md:mb-4 block"
            >
              Since 2009
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter leading-[0.95] text-slate-900">
              Creating spaces defined by <br />
              <span className="italic font-serif text-slate-400">
                light, precision,
              </span>{" "}
              and performance.
            </h2>
          </div>
          <div className="hidden lg:block h-[1px] flex-1 bg-slate-100 mx-10 mb-4" />
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 mb-0 md:mb-20">
            Our Story
          </p>
        </div>

        {/* MAIN BODY: SPLIT VIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-start">
          {/* IMAGE SIDE */}
          <div className="lg:col-span-5 relative pt-0 lg:pt-0">
            <motion.div
              style={{ y: yParallax }}
              className="relative aspect-[3/4] rounded-xl md:rounded-[2.5rem] overflow-hidden shadow-lg md:shadow-2xl group"
            >
              <Image
                src="/assets/image/about4.png"
                alt="about"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/20 to-transparent" />
            </motion.div>

            {/* Float Stats - Hidden on mobile, repositioned on tablet */}
            <div className="hidden sm:block">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 md:-bottom-10 left-3 md:left-6 lg:-left-10 bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-lg md:shadow-2xl border border-slate-50 w-fit"
              >
                <p className="text-3xl md:text-5xl font-light text-cyan-600 tracking-tighter">
                  <Counter to={20} />+
                </p>
                <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 md:mt-2">
                  Years Excellence
                </p>
              </motion.div>

              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute -top-4 md:-top-10 -right-2 md:-right-6 bg-slate-900 p-4 md:p-8 rounded-2xl md:rounded-3xl text-white shadow-lg md:shadow-2xl w-fit"
              >
                <p className="text-3xl md:text-5xl font-light text-cyan-400 tracking-tighter">
                  <Counter to={500} />+
                </p>
                <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 md:mt-2">
                  Projects Completed
                </p>
              </motion.div>
            </div>
          </div>

          {/* TEXT CONTENT SIDE */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 lg:space-y-10 lg:pl-10 mt-6 md:mt-10 lg:mt-0">
            <div className="space-y-2 md:space-y-3">
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-3">
                <div className="h-[2px] w-6 md:w-8 bg-cyan-500" />
                <span className="line-clamp-2">
                  Glaz-Tech Aluminum and Glass LLC
                </span>
              </h3>
              <p className="text-base md:text-xl italic font-serif text-slate-500 pl-9 md:pl-11">
                &quot;Your Vision, Our Intelligence.&quot;
              </p>
            </div>

            <div className="space-y-4 md:space-y-6 text-slate-600 leading-relaxed text-base md:text-lg font-light">
              <p>
                Welcome to{" "}
                <span className="font-bold text-slate-900">Glaztech</span> —
                your partner for bespoke aluminum & glass façades and entrances.
              </p>
              <p>
                Since 2009, Glaztech Aluminium & Glass LLC Has Solidified Its
                Position As A Leading Provider Of Bespoke Architectural Façade
                And Entrance Solutions Across The UAE And GCC. We Specialize In
                Engineering Custom Aluminum And Glass Systems That Define The
                Character And Elevate The Stature Of Contemporary Villas,
                Corporate Offices, Residential Towers, Hotels And Iconic
                Commercial Structures.
              </p>
              <p className="border-l-2 border-cyan-500 pl-6">
                Our Methodology Integrates European Engineering Standards With
                Forward-Thinking Design Intelligent Automation, Resulting In
                Environments That Masterfully Balance Light, Luxury, Long-Term
                Performance. We Excel Where Standard Solutions Fall Short,
                Delivering Fully Customized Results That Precisely Align
                Aesthetic Ambition With Rigorous Functional Demands.
              </p>

              {/* Collapsible Section */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: isExpanded ? "auto" : 0,
                  opacity: isExpanded ? 1 : 0,
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="pb-6 border-l-2 border-cyan-500 pl-6">
                  We Approach The Entrance Not As A Mere Threshold, But As A
                  Dynamic Experience. Every Glaz-Tech System Demonstrates A
                  Seamless Fusion Of Aesthetics, Functionality, And Engineering
                  Mastery. We Orchestrate Glass, Aluminum, And Intelligent
                  Automation To Create Fluid Transitions Between Interior And
                  Exterior Spaces.
                </p>
                <p className="border-l-2 border-cyan-500 pl-6">
                  From Expansive, Frameless Sliding Walls And Sophisticated
                  Bifold Doors To Fully Motorized Retractable Roofs And
                  Automatic Entrances, Our Products Are Defined By Effortless
                  Motion, Sleek Minimalism, And Timeless Appeal. We Specialize
                  In Transforming Static Façades Into Responsive Elements That
                  Connect Architecture With Light, Air, And Landscape.
                </p>
              </motion.div>

              {/* Expand/Collapse Button */}
              <motion.button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-cyan-600 font-bold text-sm uppercase tracking-widest hover:text-cyan-700 transition-colors group"
              >
                <span>{isExpanded ? "Show Less" : "Show More"}</span>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </motion.button>
            </div>

            <motion.div
              whileHover={{ x: 10 }}
              className="inline-flex items-center gap-2 md:gap-4 py-3 md:py-4 px-6 md:px-8 bg-slate-900 text-white rounded-full transition-all group cursor-pointer"
            >
              <span className="font-bold text-xs md:text-sm tracking-widest uppercase">
                Explore Our Systems
              </span>
              <ArrowUpRight className="size-4 md:size-5 group-hover:rotate-45 transition-transform" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
