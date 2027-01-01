"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatINR, FLAGSHIP_PRODUCT, computePieceBreakdown } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { rates } = useStore();
  const heroBreakdown = computePieceBreakdown(
    FLAGSHIP_PRODUCT.variants["22K"].weightGrams,
    rates.goldRates["22K"],
    FLAGSHIP_PRODUCT.makingPercent,
    FLAGSHIP_PRODUCT.gstPercent
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked macro zoom into the central ruby-and-pearl pendant (replicating frames 01 -> 03)
  const necklaceScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 2.15, 2.8]);
  const necklaceY = useTransform(scrollYProgress, [0, 0.55, 1], ["0%", "14%", "24%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const plinthOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const scrollToConfigurator = () => {
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[165vh] w-full bg-[#F5EFE6]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-5 pt-28 pb-8 sm:px-10 sm:pt-32">
        {/* Soft studio radial halo */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 52% 48%, #FFFFFF 0%, #F4EDE2 36%, #EBE1D2 72%, #E3D7C5 100%)",
          }}
        />

        {/* Subtle glowing orbital ring behind the plinth */}
        <motion.div
          style={{ opacity: plinthOpacity }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/85 shadow-[0_0_90px_24px_rgba(255,255,255,0.75)] sm:h-[470px] sm:w-[470px]"
        />

        {/* Giant Editorial Display Title layered cleanly behind transparent cutout */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="pointer-events-none relative z-10 mx-auto mt-2 flex w-full max-w-[1260px] flex-col items-center select-none sm:mt-4"
        >
          <h1 className="font-serif-editorial gold-gradient-text text-center text-[15.5vw] leading-[0.84] font-normal tracking-[0.06em] uppercase sm:text-[138px] lg:text-[178px]">
            ETERNAL
          </h1>
        </motion.div>

        {/* Centerpiece Transparent Necklace Cutout + 3-tier Cream Plinth */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative mt-8 flex flex-col items-center justify-center sm:mt-12">
            <motion.div
              style={{ scale: necklaceScale, y: necklaceY }}
              className="relative z-20 flex items-center justify-center"
            >
              <div className="relative flex h-[270px] w-[270px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]">
                <img
                  src="/images/cutouts/mayuri-haar.png"
                  alt="Mayuri Haar 22K gold bridal necklace with pearl drops and ruby pendant"
                  className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(120,86,32,0.26)]"
                />
                {/* Interactive hotspot dot */}
                <motion.a
                  href="#configurator"
                  style={{ opacity: textOpacity }}
                  aria-label="Inspect Mayuri Haar craftsmanship"
                  className="pointer-events-auto absolute top-[46%] left-[12%] flex h-5 w-5 items-center justify-center rounded-full border border-[#181614]/35 bg-white/85 backdrop-blur-sm transition-transform hover:scale-125"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#181614]" />
                </motion.a>
              </div>
            </motion.div>

            {/* 3-Tier Circular Cream Stone Pedestal */}
            <motion.div
              style={{ opacity: plinthOpacity }}
              className="-mt-16 flex flex-col items-center sm:-mt-20"
            >
              <div className="h-5 w-[210px] rounded-[100%] border border-white/70 bg-gradient-to-b from-[#FAF6EF] to-[#E6DCCD] shadow-[0_10px_24px_rgba(110,85,50,0.12)] sm:w-[310px]" />
              <div className="-mt-1.5 h-6 w-[250px] rounded-[100%] border border-white/60 bg-gradient-to-b from-[#F4EDE2] to-[#DDD0BE] shadow-[0_12px_28px_rgba(110,85,50,0.14)] sm:w-[370px]" />
              <div className="-mt-1.5 h-7 w-[290px] rounded-[100%] border border-white/50 bg-gradient-to-b from-[#EFE6D8] to-[#D2C2AD] shadow-[0_22px_38px_rgba(92,70,40,0.20)] sm:w-[430px]" />
            </motion.div>
          </div>
        </div>

        {/* Lower-Right Editorial "GOLD" */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="pointer-events-none relative z-30 mx-auto -mt-12 flex w-full max-w-[1260px] justify-end pr-2 select-none sm:pr-12"
        >
          <span className="font-serif-editorial gold-gradient-text text-[14vw] leading-[0.82] font-normal tracking-[0.04em] uppercase sm:text-[104px] lg:text-[138px]">
            GOLD
          </span>
        </motion.div>

        {/* Bottom Editorial Strip */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-30 mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-xs">
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#84786A] uppercase">
              THE BRIDAL EDIT · DAVANAGERE
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#4F473E]">
              Heirloom necklaces in 22K gold, BIS 916 hallmarked and handcrafted for Karnataka weddings
            </p>
            <button
              onClick={scrollToConfigurator}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#181614] px-5 py-2.5 text-xs font-medium text-white transition-all hover:bg-[#322C26] hover:shadow-md"
            >
              <span>Explore bridal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center scroll indicator */}
          <div className="hidden pb-1 sm:block">
            <div className="h-1 w-8 rounded-full bg-[#181614]/25" />
          </div>

          {/* Bottom-Right Price Preview */}
          <div className="text-left sm:text-right">
            <p className="text-[10px] tracking-[0.24em] text-[#84786A] uppercase">
              Mayuri Haar · 22K
            </p>
            <p className="font-serif-editorial text-2xl font-medium tracking-tight text-[#181614] tabular-nums sm:text-3xl">
              {formatINR(heroBreakdown.totalPrice)}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
