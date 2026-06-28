"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";

type BlueCTAProps = {
  text: string;
  href?: string;
  icon?: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export default function BlueCTA({
  text,
  href,
  icon,
  className = "",
  type = "button",
  onClick,
  disabled = false,
}: BlueCTAProps) {
  const baseClasses =
    "group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-cyan-500 bg-cyan-600 font-bold text-[11px] uppercase tracking-[0.2em] text-white overflow-hidden transition-all duration-500 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed";

  const content = (
    <>
      {/* sliding white layer */}
      <div className="absolute inset-0 bg-white -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1]" />

      {/* text */}
      <span className="relative z-10 flex items-center gap-2 group-hover:text-cyan-600 transition-colors duration-500">
        {text}
      </span>

      {/* icon */}
      <span className="relative z-10 transition-all duration-500 group-hover:text-cyan-600 group-hover:translate-x-1 group-hover:-translate-y-1">
        {icon ? icon : <ArrowUpRight size={18} />}
      </span>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {href ? (
        <Link href={href} className={`${baseClasses} ${className}`}>
          {content}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseClasses} w-full ${className}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
