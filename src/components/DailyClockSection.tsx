"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DAILY_CLOCK_ITEMS, ClockHourItem, formatINR, computePieceBreakdown } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const CLOCK_IMAGE_BY_MOTIF: Partial<Record<ClockHourItem["motif"], string>> = {
  pendant: "/images/clock/clock-12-coin.png",
  studs: "/images/clock/clock-01-studs.png",
  hoops: "/images/clock/clock-02-hoops.png",
  ring: "/images/clock/clock-03-ring.png",
  floral: "/images/clock/clock-06-floral.png",
  drops: "/images/clock/clock-08-drops.png",
  signet: "/images/clock/clock-09-solitaire.png",
};

function JewelryPieceVisual({ motif }: { motif: ClockHourItem["motif"] }) {
  const photoSrc = CLOCK_IMAGE_BY_MOTIF[motif];
  if (photoSrc) {
    return (
      <img
        src={photoSrc}
        alt={motif}
        className="h-[88%] w-[88%] object-contain mix-blend-multiply drop-shadow-[0_6px_12px_rgba(92,66,28,0.18)]"
      />
    );
  }

  switch (motif) {
    case "chain":
      // 4 o'clock: Asha drop chain
      return (
        <svg viewBox="0 0 80 80" className="h-[86%] w-[86%] drop-shadow-[0_5px_10px_rgba(110,78,28,0.22)]">
          <path
            d="M14 14 Q40 46 66 14"
            fill="none"
            stroke="url(#goldRich)"
            strokeWidth="2.4"
            strokeDasharray="3 1.5"
            strokeLinecap="round"
          />
          <circle cx="40" cy="36" r="2.2" fill="url(#goldRich)" />
          <path
            d="M40 38 C46 47 48 56 40 62 C32 56 34 47 40 38 Z"
            fill="url(#goldDrop)"
            stroke="#8B6220"
            strokeWidth="0.7"
          />
          <ellipse cx="38" cy="50" rx="1.8" ry="4" fill="#FFF7DC" opacity="0.65" />
        </svg>
      );
    case "bangle":
      // 5 o'clock: Rekha daily bangle
      return (
        <svg viewBox="0 0 80 80" className="h-[84%] w-[84%] drop-shadow-[0_6px_12px_rgba(110,78,28,0.24)]">
          <ellipse cx="40" cy="42" rx="26" ry="20" fill="none" stroke="#855D1E" strokeWidth="6.5" />
          <ellipse cx="40" cy="40" rx="26" ry="20" fill="none" stroke="url(#goldRich)" strokeWidth="5.5" />
          <ellipse cx="40" cy="39" rx="26" ry="20" fill="none" stroke="#FFF6D6" strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case "bracelet":
      // 7 o'clock: Tara charm bracelet
      return (
        <svg viewBox="0 0 80 80" className="h-[86%] w-[86%] drop-shadow-[0_5px_10px_rgba(110,78,28,0.22)]">
          <ellipse
            cx="40"
            cy="37"
            rx="24"
            ry="15"
            fill="none"
            stroke="url(#goldRich)"
            strokeWidth="2.8"
            strokeDasharray="4 2"
          />
          <circle cx="24" cy="52" r="4.2" fill="url(#goldDrop)" stroke="#8B6220" strokeWidth="0.6" />
          <circle cx="40" cy="57" r="4.8" fill="url(#goldDrop)" stroke="#8B6220" strokeWidth="0.6" />
          <circle cx="56" cy="52" r="4.2" fill="url(#goldDrop)" stroke="#8B6220" strokeWidth="0.6" />
          <circle cx="38.5" cy="55.5" r="1.4" fill="#FFF7DC" opacity="0.7" />
        </svg>
      );
    case "cuff":
      // 10 o'clock: Kaveri open Kada
      return (
        <svg viewBox="0 0 80 80" className="h-[86%] w-[86%] drop-shadow-[0_6px_12px_rgba(110,78,28,0.24)]">
          <path
            d="M23 54 A24 22 0 1 1 57 54"
            fill="none"
            stroke="url(#goldRich)"
            strokeWidth="5.8"
            strokeLinecap="round"
          />
          <path
            d="M24 52 A23 21 0 1 1 56 52"
            fill="none"
            stroke="#FFF5D4"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <circle cx="22.5" cy="54.5" r="4.6" fill="url(#goldDrop)" stroke="#845C1D" strokeWidth="0.7" />
          <circle cx="57.5" cy="54.5" r="4.6" fill="url(#goldDrop)" stroke="#845C1D" strokeWidth="0.7" />
        </svg>
      );
    default:
      // 11 o'clock: Beaded mangalsutra line
      return (
        <svg viewBox="0 0 80 80" className="h-[86%] w-[86%] drop-shadow-[0_5px_10px_rgba(95,70,30,0.22)]">
          <path d="M13 18 Q40 54 67 18" fill="none" stroke="url(#goldRich)" strokeWidth="2" />
          {[0.18, 0.28, 0.38, 0.62, 0.72, 0.82].map((t, idx) => {
            const x = (1 - t) * (1 - t) * 13 + 2 * (1 - t) * t * 40 + t * t * 67;
            const y = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 54 + t * t * 18;
            return <circle key={idx} cx={x} cy={y} r="2.2" fill="#1D1A18" />;
          })}
          <circle cx="34" cy="40" r="4" fill="url(#goldDrop)" stroke="#845C1D" strokeWidth="0.6" />
          <circle cx="46" cy="40" r="4" fill="url(#goldDrop)" stroke="#845C1D" strokeWidth="0.6" />
          <circle cx="40" cy="42" r="2.6" fill="#9E2A2B" />
        </svg>
      );
  }
}

export function DailyClockSection() {
  const [selectedIndex, setSelectedIndex] = useState(1); // Defaults to 1 o'clock Bindu studs
  const { addToBag, rates } = useStore();

  const activeItem = DAILY_CLOCK_ITEMS[selectedIndex];
  const activePrice = computePieceBreakdown(
    activeItem.weightGrams,
    rates.goldRates[activeItem.purityKey],
    activeItem.makingPercent
  ).totalPrice;
  const hourAngle = (activeItem.hour % 12) * 30;
  const minuteAngle = (activeItem.hour * 60 + 18) % 360;

  return (
    <section
      id="daily-clock"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#F5F0E9] px-5 py-20 sm:px-10"
    >
      {/* Shared SVG gradient defs */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="goldRich" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DC9C" />
            <stop offset="45%" stopColor="#C89B4B" />
            <stop offset="100%" stopColor="#8A6121" />
          </linearGradient>
          <radialGradient id="goldDrop" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5D4" />
            <stop offset="45%" stopColor="#D6A957" />
            <stop offset="100%" stopColor="#8C6220" />
          </radialGradient>
        </defs>
      </svg>

      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-3">
          <p className="text-[10.5px] font-semibold tracking-[0.32em] text-[#7D7163] uppercase">
            DAILY WEAR
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl leading-[1.06] font-normal text-[#181614] sm:text-5xl xl:text-6xl">
            A piece for every hour
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#5F564B]">
            Lightweight pieces under 10 g, made to be worn from morning tea to late dinners.
          </p>

          {/* Hour Quick Selector Pills on mobile/tablet */}
          <div className="mt-6 flex flex-wrap gap-1.5 lg:hidden">
            {DAILY_CLOCK_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setSelectedIndex(idx)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  idx === selectedIndex
                    ? "bg-[#181614] text-white"
                    : "border border-[#181614]/15 bg-white/60 text-[#5F564B]"
                }`}
              >
                {item.hour}h
              </button>
            ))}
          </div>
        </div>

        {/* Center: Large Circular 12-Hour Analog Clock Face */}
        <div className="flex justify-center lg:col-span-6">
          <div className="relative flex h-[300px] w-[300px] items-center justify-center rounded-full border border-white/85 bg-[#FAF6F0]/80 shadow-[0_32px_85px_-20px_rgba(128,100,60,0.18)] sm:h-[520px] sm:w-[520px]">
            {/* Subtle inner concentric ring */}
            <div className="pointer-events-none absolute inset-9 rounded-full border border-[#181614]/7 sm:inset-12" />

            {/* 12 Jewellery Pieces Around Dial */}
            {DAILY_CLOCK_ITEMS.map((item, idx) => {
              const angleDeg = (item.hour % 12) * 30 - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const radiusPct = 37; // % from center
              const x = 50 + radiusPct * Math.cos(angleRad);
              const y = 50 + radiusPct * Math.sin(angleRad);
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`${item.hourLabel} - ${item.name}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={`group absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300 sm:h-[82px] sm:w-[82px] ${
                    isSelected
                      ? "z-20 scale-[1.14] bg-white shadow-[0_14px_34px_rgba(162,122,55,0.32)] ring-2 ring-[#B88B4A]/55"
                      : "z-10 hover:scale-110 hover:bg-white/80"
                  }`}
                >
                  <JewelryPieceVisual motif={item.motif} />
                  {isSelected && (
                    <span className="absolute -right-1.5 -bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#B88B4A] text-[7.5px] font-bold tracking-[0.06em] text-white shadow-sm sm:h-7 sm:w-7 sm:text-[8px]">
                      VIEW
                    </span>
                  )}
                </button>
              );
            })}

            {/* Center Gold Clock Pivot + Animated Hands */}
            <div className="pointer-events-none relative h-4 w-4 rounded-full bg-[#B88B4A] shadow-sm">
              {/* Hour hand */}
              <motion.div
                animate={{ rotate: hourAngle }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                style={{ transformOrigin: "50% 100%" }}
                className="absolute bottom-1/2 left-1/2 h-[66px] w-[3.5px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#A27632] to-[#DEC083] sm:h-[118px] sm:w-[4px]"
              />
              {/* Minute hand */}
              <motion.div
                animate={{ rotate: minuteAngle }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
                style={{ transformOrigin: "50% 100%" }}
                className="absolute bottom-1/2 left-1/2 h-[92px] w-[1.5px] -translate-x-1/2 rounded-full bg-[#6E655B]/75 sm:h-[164px]"
              />
              <div className="absolute inset-0.5 rounded-full bg-[#F5F0E9]" />
            </div>
          </div>
        </div>

        {/* Far-Right Synced Product Mini-Card */}
        <div className="flex justify-center lg:col-span-3 lg:justify-end">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-[275px] rounded-2xl border border-[#181614]/8 bg-white/95 p-6 shadow-[0_24px_55px_-18px_rgba(60,45,25,0.12)] backdrop-blur-sm"
          >
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF6F0]">
              <JewelryPieceVisual motif={activeItem.motif} />
            </div>
            <p className="text-[9.5px] font-semibold tracking-[0.24em] text-[#84786A] uppercase">
              {activeItem.hourLabel} · {activeItem.typeLabel}
            </p>
            <h3 className="font-serif-editorial mt-1.5 text-2xl font-normal text-[#181614]">
              {activeItem.name}
            </h3>
            <p className="mt-1.5 text-xs text-[#6B6257] tabular-nums">
              {activeItem.purity} · {activeItem.weightGrams} g · {formatINR(activePrice)}
            </p>
            <button
              onClick={() =>
                addToBag({
                  id: activeItem.id,
                  name: activeItem.name,
                  purity: `${activeItem.purity} · 916`,
                  weightGrams: activeItem.weightGrams,
                  price: activePrice,
                  image: CLOCK_IMAGE_BY_MOTIF[activeItem.motif] ?? activeItem.image,
                })
              }
              className="mt-5 rounded-full bg-[#181614] px-5 py-2.5 text-xs font-medium text-white transition-all hover:bg-[#322C26]"
            >
              Add to cart
            </button>
            <p className="mt-2.5 text-[10px] text-[#7D7163]">
              Visit our Mandipet showroom to purchase
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
