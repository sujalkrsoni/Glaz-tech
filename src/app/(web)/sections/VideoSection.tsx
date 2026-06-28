"use client";

import React, { useState } from "react";
import { Play, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const VideoSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Parallax effect for the background image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background with Parallax Scale */}
      <motion.div
        style={{
          scale: backgroundScale,
          backgroundImage: "url('/assets/image/video-section-bg.png')",
        }}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
      />

      {/* Sophisticated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px]" />

      {/* Central Content */}
      <motion.div style={{ y: contentY }} className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8"
        >
          {/* Label */}
          <span className="text-white font-bold tracking-[0.5em] uppercase text-[9px] sm:text-[10px] drop-shadow-lg">
            Experience Glaztech
          </span>

          {/* Premium Play Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center w-20 sm:w-24 md:w-28 lg:w-32 h-20 sm:h-24 md:h-28 lg:h-32 transition-transform duration-500 hover:scale-110"
          >
            {/* Outer Rings */}
            <span className="absolute inset-0 rounded-full border border-white/30 scale-100 group-hover:scale-125 transition-transform duration-700" />
            <span className="absolute inset-0 rounded-full border border-white/10 animate-ping" />

            {/* Main Button Body */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-full border border-white/40 flex items-center justify-center shadow-2xl transition-colors group-hover:bg-cyan-600 group-hover:border-cyan-500">
              <Play
                className="text-white fill-white ml-1 transition-transform group-hover:scale-110"
                size={24}
              />
            </div>
          </button>

          <h3 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic font-serif drop-shadow-2xl">
            Engineering{" "}
            <span className="font-sans font-bold not-italic">
              Transparency.
            </span>
          </h3>
        </motion.div>
      </motion.div>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/95 backdrop-blur-2xl flex items-center justify-center z-[100] p-4 md:p-12"
          >
            {/* Close Overlay Trigger */}
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(8,145,178,0.3)] bg-black"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X size={24} />
              </button>

              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/PrNsf_xHfEU?autoplay=1"
                title="Glaztech Experience"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoSection;
