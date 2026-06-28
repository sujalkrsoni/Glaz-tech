"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";

const featuredProjects = [
  {
    title: "Moveable Glass Wall",
    image: "/assets/image/project1.png",
    size: "large",
  },
  { title: "Folding Walls", image: "/assets/image/offer13.png", size: "small" },
  { title: "Moveable Walls", image: "/assets/image/offer8.png", size: "small" },
  {
    title: "Service & Maintenance",
    image: "/assets/image/project2.png",
    size: "medium",
  },
];

const carouselProjects = [
  { title: "Automatic Swing Door", image: "/assets/image/project3.png" },
  { title: "Fixed Glass Roof", image: "/assets/image/project4.png" },
  { title: "Retractable Roof", image: "/assets/image/offer16.png" },
  { title: "Bi Folding Door", image: "/assets/image/offer13.png" },
  { title: "Vertical Sliding System", image: "/assets/image/project6.png" },
  { title: "Automatic Sliding Doors", image: "/assets/image/project5.png" },
];

export default function ProjectsSection() {
  return (
    <section className="py-10 sm:py-14 lg:py-16 max-w-9xl mx-auto bg-white overflow-hidden">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* HEADER: Sophisticated & Minimal */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 lg:gap-8 mb-16 sm:mb-20 lg:mb-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-cyan-600">
                Our Portfolio
              </h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-light text-slate-900 leading-tight">
                Built with <span className="italic font-serif">Precision</span>,{" "}
                <br />
                Designed for <span className="font-bold">Impact</span>.
              </h3>
            </motion.div>
          </div>
          <Link
            href="/project"
            className="group flex items-center gap-2 sm:gap-3 text-slate-900 font-semibold text-sm sm:text-base tracking-tight hover:text-cyan-600 transition-colors pb-2 border-b border-slate-200"
          >
            Explore Full Archive{" "}
            <MoveRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* FEATURED BENTO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-16 sm:mb-24 lg:mb-32 auto-rows-[250px] sm:auto-rows-[300px]">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`relative group overflow-hidden rounded-lg sm:rounded-2xl bg-slate-100 ${
                i === 0
                  ? "sm:col-span-1 lg:col-span-2 lg:row-span-2"
                  : i === 3
                    ? "sm:col-span-2 lg:col-span-2"
                    : ""
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Glassmorphism Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6 sm:p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-white text-lg sm:text-2xl font-bold">
                    {project.title}
                  </h4>
                  <p className="text-cyan-400 text-sm font-medium mt-1 uppercase tracking-widest">
                    Case Study
                  </p>
                </div>
              </div>
              {/* Static Minimal Label (visible when not hovered) */}
              <div className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm group-hover:opacity-0 transition-opacity">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-tighter">
                  {project.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* RECENT PROJECTS: Seamless Horizontal Scroll */}
        <div className="relative">
          <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <div className="h-[1px] w-12 bg-cyan-600" />
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
              Recent Installations
            </h4>
          </div>

          <div className="flex gap-4 sm:gap-6 lg:gap-8 overflow-x-auto pb-8 sm:pb-10 no-scrollbar scroll-smooth snap-x">
            {carouselProjects.map((project, i) => (
              <div
                key={i}
                className="min-w-[280px] sm:min-w-[320px] snap-start"
              >
                <div className="relative h-[180px] sm:h-[240px] rounded-lg sm:rounded-xl overflow-hidden mb-3 sm:mb-4 group">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <h5 className="font-bold text-slate-800 text-sm sm:text-lg tracking-tight leading-tight max-w-[200px]">
                    {project.title}
                  </h5>
                  <button className="p-1.5 sm:p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-cyan-600 hover:text-white transition-colors flex-shrink-0">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FINAL CTA: Floating feel */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <Link
            href="/project"
            className="relative overflow-hidden px-6 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 bg-slate-900 text-white rounded-full group text-sm sm:text-base"
          >
            <span className="relative z-10 font-bold tracking-tight">
              Launch Portfolio
            </span>
            <div className="absolute inset-0 bg-cyan-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}
