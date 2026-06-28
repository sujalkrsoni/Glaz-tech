"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCategories } from "@/app/(web)/hooks/useCategories";
import { products } from "@/data/products";

const WebHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const pathname = usePathname();

  const { categories, loading: categoriesLoading } = useCategories();
  const allProducts = products;

  const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Product", href: "/product", hasDropdown: true },
    { label: "Gallery", href: "/gallery" },
    { label: "Blogs", href: "/blogs" },
  ];

  // Check if a link is active
  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    // Special case: Product tab should be active for both /product and /categories
    if (href === "/product") {
      return (
        pathname.startsWith("/product") || pathname.startsWith("/categories")
      );
    }
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500    max-w-9xl mx-auto px-4 sm:px-6 lg:px-12 ${
        isScrolled ? "py-5" : "py-5"
      }`}
    >
      <div
        className={` transition-all backdrop-blur-xl  duration-500 rounded-2xl flex items-center justify-between px-6 py-3 ${
          isScrolled
            ? "bg-[#e7dfd8]/80 shadow-[0_8px_32px_rgba(0,0,0,0.2)] border border-white/20"
            : "bg-white/10 border border-white/20"
        }`}
      >
        {/* Logo Section */}
        <Link href="/" className="relative z-10">
          <Image
            src="/assets/logo/logo.webp"
            alt="Glaztech"
            width={120}
            height={40}
            className={`h-14 ms-4 py-2 w-auto transition-all duration-500 scale-150 `}
          />
        </Link>

        {/* Desktop Nav - Centered */}
        <nav className="hidden lg:flex items-center gap-10">
          {navigationLinks.map((link) => {
            const isActive = isActiveLink(link.href);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="group relative"
                  onMouseEnter={() => setIsProductDropdownOpen(true)}
                  onMouseLeave={() => setIsProductDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.2em] transition-colors ${
                      isActive || isProductDropdownOpen
                        ? isScrolled
                          ? "text-cyan-600"
                          : "text-cyan-400"
                        : isScrolled
                          ? "text-slate-800 hover:text-cyan-600"
                          : "text-white hover:text-cyan-400"
                    }`}
                  >
                    {link.label}
                  </Link>
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-cyan-600 transition-all duration-300 ${
                      isActive || isProductDropdownOpen
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isProductDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.99 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-3 w-[760px] rounded-2xl border border-white/50 shadow-[0_20px_40px_rgba(0,0,0,0.1)] z-50 overflow-hidden bg-white/70 backdrop-blur-md"
                      >
                        <div className="p-5">
                          {/* Minimalist Label */}
                          <div className="flex items-center gap-3 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700">
                              Architectural Systems
                            </h4>
                          </div>

                          {/* Clean Grid - No Underlines */}
                          <div className="grid grid-cols-4 gap-x-8 gap-y-0.5">
                            {categoriesLoading ? (
                              <div className="col-span-4 py-8 text-center text-gray-500">
                                Loading categories...
                              </div>
                            ) : categories.length > 0 ? (
                              <>
                                {categories.map((category) => (
                                  <Link
                                    key={category._id}
                                    href={`/categories/${category.slug}`}
                                    onClick={() =>
                                      setIsProductDropdownOpen(false)
                                    }
                                    className="py-1.5 flex items-center transition-all duration-300 ease-in-out"
                                  >
                                    <span className="text-[13px] text-black hover:text-cyan-600 hover:border-b-2 hover:border-cyan-600 hover:translate-x-1 transition-all duration-300 ease-in-out pb-0.5 inline-block">
                                      {category.name}
                                    </span>
                                  </Link>
                                ))}
                                {/* View All Option - Last Item */}
                                <Link
                                  href="/categories"
                                  onClick={() =>
                                    setIsProductDropdownOpen(false)
                                  }
                                  className="py-1.5 flex items-center transition-all duration-300 ease-in-out"
                                >
                                  <span className="text-[13px] font-bold text-cyan-600 hover:text-cyan-700 hover:translate-x-1 transition-all duration-300 ease-in-out pb-0.5 inline-flex items-center gap-2">
                                    View All <ArrowRight size={14} />
                                  </span>
                                </Link>
                              </>
                            ) : (
                              <div className="col-span-4 py-8 text-center text-gray-500">
                                No categories found
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative text-[13px] font-bold uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? isScrolled
                      ? "text-cyan-600"
                      : "text-cyan-400"
                    : isScrolled
                      ? "text-slate-800 hover:text-cyan-600"
                      : "text-white hover:text-cyan-400"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-cyan-600 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Action Section */}
        <div className="flex items-center gap-6">
          <a
            href="tel:+971562345099"
            className={`hidden md:flex items-center gap-3 transition-all ${
              isScrolled ? "text-slate-900" : "text-white"
            }`}
          >
            <div
              className={`p-2 rounded-full border transition-colors ${
                isScrolled ? "border-slate-200" : "border-white/20"
              }`}
            >
              <Phone
                size={16}
                className={`text-cyan-600 ${isScrolled ? "text-cyan-600" : "text-white"}`}
              />
            </div>
            <span className="text-sm font-bold tracking-tighter">
              +971 56 234 5099
            </span>
          </a>

          <Link
            href="/contact-us"
            className={`hidden lg:flex px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${
              isScrolled
                ? "bg-slate-900 text-white hover:bg-cyan-600"
                : "bg-white text-slate-900 hover:bg-cyan-50"
            }`}
          >
            Inquiry
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? "text-slate-900" : "text-white"
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <Image
                src="/assets/logo/logo.webp"
                alt="Logo"
                width={100}
                height={30}
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-900"
              >
                <X size={32} />
              </button>
            </div>

            <nav className="flex flex-col gap-8">
              {navigationLinks.map((link, i) => {
                const isActive = isActiveLink(link.href);

                if (link.hasDropdown) {
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="space-y-4"
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-4xl font-light tracking-tighter flex justify-between items-center group transition-colors ${
                          isActive
                            ? "text-cyan-600 font-semibold"
                            : "text-slate-900 group-hover:text-cyan-600"
                        }`}
                      >
                        {link.label}
                        <ArrowRight
                          className={`transition-all ${
                            isActive
                              ? "opacity-100 translate-x-2"
                              : "opacity-0 group-hover:opacity-100 group-hover:translate-x-2"
                          }`}
                        />
                      </Link>

                      {/* Mobile Dropdown */}
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.3 }}
                        className="pl-6 space-y-6 border-l-2 border-cyan-500/50"
                      >
                        {/* Categories */}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-3">
                            Categories
                          </p>
                          <div className="space-y-2">
                            <Link
                              href="/categories"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-sm font-semibold text-slate-900 hover:text-cyan-600 transition-colors"
                            >
                              View All
                            </Link>
                            {categoriesLoading ? (
                              <p className="text-sm text-gray-500">
                                Loading...
                              </p>
                            ) : categories.length > 0 ? (
                              categories.map((category) => (
                                <Link
                                  key={category._id}
                                  href={`/categories/${category.slug}`}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block text-sm text-slate-700 hover:text-cyan-600 transition-colors"
                                >
                                  {category.name}
                                </Link>
                              ))
                            ) : (
                              <p className="text-sm text-gray-500">
                                No categories
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Products */}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-3">
                            Featured Products
                          </p>
                          <div className="space-y-2">
                            <Link
                              href="/product"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-sm font-semibold text-slate-900 hover:text-cyan-600 transition-colors"
                            >
                              View All
                            </Link>
                            {allProducts.slice(0, 4).map((product) => (
                              <Link
                                key={product.slug}
                                href={`/product/${product.slug}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-sm text-slate-700 hover:text-cyan-600 transition-colors"
                              >
                                {product.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-4xl font-light tracking-tighter flex justify-between items-center group transition-colors ${
                        isActive
                          ? "text-cyan-600 font-semibold"
                          : "text-slate-900 group-hover:text-cyan-600"
                      }`}
                    >
                      {link.label}
                      <ArrowRight
                        className={`transition-all ${
                          isActive
                            ? "opacity-100 translate-x-2"
                            : "opacity-0 group-hover:opacity-100 group-hover:translate-x-2"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                href="/contact-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 py-5 bg-slate-900 text-white rounded-2xl text-center font-bold uppercase tracking-[0.2em]"
              >
                Contact Us
              </Link>
            </nav>

            <div className="mt-auto border-t pt-10">
              <p className="text-slate-400 text-xs uppercase tracking-widest mb-4">
                Get in touch
              </p>
              <a
                href="tel:+971562345099"
                className="text-2xl font-bold text-slate-900"
              >
                +971 56 234 5099
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default WebHeader;
