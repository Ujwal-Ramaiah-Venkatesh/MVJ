"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COLLECTION_SLIDES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function CollectionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setSearchOpen } = useStore();
  const current = COLLECTION_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? COLLECTION_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === COLLECTION_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="collections"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 py-16 transition-colors duration-700 sm:px-12 sm:py-20"
      style={{ backgroundColor: current.bgTint }}
    >
      {/* Top Header Block */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px]">
        <p className="text-[10.5px] font-medium tracking-[0.32em] text-[#7D7163] uppercase tabular-nums">
          COLLECTIONS &nbsp; {current.indexLabel}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + "-header"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-2 max-w-md"
          >
            <h2 className="font-serif-editorial text-4xl font-normal tracking-tight text-[#181614] sm:text-5xl">
              {current.title}
            </h2>
            <p className="mt-2 text-sm text-[#5F564B]">{current.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Stage: Giant Sliding Typography + True Transparent Jewellery Cutout */}
      <div className="relative my-6 flex min-h-[340px] w-full flex-col items-center justify-center sm:my-8 sm:min-h-[470px]">
        {/* Bold Editorial Typography cleanly visible above/behind cutouts on mobile & desktop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + "-watermark"}
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -45 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative z-0 mb-2 flex items-center justify-center select-none sm:absolute sm:inset-0 sm:mb-0"
          >
            <span
              style={{ color: current.watermarkColor }}
              className={`font-serif-editorial text-center leading-none font-normal uppercase whitespace-nowrap ${
                current.watermark.length > 7
                  ? "text-[13.5vw] tracking-[0.06em] sm:text-[108px] lg:text-[148px]"
                  : "text-[20vw] tracking-[0.08em] sm:text-[148px] lg:text-[192px]"
              }`}
            >
              {current.watermark}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* True Transparent Jewellery Cutout (no opaque disc) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + "-image"}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Subtle halo circles echoing reference layout */}
            <div className="pointer-events-none absolute -top-6 right-0 h-10 w-10 rounded-full border border-[#B88B4A]/30 sm:-top-10 sm:right-[-110px] sm:h-12 sm:w-12" />
            <div className="pointer-events-none absolute bottom-2 -left-4 h-12 w-12 rounded-full border border-[#B88B4A]/25 sm:bottom-4 sm:left-[-140px] sm:h-16 sm:w-16" />

            <img
              src={current.heroImage}
              alt={`${current.title} collection from Mudegowdru Vinayaka Jewelries`}
              className="h-[245px] w-auto max-w-[88vw] object-contain drop-shadow-[0_22px_34px_rgba(78,52,24,0.22)] sm:h-[430px]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls Row */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-5 sm:flex-row">
        {/* Left: 4 Rounded Collection Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {COLLECTION_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-all sm:min-w-[102px] ${
                  isActive
                    ? "border-[#181614]/35 bg-white/85 text-[#181614] shadow-sm"
                    : "border-[#181614]/10 bg-white/40 text-[#665D52] hover:bg-white/65"
                }`}
                style={
                  isActive && slide.id === "temple"
                    ? { backgroundColor: "#F6D992", borderColor: "#C59746" }
                    : undefined
                }
              >
                {slide.title}
              </button>
            );
          })}
        </div>

        {/* Center: Circular Prev / Next Arrow Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handlePrev}
            aria-label="Previous collection"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#181614]/15 bg-white/65 text-[#181614] transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next collection"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B88B4A] text-white shadow-sm transition-transform hover:scale-105"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Dark Obsidian Pill CTA */}
        <button
          onClick={() => setSearchOpen(true, current.categoryFilter)}
          className="rounded-full bg-[#181614] px-6 py-3 text-xs font-medium text-white transition-all hover:bg-[#322C26] hover:shadow-md tabular-nums"
        >
          {current.ctaLabel}
        </button>
      </div>
    </section>
  );
}
