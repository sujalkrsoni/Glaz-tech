// "use client";

// import Image from "next/image";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { Check, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
// import { useRef, useState, useEffect, useCallback } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";

// const services = [
//   {
//     title: "Acoustic Movable Walls",
//     description: "Flexible soundproof partitions",
//     image: "/assets/image/offer7.png",
//   },
//   {
//     title: "Smoke Ventilation",
//     description: "Advanced air management",
//     image: "/assets/image/offer2.png",
//   },
//   {
//     title: "Smoke Extraction Systems",
//     description: "Emergency safety solutions",
//     image: "/assets/image/offer3.png",
//   },
//   {
//     title: "Smoke Ventilation Dubai Airport",
//     description: "Large-scale projects",
//     image: "/assets/image/offer4.png",
//   },
//   {
//     title: "Retractable Roof",
//     description: "Adaptable all-weather spaces",
//     image: "/assets/image/offer5.png",
//   },
//   {
//     title: "Office Glass Partitions",
//     description: "Modern workspace design",
//     image: "/assets/image/offer6.png",
//   },
// ];

// export default function WhatWeOfferSection() {
//   const sectionRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(true);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start end", "end start"],
//   });

//   const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

//   // Embla Carousel with Autoplay
//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     {
//       loop: true,
//       align: "center", // Ensures slides are centered, giving space on both sides
//       skipSnaps: false,
//       dragFree: true,
//     },
//     [
//       Autoplay({
//         delay: 4000,
//         stopOnInteraction: false,
//         stopOnMouseEnter: true,
//         playOnInit: isPlaying,
//       }),
//     ]
//   );

//   const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
//   const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
//   const [selectedIndex, setSelectedIndex] = useState(0);
//   const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

//   const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
//   const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
//   const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

//   const toggleAutoplay = useCallback(() => {
//     if (!emblaApi) return;
//     const autoplay = emblaApi.plugins()?.autoplay;
//     if (autoplay) {
//       if (isPlaying) {
//         autoplay.stop();
//       } else {
//         autoplay.play();
//       }
//       setIsPlaying(!isPlaying);
//     }
//   }, [emblaApi, isPlaying]);

//   const onInit = useCallback((emblaApi: any) => {
//     setScrollSnaps(emblaApi.scrollSnapList());
//   }, []);

//   const onSelect = useCallback((emblaApi: any) => {
//     setSelectedIndex(emblaApi.selectedScrollSnap());
//     setPrevBtnEnabled(emblaApi.canScrollPrev());
//     setNextBtnEnabled(emblaApi.canScrollNext());
//   }, []);

//   useEffect(() => {
//     if (!emblaApi) return;
//     onInit(emblaApi);
//     onSelect(emblaApi);
//     emblaApi.on("reInit", onInit);
//     emblaApi.on("reInit", onSelect);
//     emblaApi.on("select", onSelect);
//   }, [emblaApi, onInit, onSelect]);

//   // Animation variants
//   const fadeUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0, 1] } },
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1, delayChildren: 0.2 },
//     },
//   };

//   return (
//     <section ref={sectionRef} className="relative py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
//       {/* Decorative blobs */}
//       <motion.div
//         style={{ y, backgroundColor: "rgba(8, 145, 178, 0.1)" }}
//         className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl"
//       />
//       <motion.div
//         animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
//         transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
//         className="absolute bottom-20 left-10 w-64 h-64 bg-purple-200/10 rounded-full blur-3xl"
//       />

//       <div className="relative max-w-7xl mx-auto px-6 z-10">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <span className="font-semibold tracking-wider uppercase" style={{ color: "#0891b2" }}>
//             Our Expertise
//           </span>
//           <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mt-4 leading-tight">
//             What We <span style={{ color: "#0891b2" }}>Offer</span>
//           </h2>
//           <div className="w-24 h-1 mx-auto mt-6 rounded-full" style={{ background: "linear-gradient(to right, #0891b2, #a855f7)" }} />
//         </motion.div>

//         {/* ================= TOP PART ================= */}
//         <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
//           {/* Left side text */}
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="space-y-6"
//           >
//             <motion.h2 variants={fadeUp} className="text-5xl font-bold text-gray-900">
//               Smart Solutions for Modern Spaces
//             </motion.h2>
//             <motion.p variants={fadeUp} className="text-gray-600 text-xl leading-relaxed">
//               Explore our range of cutting-edge aluminium and glass systems engineered for elegance, durability and high-performance architecture.
//             </motion.p>

