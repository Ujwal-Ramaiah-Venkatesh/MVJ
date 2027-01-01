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

  // Scroll-linked macro zoom into the central ruby-and-pearl pendant
  const necklaceScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 2.05, 2.65]);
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
      className="relative h-[155vh] w-full bg-[#F5EFE6] sm:h-[165vh]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-5 pt-24 pb-6 sm:px-10 sm:pt-32 sm:pb-8">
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
          className="pointer-events-none absolute top-[46%] left-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/85 shadow-[0_0_90px_24px_rgba(255,255,255,0.75)] sm:top-1/2 sm:h-[470px] sm:w-[470px]"
        />

        {/* Top Editorial Title: ETERNAL (stacked cleanly above necklace on mobile, monumental on desktop) */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="pointer-events-none relative z-10 mx-auto mt-2 flex w-full max-w-[1260px] flex-col items-center select-none sm:mt-4"
        >
          <h1 className="font-serif-editorial gold-gradient-text text-center text-[15vw] leading-[0.84] font-normal tracking-[0.06em] uppercase sm:text-[138px] lg:text-[178px]">
            ETERNAL
          </h1>
          {/* Mobile-only paired GOLD sub-headline right under ETERNAL so it never collides with necklace */}
          <span className="font-serif-editorial gold-gradient-text mt-1 text-center text-[11vw] leading-[0.86] font-normal tracking-[0.12em] uppercase sm:hidden">
            GOLD
          </span>
        </motion.div>

        {/* Centerpiece Necklace + 3-tier Cream Plinth: Flex-centered on mobile to prevent overlapping bottom CTA */}
        <div className="pointer-events-none relative z-20 my-auto flex flex-col items-center justify-center sm:absolute sm:inset-0">
          <div className="relative flex flex-col items-center justify-center sm:mt-14">
            <motion.div
              style={{ scale: necklaceScale, y: necklaceY }}
              className="relative z-20 flex items-center justify-center"
            >
              <div className="relative flex h-[210px] w-[210px] items-center justify-center sm:h-[370px] sm:w-[370px] lg:h-[420px] lg:w-[420px]">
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
                  className="pointer-events-auto absolute top-[46%] left-[12%] flex h-4 w-4 items-center justify-center rounded-full border border-[#181614]/35 bg-white/85 backdrop-blur-sm transition-transform hover:scale-125 sm:h-5 sm:w-5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#181614]" />
                </motion.a>
              </div>
            </motion.div>

            {/* 3-Tier Circular Cream Stone Pedestal */}
            <motion.div
              style={{ opacity: plinthOpacity }}
              className="-mt-10 flex flex-col items-center sm:-mt-16"
            >
              <div className="h-3.5 w-[170px] rounded-[100%] border border-white/70 bg-gradient-to-b from-[#FAF6EF] to-[#E6DCCD] shadow-[0_10px_24px_rgba(110,85,50,0.12)] sm:h-5 sm:w-[310px]" />
              <div className="-mt-1 h-4 w-[205px] rounded-[100%] border border-white/60 bg-gradient-to-b from-[#F4EDE2] to-[#DDD0BE] shadow-[0_12px_28px_rgba(110,85,50,0.14)] sm:-mt-1.5 sm:h-6 sm:w-[370px]" />
              <div className="-mt-1 h-5 w-[240px] rounded-[100%] border border-white/50 bg-gradient-to-b from-[#EFE6D8] to-[#D2C2AD] shadow-[0_22px_38px_rgba(92,70,40,0.20)] sm:-mt-1.5 sm:h-7 sm:w-[430px]" />
            </motion.div>
          </div>
        </div>

        {/* Desktop Lower-Right Editorial "GOLD" */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="pointer-events-none relative z-30 mx-auto -mt-12 hidden w-full max-w-[1260px] justify-end pr-12 select-none sm:flex"
        >
          <span className="font-serif-editorial gold-gradient-text text-[104px] leading-[0.82] font-normal tracking-[0.04em] uppercase lg:text-[138px]">
            GOLD
          </span>
        </motion.div>

        {/* Bottom Editorial Strip */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-30 mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4"
        >
          <div className="max-w-xs">
            <p className="text-[9.5px] font-semibold tracking-[0.26em] text-[#84786A] uppercase sm:text-[10px] sm:tracking-[0.28em]">
              THE BRIDAL EDIT · DAVANAGERE
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4F473E] sm:mt-1.5 sm:text-[13px]">
              Heirloom necklaces in 22K gold, BIS 916 hallmarked and handcrafted for Karnataka weddings
            </p>
            <div className="mt-3 flex items-center justify-between gap-4 sm:mt-4 sm:block">
              <button
                onClick={scrollToConfigurator}
                className="inline-flex items-center gap-2 rounded-full bg-[#181614] px-5 py-2.5 text-xs font-medium text-white transition-all hover:bg-[#322C26] hover:shadow-md"
              >
                <span>Explore bridal</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <div className="text-right sm:hidden">
                <p className="text-[9px] tracking-[0.2em] text-[#84786A] uppercase">Mayuri Haar</p>
                <p className="font-serif-editorial text-xl font-medium text-[#181614] tabular-nums">
                  {formatINR(heroBreakdown.totalPrice)}
                </p>
              </div>
            </div>
          </div>

          {/* Center scroll indicator */}
          <div className="hidden pb-1 sm:block">
            <div className="h-1 w-8 rounded-full bg-[#181614]/25" />
          </div>

          {/* Desktop Bottom-Right Price Preview */}
          <div className="hidden text-right sm:block">
            <p className="text-[10px] tracking-[0.24em] text-[#84786A] uppercase">
              Mayuri Haar · 22K
            </p>
            <p className="font-serif-editorial text-3xl font-medium tracking-tight text-[#181614] tabular-nums">
              {formatINR(heroBreakdown.totalPrice)}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
