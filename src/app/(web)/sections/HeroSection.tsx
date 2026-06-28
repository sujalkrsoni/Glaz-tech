"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { Post } from "@/hooks/apiUtils";
import { useProducts } from "@/app/(web)/hooks/useProducts";

// Define the structure of a slide
interface Slide {
  image: string;
  tagline: string;
  title: string;
  description: string;
  features: string[];
  ctaPrimary: { text: string; link: string };
  ctaSecondary: { text: string; link: string };
}

// Array of slides – you can easily add or modify slides here
const slides: Slide[] = [
  {
    image: "/assets/image/hero1.png",
    tagline: "“Your Vision, Our Intelligence.”",
    title: "Automatic Roof\nSystems",
    description:
      "Sky above. Control within. Glaztech's motorized roof solutions open your space to natural light and air — redefining comfort with intelligent design.",
    features: [
      "100% Satisfaction Guaranteed",
      "Advanced Quality Control Systems",
    ],
    ctaPrimary: { text: "Let's Start", link: "/contact-us" },
    ctaSecondary: { text: "Our Services", link: "/product" },
  },
  {
    image: "/assets/image/hero2.png",
    tagline: "“Seamless Integration, Effortless Operation.”",
    title: "Smart Glass\nSolutions",
    description:
      "Switch from transparent to private instantly. Our smart glass technology gives you total control over light and visibility with just a tap.",
    features: ["Energy Efficient", "Privacy on Demand", "UV Protection"],
    ctaPrimary: { text: "Discover Smart Glass", link: "/smart-glass" },
    ctaSecondary: { text: "View Products", link: "/product" },
  },
  {
    image: "/assets/image/hero3.png",
    tagline: "“Innovation That Breathes.”",
    title: "Motorized Sliding\nDoors",
    description:
      "Smooth, silent, and sophisticated. Our motorized sliding doors merge architectural beauty with cutting‑edge automation for the ultimate entry experience.",
    features: ["Touchless Operation", "Customizable Design", "Safety Sensors"],
    ctaPrimary: { text: "Explore Doors", link: "/sliding-doors" },
    ctaSecondary: { text: "All Products", link: "/product" },
  },
];

const HeroSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const { products, loading: productsLoading, error: productsError } =
    useProducts();

  const [inquiryData, setInquiryData] = useState({
    name: "",
    phone: "",
    product: "",
  });
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<
    | { type: "success" | "error"; message: string }
    | null
  >(null);

  const validateName = (value: string) => value.trim().length >= 2;
  const validatePhone = (value: string) =>
    /^\+?[0-9\s().-]{7,20}$/.test(value.trim());
  const validateProduct = (value: string) =>
    typeof value === "string" && value.trim().length > 0;

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Current slide data
  const currentSlide = slides[index];

  const handleInquiryChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setInquiryData((prev) => ({ ...prev, [name]: value }));
    if (inquiryResult) setInquiryResult(null);
  };

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInquiryResult(null);

    const isValid =
      validateName(inquiryData.name) &&
      validatePhone(inquiryData.phone) &&
      validateProduct(inquiryData.product);

    if (!isValid) {
      setInquiryResult({
        type: "error",
        message: "Please enter your name, phone, and select a product.",
      });
      return;
    }

    const selectedProduct = products.find((p) => p._id === inquiryData.product);

    try {
      setIsSubmittingInquiry(true);

      await Post(
        "api/inquiry",
        {
          name: inquiryData.name.trim(),
          phone: inquiryData.phone.trim(),
          product: inquiryData.product,
          subject: selectedProduct
            ? `Product Inquiry - ${selectedProduct.name}`
            : "Product Inquiry",
          message: selectedProduct
            ? `Interested in ${selectedProduct.name}`
            : "Product inquiry",
          source: "home-hero",
        },
        15000,
      );

      setInquiryResult({
        type: "success",
        message: "Request submitted! Our team will contact you within 24 hours.",
      });
      setInquiryData({ name: "", phone: "", product: "" });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to submit request";
      setInquiryResult({ type: "error", message });
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  // Variants for the text block crossfade
  const textVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-black">
      {/* Background Carousel with Ken Burns effect */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{
              backgroundImage: `url(${currentSlide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </AnimatePresence>

        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent"
          animate={{
            background: [
              "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,20,30,0.5) 50%, rgba(0,0,0,0.3) 100%)",
              "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,40,50,0.6) 50%, rgba(0,0,0,0.3) 100%)",
              "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,20,30,0.5) 50%, rgba(0,0,0,0.3) 100%)",
            ],
          }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        />

        {/* Slide progress bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-cyan-400 z-10"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear", repeat: Infinity }}
          style={{ originX: 0 }}
        />
      </div>

      {/* Main content */}
      <div className="relative w-full max-w-9xl mx-auto z-10  px-4 sm:px-6 lg:px-12">
        <div className="sm:px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center pt-6 md:pt-10">
            {/* LEFT SIDE – Animated text that changes with slide */}
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-white space-y-3 md:space-y-4"
              >
                <p className="text-xs md:text-sm text-cyan-300 font-medium tracking-wide">
                  {currentSlide.tagline}
                </p>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl font-bold leading-tight whitespace-pre-line break-words">
                  {currentSlide.title}
                </h1>

                <p className="text-sm md:text-base text-gray-200 max-w-xl">
                  {currentSlide.description}
                </p>

                {/* Feature points */}
                <div className="space-y-2">
                  {currentSlide.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle
                        className="text-cyan-400 flex-shrink-0"
                        size={20}
                      />
                      <span className="text-sm md:text-base">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 items-center sm:items-start">
                  {/* Primary CTA: Solid Cyan -> Slides UP to become Transparent */}
                  <Link
                    href={currentSlide.ctaPrimary.link}
                    className="group relative px-6 sm:px-8 py-3 rounded-full border border-cyan-600 font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white transition-all duration-500 active:scale-95 text-center min-w-[180px] overflow-hidden"
                  >
                    {/* The Solid Color Layer: Visible by default, slides out on hover */}
                    <div className="absolute inset-0 bg-cyan-600 z-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1] group-hover:-translate-y-full" />

                    <span className="relative z-10 flex items-center whitespace-nowrap justify-center gap-2">
                      {currentSlide.ctaPrimary.text}
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </Link>

                  {/* Secondary CTA: Transparent -> Slides UP to become Solid White */}
                  <Link
                    href={currentSlide.ctaSecondary.link}
                    className="group relative px-6 sm:px-8 py-3 rounded-full border border-white/40 font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-white transition-all duration-500 hover:border-white hover:text-slate-900 active:scale-95 text-center min-w-[180px] overflow-hidden"
                  >
                    {/* The Filling Layer: Hidden below, slides in on hover */}
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />

                    <span className="relative z-10 flex items-center whitespace-nowrap justify-center gap-2">
                      {currentSlide.ctaSecondary.text}
                      <ArrowUpRight className="size-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* RIGHT SIDE – Premium Glass Form */}
            <motion.div
              className="hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] border border-white/10 lg:flex backdrop-blur-2xl bg-white/5 ml-auto justify-center lg:justify-end rounded-[2rem] w-full max-w-sm mt-6 lg:mt-0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="p-6 md:p-8 w-full text-white relative">
                {/* Subtle Glass Reflection Light */}
                <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-45 pointer-events-none" />

                <div className="relative z-10">
                  <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-center mb-2 text-cyan-400">
                    Inquiry
                  </h3>
                  <h4 className="text-2xl font-light italic font-serif text-center mb-6">
                    Product{" "}
                    <span className="font-sans font-bold not-italic text-white">
                      Enquiry
                    </span>
                  </h4>

                  <form className="space-y-3" onSubmit={handleInquirySubmit}>
                    <div className="group relative">
                      <motion.input
                        whileFocus={{
                          backgroundColor: "rgba(255,255,255,0.15)",
                        }}
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={inquiryData.name}
                        onChange={handleInquiryChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-500/50 transition-all duration-300 text-sm"
                      />
                    </div>

                    <div className="group relative">
                      <motion.input
                        whileFocus={{
                          backgroundColor: "rgba(255,255,255,0.15)",
                        }}
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={inquiryData.phone}
                        onChange={handleInquiryChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-500/50 transition-all duration-300 text-sm"
                      />
                    </div>

                    <div className="group relative">
                      <select
                        name="product"
                        value={inquiryData.product}
                        onChange={handleInquiryChange}
                        disabled={productsLoading || !!productsError}
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white/70 focus:outline-none focus:border-cyan-500/50 transition-all duration-300 text-sm appearance-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <option className="bg-slate-900 text-white" value="">
                          {productsLoading
                            ? "Loading products..."
                            : productsError
                              ? "Unable to load products"
                              : "Select Product"}
                        </option>
                        {products.map((product) => (
                          <option
                            key={product._id}
                            value={product._id}
                            className="bg-slate-900 text-white"
                          >
                            {product.name}
                          </option>
                        ))}
                      </select>
                      {/* Custom Chevron for select */}
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                        <ArrowUpRight size={14} className="rotate-45" />
                      </div>
                    </div>

                    {/* Submit Button - Matching your CTA style */}
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmittingInquiry}
                      className="group relative w-full mt-3 px-6 py-3 rounded-full border border-cyan-500 bg-cyan-600 font-bold text-xs uppercase tracking-[0.2em] text-white overflow-hidden transition-all duration-500 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {/* The "Emptying" Layer: Slides up on hover */}
                      <div className="absolute inset-0 bg-slate-900/40 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />

                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmittingInquiry ? "Submitting..." : "Submit Request"}
                        <FiSend className="size-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </motion.button>
                  </form>

                  {inquiryResult ? (
                    <p
                      className={`mt-4 text-[10px] text-center font-semibold ${
                        inquiryResult.type === "success"
                          ? "text-green-300"
                          : "text-red-300"
                      }`}
                    >
                      {inquiryResult.message}
                    </p>
                  ) : null}

                  <p className="mt-6 text-[8px] text-center text-white/40 uppercase tracking-[0.2em]">
                    Our team will contact you within 24 hours
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Optional floating particles or shapes - Hidden on mobile */}
      <motion.div
        className="hidden md:block absolute bottom-10 left-10 w-24 h-24 rounded-full bg-cyan-500/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden md:block absolute top-20 right-20 w-48 h-48 rounded-full bg-purple-500/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1], y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
      />
    </section>
  );
};

export default HeroSection;
