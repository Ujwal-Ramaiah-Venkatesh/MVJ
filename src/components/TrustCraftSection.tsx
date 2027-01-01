"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { CRAFT_STEPS, CraftStep, formatINR } from "@/data/catalog";
import { BUSINESS_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function CraftIllustration({ iconKey }: { iconKey: CraftStep["iconKey"] }) {
  const stroke = "#494037";
  switch (iconKey) {
    case "sketch":
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none">
          <rect x="20" y="14" width="60" height="50" rx="2" stroke={stroke} strokeWidth="1.2" />
          <path d="M35 32 Q50 52 65 32" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" />
          <ellipse cx="50" cy="49" rx="3.5" ry="5" stroke={stroke} strokeWidth="1.1" />
          <path d="M84 64 L104 34 L109 38 L89 68 L82 69 Z" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "wax":
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none">
          <polygon points="24,30 62,18 92,28 54,42" stroke={stroke} strokeWidth="1.2" />
          <polygon points="24,30 54,42 54,66 24,54" stroke={stroke} strokeWidth="1.2" />
          <polygon points="54,42 92,28 92,52 54,66" stroke={stroke} strokeWidth="1.2" />
          <path d="M52 29 C52 24 66 24 66 30" stroke={stroke} strokeWidth="1.1" />
          <path d="M85 16 L104 28" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "cast":
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none">
          <path d="M32 14 L52 14 L46 32 L34 32 Z" stroke={stroke} strokeWidth="1.2" transform="rotate(-18 42 22)" />
          <path d="M52 28 Q58 38 56 48" stroke="#B88B4A" strokeWidth="1.6" />
          <rect x="38" y="48" width="38" height="24" rx="2" stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="57" cy="60" rx="4" ry="5" stroke={stroke} strokeWidth="1.1" />
        </svg>
      );
    case "set":
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none">
          <circle cx="48" cy="40" r="16" stroke={stroke} strokeWidth="1.2" />
          <path d="M60 52 L74 66" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="48" cy="40" rx="3.5" ry="6" stroke="#B88B4A" strokeWidth="1.2" />
          <path d="M74 22 L102 36" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "polish":
      return (
        <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none">
          <ellipse cx="50" cy="48" rx="26" ry="12" stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="50" cy="48" rx="19" ry="7.5" stroke={stroke} strokeWidth="1" />
          <path d="M66 42 L98 20" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M38 26 L41 31 M36 28.5 L43 28.5" stroke="#B88B4A" strokeWidth="1.1" />
        </svg>
      );
  }
}

export function TrustCraftSection() {
  const { setGoldRateOpen, rates } = useStore();

  return (
    <div className="w-full bg-[#F5F0E9]">
      {/* Section 5: BIS Hallmark 916 Seal & Trust Assurance Strip */}
      <section className="relative flex min-h-[75vh] flex-col items-center justify-center border-t border-[#181614]/6 px-5 py-20 sm:px-12">
        {/* Centered Circular BIS Hallmark 916 Seal */}
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#181614]/12 bg-[#FAF6F0]/80 shadow-inner sm:h-52 sm:w-52">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
            <defs>
              <path
                id="sealCircle"
                d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
              />
            </defs>
            <text
              fill="#84786A"
              fontSize="9.5"
              letterSpacing="4.5"
              fontWeight="500"
            >
              <textPath href="#sealCircle" startOffset="4%">
                BIS HALLMARK  ·  22 KARAT  ·  916 PURITY  ·
              </textPath>
            </text>
          </svg>
          <div className="text-center">
            <p className="font-serif-editorial gold-gradient-text text-5xl font-medium tracking-tight sm:text-6xl">
              916
            </p>
            <p className="mt-1 text-[9px] font-semibold tracking-[0.28em] text-[#84786A] uppercase">
              22 KARAT
            </p>
          </div>
        </div>

        {/* 4-Column Horizontal Trust Bar */}
        <div className="mx-auto mt-14 grid w-full max-w-[1160px] grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">Hallmarked</h3>
            <p className="mt-1 text-xs text-[#6B6257]">Every piece, BIS 916 or 750</p>
          </div>
          <div>
            <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">Certified</h3>
            <p className="mt-1 text-xs text-[#6B6257]">Weight and stone certificate</p>
          </div>
          <div>
            <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">
              Lifetime exchange
            </h3>
            <p className="mt-1 text-xs text-[#6B6257]">At the day&apos;s gold value</p>
          </div>
          <div>
            <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">
              Itemised price
            </h3>
            <p className="mt-1 text-xs text-[#6B6257]">Gold, making and GST shown upfront</p>
          </div>
        </div>

        {/* Centered Live / Indicative Gold & Silver Rate Ticker Pill */}
        <button
          onClick={() => setGoldRateOpen(true)}
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-[#181614]/12 bg-white/75 px-5 py-2 text-xs text-[#181614] shadow-sm transition-all hover:border-[#B88B4A] hover:bg-white tabular-nums"
        >
          <span>
            24K <strong>{formatINR(rates.goldRates["24K"])}/g</strong>
          </span>
          <span className="text-[#CBBBA5]">·</span>
          <span>
            22K <strong>{formatINR(rates.goldRates["22K"])}/g</strong>
          </span>
          <span className="text-[#CBBBA5]">·</span>
          <span>
            18K <strong>{formatINR(rates.goldRates["18K"])}/g</strong>
          </span>
          <span className="text-[#CBBBA5]">|</span>
          <span>
            Silver 999 <strong>{formatINR(rates.silverRates["999"])}/g</strong>
          </span>
          <span className="text-[#CBBBA5]">·</span>
          <span>
            925 <strong>{formatINR(rates.silverRates["925"])}/g</strong>
          </span>
          <span className="rounded-full bg-[#EFE6D8] px-2.5 py-0.5 text-[10px] font-medium text-[#756654]">
            {rates.source === "live-market"
              ? "Live market sync"
              : rates.source === "custom"
                ? "Showroom board rate"
                : "Mandipet daily rate"}
          </span>
        </button>

        {/* Bottom-left Micro-Caption */}
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-1.5 self-start text-[10px] font-medium tracking-[0.28em] text-[#8D8173] uppercase transition-colors hover:text-[#181614]"
        >
          <MapPin className="h-3 w-3 text-[#B88B4A]" />
          <span>MANDIPET, DAVANAGERE · KARNATAKA · OPEN GOOGLE MAPS</span>
        </a>
      </section>

      {/* Section 6: 5-Step Craftsmanship Row */}
      <section
        id="craft"
        className="mx-auto w-full max-w-[1360px] border-t border-[#181614]/8 px-5 py-24 sm:px-10"
      >
        <div className="max-w-xl">
          <p className="text-[10.5px] font-semibold tracking-[0.3em] text-[#84786A] uppercase">
            CRAFTED WITH CARE · DAVANAGERE
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl leading-[1.06] font-normal text-[#181614] sm:text-6xl">
            Five steps of work,
            <br />
            none of them rushed
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CRAFT_STEPS.map((item) => (
            <div
              key={item.step}
              className="group flex flex-col justify-between rounded-2xl border border-[#181614]/12 bg-[#F8F4EE] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88B4A]/50 hover:bg-white hover:shadow-[0_18px_40px_-18px_rgba(90,65,30,0.16)]"
            >
              <span className="text-[10px] font-medium tracking-[0.2em] text-[#8A7F73] tabular-nums">
                {item.step}
              </span>

              <div className="my-6 flex justify-center">
                <CraftIllustration iconKey={item.iconKey} />
              </div>

              <div>
                <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6257]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