//             <motion.ul variants={fadeUp} className="space-y-4 text-lg text-gray-700">
//               {[
//                 "Frameless Sliding Systems – Maximize light and views",
//                 "Thermal Bifold Doors – Minimal profile & insulation",
//                 "Retractable Roofs – All-weather usability",
//                 "Smoke & Natural Ventilation Systems",
//                 "Movable Walls – Flexible acoustic separation",
//                 "Office Glass Partitions – Sleek and customizable",
//               ].map((item, i) => (
//                 <motion.li
//                   key={i}
//                   variants={fadeUp}
//                   whileHover={{ x: 5 }}
//                   className="flex items-start gap-3"
//                 >
//                   <Check className="mt-1 shrink-0" size={20} style={{ color: "#0891b2" }} />
//                   <span>{item}</span>
//                 </motion.li>
//               ))}
//             </motion.ul>
//           </motion.div>

//           {/* Right side image */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             className="relative rounded-3xl overflow-hidden shadow-2xl group"
//           >
//             <Image
//               src="/assets/image/offer-main.png"
//               alt="architecture"
//               width={700}
//               height={600}
//               className="object-cover max-h-[500px] group-hover:scale-105 transition duration-700"
//             />
//             <div className="absolute inset-0 border-8 border-white/20 rounded-3xl pointer-events-none" />
//             <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
//               <p className="text-white text-lg font-light">Innovation in every detail</p>
//             </div>
//           </motion.div>
//         </div>

//         {/* ================= BOTTOM CAROUSEL ================= */}
//         <div className="relative mt-20">
//           <div className="flex justify-between items-center mb-8">
//             <h3 className="text-2xl font-semibold text-gray-900">Explore Our Services</h3>
//             <div className="flex gap-2">
//               <button
//                 onClick={scrollPrev}
//                 disabled={!prevBtnEnabled}
//                 className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <ChevronLeft size={20} />
//               </button>
//               <button
//                 onClick={scrollNext}
//                 disabled={!nextBtnEnabled}
//                 className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <ChevronRight size={20} />
//               </button>
//             </div>
//           </div>

//           {/* Embla Carousel with proper side spacing */}
//           <div className="overflow-hidden px-4 py-4" ref={emblaRef}>
//             <div className="flex ">
//               {services.map((service, i) => (
//                 <div key={i} className="flex-[0_0_340px] min-w-0 ms-5">
//                   {/* Clean Card Design – No Blur */}
//                   <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: i * 0.1, duration: 0.5 }}
//                     whileHover={{ y: -8, transition: { duration: 0.2 } }}
//                     className="group relative h-[400px] rounded-2xl overflow-hidden shadow-xl cursor-pointer "
//                   >
//                     {/* Image */}
//                     <Image
//                       src={service.image}
//                       alt={service.title}
//                       fill
//                       className="object-cover group-hover:scale-105 transition duration-500"
//                     />

//                     {/* Dark gradient overlay – no blur */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

//                     {/* Content panel – solid gradient background */}
//                     <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
//                       <h4 className="text-xl font-bold text-white mb-1">{service.title}</h4>
//                       <p className="text-sm text-white/80 mb-3">{service.description}</p>

//                       {/* Hover action */}
//                       <motion.div
//                         initial={{ opacity: 0, x: -10 }}
//                         whileHover={{ opacity: 1, x: 0 }}
//                         className="flex items-center gap-1 text-white/90 text-sm font-medium"
//                       >
//                         <span>Discover more</span>
//                         <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
//                       </motion.div>
//                     </div>

//                     {/* Subtle corner accent */}
//                     <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg" />
//                   </motion.div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Dots indicator */}
//           <div className="flex justify-center gap-2 mt-8">
//             {scrollSnaps.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => scrollTo(i)}
//                 className={`w-2 h-2 rounded-full transition-all ${
//                   i === selectedIndex ? "w-6" : "bg-gray-300"
//                 }`}
//                 style={i === selectedIndex ? { backgroundColor: "#0891b2" } : {}}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const services = [
  {
    title: "Acoustic Movable Walls",
    description: "Flexible soundproof partitions",
    image: "/assets/image/offer8.png",
  },
  {
    title: "Smoke Ventilation",
    description: "Advanced air management",
    image: "/assets/image/offer9.png",
  },
  {
    title: "Smoke Extraction Systems",
    description: "Emergency safety solutions",
    image: "/assets/image/offer3.png",
  },
  {
    title: "Smoke Ventilation Dubai Airport",
    description: "Large-scale projects",
    image: "/assets/image/offer10.png",
  },
  {
    title: "Retractable Roof",
    description: "Adaptable all-weather spaces",
    image: "/assets/image/offer11.png",
  },
  {
    title: "Office Glass Partitions",
    description: "Modern workspace design",
    image: "/assets/image/offer12.png",
  },
];

