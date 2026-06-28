"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";

const projects = [
  { title: "Glass Villa Alpha", category: "Residential", location: "Palm Jumeirah", description: "Minimalist frameless sliding systems.", image: "/assets/image/hero1.png" },
  { title: "Skyline Corporate", category: "Office", location: "DIFC Dubai", description: "Custom structural glazing for HQ.", image: "/assets/image/hero2.png" },
  { title: "The Atrium Mall", category: "Retail", location: "Business Bay", description: "Automated retractable roof system.", image: "/assets/image/hero3.png" },
  { title: "Desert Rose Oasis", category: "Hospitality", location: "Al Maha", description: "Thermal-break bifolding solutions.", image: "/assets/image/hero2.png" },
  { title: "Boutique Showroom", category: "Retail", location: "Jumeirah", description: "Ultra-clear panoramic shopfronts.", image: "/assets/image/hero1.png" },
  { title: "Penthouse Horizon", category: "Residential", location: "Dubai Marina", description: "Motorized sliding glass walls.", image: "/assets/image/hero2.png" },
  { title: "Emerald Tower", category: "Commercial", location: "Sheikh Zayed Rd", description: "Acoustic movable glass partitions.", image: "/assets/image/hero3.png" },
  { title: "Zabeel Extension", category: "Government", location: "Zabeel", description: "High-security ballistic glass façades.", image: "/assets/image/hero2.png" },
  { title: "The Cube Library", category: "Education", location: "Academic City", description: "Structural glass fin technology.", image: "/assets/image/hero1.png" },
  { title: "Oceanic Pavilion", category: "Leisure", location: "La Mer", description: "Corrosion-resistant marine systems.", image: "/assets/image/hero2.png" },
  { title: "Nexus Tech Hub", category: "Office", location: "Silicon Oasis", description: "Smart glass with automated tint.", image: "/assets/image/hero3.png" },
  { title: "Mansion G+2", category: "Residential", location: "Emirates Hills", description: "Large scale pivot door systems.", image: "/assets/image/hero2.png" },
  { title: "The Loft Studio", category: "Creative", location: "Al Quoz", description: "Industrial steel-look aluminum glass.", image: "/assets/image/hero1.png" },
  { title: "Crescent Hotel", category: "Hospitality", location: "Fujairah", description: "Frameless balcony balustrades.", image: "/assets/image/hero2.png" },
  { title: "Velvet Lounge", category: "Entertainment", location: "City Walk", description: "Sound-insulated bifold systems.", image: "/assets/image/hero3.png" },
  { title: "Modernist Majlis", category: "Residential", location: "Abu Dhabi", description: "Traditional design meets glass tech.", image: "/assets/image/hero2.png" },
  { title: "Iconic Bridge HQ", category: "Commercial", location: "Sharjah", description: "Spanning glass walkway systems.", image: "/assets/image/hero1.png" },
  { title: "Retail Loft 44", category: "Retail", location: "Dubai Hills", description: "Minimalist stacking glass walls.", image: "/assets/image/hero2.png" },
  { title: "Wellness Center", category: "Healthcare", location: "Healthcare City", description: "Anti-reflective medical grade glass.", image: "/assets/image/hero3.png" },
  { title: "Sunset Terrace", category: "Residential", location: "Ras Al Khaimah", description: "Retractable glass pergola systems.", image: "/assets/image/hero2.png" },
];

export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-white">
      <DynamicHeroSection
        pageName="Global Portfolio"
        description="A showcase of 20+ landmark installations redefining architectural glass engineering."
        backgroundImage="/assets/bg/project-hero.jpg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        ctaButton={{ text: "Explore Gallery", href: "#portfolio" }}
      />

      <section id="portfolio" className="py-14 lg:py-16 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-20 space-y-4">
             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-cyan-600 font-bold tracking-[0.5em] uppercase text-[10px] block">
               Featured Works
             </motion.span>
             <h2 className="text-5xl md:text-8xl font-light tracking-tighter leading-[0.9] text-slate-900">
               Engineering <span className="italic font-serif text-slate-400">Grandeur.</span>
             </h2>
          </div>

          {/* THE HYBRID GRID ENGINE */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10 auto-rows-[340px] grid-flow-dense">
            {projects.map((project, index) => {
              /**
               * LOGIC:
               * IF index < 6: Use "Featured" Bento Layout (Mixed)
               * IF index >= 6: Use "Standard" Grid Layout (3-per-row / 4-cols)
               */
              let colSpan = "lg:col-span-4"; 
              let rowSpan = "row-span-1";

              if (index < 6) {
                // Featured Pattern for the top 6 items
                if (index === 0) colSpan = "lg:col-span-8"; // Panorama Wide
                if (index === 1) { 
                  colSpan = "lg:col-span-4"; 
                  rowSpan = "row-span-2"; // Tall Portrait
                }
                if (index === 3) colSpan = "lg:col-span-8"; // Second Wide
              } else {
                // Standard Pattern for the rest (3 cards in a row)
                colSpan = "lg:col-span-4";
                rowSpan = "row-span-1";
              }

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
                  className={`group relative rounded-[2.5rem] overflow-hidden bg-slate-50 cursor-pointer ${colSpan} ${rowSpan}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-80 group-hover:opacity-95 transition-all duration-700" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end overflow-hidden">
                    <div className="transform translate-y-16 group-hover:translate-y-0 transition-transform duration-700 ease-[0.33,1,0.68,1]">
                        
                        <div className="flex items-center gap-2 text-cyan-400 mb-3">
                            <MapPin size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{project.location}</span>
                        </div>

                        <h3 className={`${(colSpan === 'lg:col-span-8') ? 'text-3xl md:text-5xl' : 'text-2xl'} font-bold text-white tracking-tighter mb-4 leading-none`}>
                            {project.title}
                        </h3>

                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                            <p className="text-slate-300 text-xs leading-relaxed mb-8 line-clamp-2 max-w-sm">
                                {project.description}
                            </p>
                            
                            <Link
                                href={`/project-details`}
                                className="group/btn relative inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/30 text-[9px] font-black uppercase tracking-[0.3em] text-white overflow-hidden transition-all"
                            >
                                <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                                <span className="relative z-10 group-hover/btn:text-slate-900 flex items-center gap-2 transition-colors">
                                    View Project <ArrowUpRight size={14} />
                                </span>
                            </Link>
                        </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER STATS */}
      <section className="bg-slate-50 py-32 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
            {[
                { val: "20+", label: "Installations" },
                { val: "Dubai", label: "Studio Hub" },
                { val: "100k+", label: "Tested Cycles" },
                { val: "99%", label: "Efficiency" }
            ].map((stat, i) => (
                <div key={i} className="space-y-4">
                    <p className="text-5xl font-light tracking-tighter text-slate-900">{stat.val}</p>
                    <div className="h-[1px] w-12 bg-cyan-500 mx-auto" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">{stat.label}</p>
                </div>
            ))}
         </div>
      </section>
    </div>
  );
}