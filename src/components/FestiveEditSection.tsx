"use client";

import React from "react";
import { FESTIVE_ITEMS, formatINR, computePieceBreakdown } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const PERSPECTIVE_TILTS = [
  "lg:-rotate-6 lg:translate-y-4",
  "lg:-rotate-2 lg:translate-y-1",
  "lg:rotate-0 lg:-translate-y-2",
  "lg:rotate-2 lg:translate-y-1",
  "lg:rotate-6 lg:translate-y-4",
];

const BOKEH_PARTICLES = [
  { left: "8%", top: "24%", size: 4, delay: "0s" },
  { left: "18%", top: "72%", size: 6, delay: "1.1s" },
  { left: "34%", top: "18%", size: 3, delay: "0.4s" },
  { left: "52%", top: "82%", size: 5, delay: "1.7s" },
  { left: "68%", top: "20%", size: 4, delay: "0.9s" },
  { left: "83%", top: "68%", size: 6, delay: "2.1s" },
  { left: "92%", top: "30%", size: 3, delay: "1.4s" },
];

export function FestiveEditSection() {
  const { addToBag, rates } = useStore();
  const minCoinPrice = computePieceBreakdown(
    FESTIVE_ITEMS[0].weightGrams,
    rates.goldRates[FESTIVE_ITEMS[0].purityKey],
    FESTIVE_ITEMS[0].makingPercent
  ).totalPrice;

  return (
    <section
      id="festive"
      className="relative overflow-hidden py-24 text-white sm:py-32"
      style={{
        background:
          "radial-gradient(ellipse at 50% 25%, #4A3520 0%, #261A10 48%, #100B07 100%)",
      }}
    >
      {/* Floating Golden Bokeh Sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {BOKEH_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
            className="animate-pulse absolute rounded-full bg-[#F2CF88]/60 blur-[1px]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <p className="font-serif-editorial text-xl italic text-[#E1B96F] sm:text-2xl">
            Dhanteras &amp; wedding season
          </p>
          <h2 className="font-serif-editorial mt-2 text-5xl font-normal tracking-tight text-white sm:text-7xl">
            The Festive Edit
          </h2>
          <p className="mt-3 text-xs tracking-wide text-[#CFC4B6] sm:text-sm">
            Making charges from 6% on sets · gift cards from ₹5,000
          </p>
        </div>

        {/* 5 Curved Dark-Velvet Product Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {FESTIVE_ITEMS.map((item, idx) => {
            const dynamicPrice = computePieceBreakdown(
              item.weightGrams,
              rates.goldRates[item.purityKey],
              item.makingPercent
            ).totalPrice;
            const priceLabel = item.isStartingFrom
              ? `from ${formatINR(dynamicPrice)}`
              : formatINR(dynamicPrice);

            return (
              <div
                key={item.id}
                className={`group relative flex h-[340px] cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-[#E5C17A]/20 bg-[#140E09] p-5 shadow-[0_26px_60px_rgba(0,0,0,0.55)] transition-all duration-500 hover:z-20 hover:scale-[1.03] hover:rotate-0 hover:border-[#E5C17A]/60 ${PERSPECTIVE_TILTS[idx]}`}
                onClick={() =>
                  addToBag({
                    id: item.id,
                    name: item.title,
                    purity: item.purity,
                    weightGrams: item.weightGrams,
                    price: dynamicPrice,
                    image: item.image,
                  })
                }
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0805] via-[#0D0805]/30 to-transparent" />

                {item.badge && (
                  <span className="absolute top-1/2 left-4 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#E5C17A] text-center text-[8px] leading-tight font-bold tracking-[0.08em] text-[#1A130B] shadow-md">
                    {item.badge}
                  </span>
                )}

                <div className="relative z-10">
                  <h3 className="font-serif-editorial text-xl leading-snug font-normal text-white">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-[#DFC496] tabular-nums">{priceLabel}</span>
                    <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-[10px] text-white/90 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                      + Cart
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[11px] tracking-[0.22em] text-[#C8B9A6] uppercase">
          Tap any piece to add to cart · Visit our Mandipet showroom to buy · {formatINR(minCoinPrice)} onwards
        </p>
      </div>
    </section>
  );
}
