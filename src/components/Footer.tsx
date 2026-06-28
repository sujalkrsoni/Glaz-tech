"use client";

import React from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FiSend, FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "About Us", href: "/about-us" },
    { label: "Project", href: "/project" },
    { label: "Product", href: "/product" },
    { label: "Contact Us", href: "/contact-us" },
  ];

  const categories = [
    "Aluminium & Glass Specialists",
    "Thermal Bifolding Doors",
    "Retractable Roof Systems",
    "Smoke Ventilation",
    "Acoustic Movable Walls",
  ];

  return (
    <footer className="bg-[#e7dfd8]/80 border-t border-slate-200 text-slate-900">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto py-10 px-6 md:px-10 max-w-9xl ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* COMPANY & SERVICES */}
          <div className="space-y-8">
            <Link href="/">
              <Image
                src="/assets/logo/logo.webp"
                width={140}
                height={60}
                className="h-16 w-auto  brightness-100"
                alt="Glaztech Logo"
              />
            </Link>

            <ul className="space-y-3">
              {categories.map((item, i) => (
                <li
                  key={i}
                  className="text-sm font-medium text-slate-500 flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-cyan-600 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>

            {/* SOCIAL - Refined Monochrome */}
            <div className="flex gap-3">
              {[FaFacebookF, FaYoutube, FaInstagram, FaLinkedinIn].map(
                (Icon, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ y: -3 }}
                    className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-full text-slate-600 hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-sm"
                  >
                    <Icon size={14} />
                  </motion.a>
                ),
              )}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-slate-900">
              Navigation
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-cyan-600 transition-colors"
                  >
                    {link.label}
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT - Architectural Style */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-slate-900">
              Headquarters
            </h4>
            <div className="space-y-6 text-sm text-slate-500 leading-relaxed">
              <div className="space-y-1 font-bold ">
                <p className="font-bold text-slate-900 tracking-tight">
                  GLAZTECH ALUMINIUM & GLASS L.L.C
                </p>
                <p>Al Quasis Industrial Area I,</p>
                <p>Dubai, United Arab Emirates</p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-200">
                <a
                  href="tel:+971562345099"
                  className="block text-slate-900 font-bold hover:text-cyan-600 transition"
                >
                  +971 56 234 5099
                </a>
                <a
                  href="mailto:info@glaz-tech.com"
                  className="block font-medium hover:text-cyan-600 transition"
                >
                  info@glaz-tech.com
                </a>
              </div>
            </div>
          </div>

          {/* NEWSLETTER - Minimalist */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-900">
              Newsletter
            </h4>
            <p className="text-sm font-semibold text-slate-500 leading-relaxed">
              Join our network for the latest architectural insights and cooling
              solutions.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white border border-slate-200 px-5 py-4 rounded-xl outline-none text-sm focus:border-cyan-600 transition-all shadow-sm"
              />
              <button className="absolute right-2 top-2 bg-slate-900 text-white p-2.5 rounded-lg hover:bg-cyan-600 transition duration-300">
                <FiSend size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-[#0a2a5d] text-white py-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 text-center md:text-left">
            © {year} Glaz-Tech. International Architectural Systems.
          </p>
          <div className="flex gap-4 md:gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-400 justify-center md:justify-start">
            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