export default function WhatWeOfferSection() {
  const sectionRef = useRef(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const onSelect = useCallback(
    (emblaApi: any) => setSelectedIndex(emblaApi.selectedScrollSnap()),
    [],
  );

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative py-8 sm:py-14 lg:py-18 bg-white text-slate-900 overflow-hidden"
    >
      {/* Background Architectural Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 z-10">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 lg:gap-8 mb-16 sm:mb-24 lg:mb-32">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-cyan-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
            >
              Our Expertise
            </motion.span>
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tighter leading-[0.9]">
              What We <br />
              <span className="font-serif italic font-medium text-slate-400">
                Offer.
              </span>
            </h2>
          </div>
          <motion.div
            style={{ scaleX: lineScale }}
            className="hidden md:block h-[1px] flex-1 bg-slate-200 mx-12 origin-left"
          />
          <p className="max-w-xs text-slate-500 text-xs sm:text-sm leading-relaxed">
            Engineering elegance through high-performance architecture and
            durable glass systems.
          </p>
        </div>

        {/* Feature Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start mb-16 sm:mb-24 lg:mb-32">
          {/* Left Side: Services Checklist */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Smart Solutions for <br />
                Modern Spaces
              </h3>
              <p className="text-slate-500 text-base sm:text-lg">
                Explore our range of systems engineered for elegance and
                durability.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                "Frameless Sliding Systems",
                "Thermal Bifold Doors",
                "Retractable Roofs",
                "Smoke & Natural Ventilation",
                "Movable Walls",
                "Office Glass Partitions",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 py-4 border-b border-slate-100 group cursor-pointer"
                >
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-300 group-hover:text-cyan-600 transition-colors">
                    0{i + 1}
                  </span>
                  <span className="text-base sm:text-lg font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                    {item}
                  </span>
                  <ArrowUpRight className="ml-auto opacity-0 group-hover:opacity-100 group-hover:text-cyan-600 transition-all size-5" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Main Hero Image with Frame */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/assets/image/offer-main.png"
                alt="Architecture"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <p className="text-xs tracking-[0.2em] uppercase font-bold mb-2">
                  Innovation
                </p>
                <p className="text-2xl font-light italic font-serif">
                  In every detail.
                </p>
              </div>
            </motion.div>

            {/* Decorative Frame Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-r-2 border-t-2 border-cyan-600/20 rounded-tr-3xl -z-10" />
          </div>
        </div>

        {/* Horizontal Slider: Carousel */}
        <div className="mt-16 sm:mt-20 ">
          <div className="flex justify-between items-center mb-8 sm:mb-12">
            <h3 className="text-sm font-bold tracking-widest uppercase text-slate-400">
              Services Gallery
            </h3>
            <div className="flex gap-2 sm:gap-4">
              <button
                onClick={scrollPrev}
                className="p-2 sm:p-4 rounded-full border border-slate-100 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 sm:p-4 rounded-full border border-slate-100 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden max-w-9xl mx-auto" ref={emblaRef}>
            <div className="flex">
              {services.map((service, i) => (
                <div
                  key={i}
                  className="flex-[0_0_85%] md:flex-[0_0_40%] lg:flex-[0_0_30%] min-w-0 pe-4 py-4"
                >
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="group relative h-[300px] sm:h-[380px] lg:h-[450px] rounded-2xl overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />

                    <div className="absolute bottom-8 left-8 right-8">
                      <p className="text-cyan-400 text-[8px] sm:text-[10px] font-bold tracking-widest uppercase mb-2">
                        Service Portfolio
                      </p>
                      <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {service.title}
                      </h4>
                      <p className="text-slate-300 text-xs sm:text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Tracker Line */}
          <div className="mt-12 sm:mt-16 flex items-center gap-4 sm:gap-6">
            <span className="text-xs font-bold text-slate-300">01</span>
            <div className="h-[1px] flex-1 bg-slate-100 relative">
              <motion.div
                className="absolute h-full bg-cyan-600 left-0 top-0"
                animate={{
                  width: `${((selectedIndex + 1) / scrollSnaps.length) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs font-bold text-slate-300">
              0{scrollSnaps.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
