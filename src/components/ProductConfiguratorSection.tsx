"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Heart } from "lucide-react";
import {
  FLAGSHIP_PRODUCT,
  PurityKey,
  formatINR,
  FULL_CATALOG,
  computePieceBreakdown,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductConfiguratorSection() {
  const {
    selectedPurity,
    setSelectedPurity,
    addToBag,
    wishlist,
    toggleWishlist,
    setQuickViewItem,
    rates,
  } = useStore();

  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [tryOnMode, setTryOnMode] = useState(false);
  const [zoomHover, setZoomHover] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50, px: 0, py: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const variantMeta = FLAGSHIP_PRODUCT.variants[selectedPurity];
  const breakdown = computePieceBreakdown(
    variantMeta.weightGrams,
    rates.goldRates[selectedPurity],
    FLAGSHIP_PRODUCT.makingPercent,
    FLAGSHIP_PRODUCT.gstPercent
  );
  const variant = { ...variantMeta, ...breakdown };
  const currentView = FLAGSHIP_PRODUCT.views[activeViewIdx];
  const activeImage = tryOnMode ? FLAGSHIP_PRODUCT.tryOnImage : currentView.image;
  const isWishlisted = wishlist.includes(FLAGSHIP_PRODUCT.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const x = Math.max(0, Math.min(100, (px / rect.width) * 100));
    const y = Math.max(0, Math.min(100, (py / rect.height) * 100));
    setCursorPos({ x, y, px, py });
  };

  return (
    <section
      id="configurator"
      className="relative flex min-h-screen w-full items-center bg-[#F4EDE3] px-5 py-20 sm:px-10"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif-editorial text-4xl font-normal text-[#181614] sm:text-5xl">
              {FLAGSHIP_PRODUCT.name}
            </h2>
            <p className="font-serif-editorial text-xl italic text-[#73675B]">
              {FLAGSHIP_PRODUCT.subtitle}
            </p>
          </div>
          <p className="text-[11px] font-medium tracking-[0.24em] text-[#84786A] uppercase">
            BIS 916 / 750 HALLMARKED · DAVANAGERE SHOWROOM
          </p>
        </div>

        {/* 3-Zone Product Configurator */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: 4 Vertical Square Thumbnails */}
          <div className="order-2 flex flex-row justify-center gap-3 lg:order-1 lg:col-span-1 lg:flex-col">
            {FLAGSHIP_PRODUCT.views.map((view, idx) => {
              const isActive = !tryOnMode && activeViewIdx === idx;
              return (
                <button
                  key={view.id}
                  onClick={() => {
                    setTryOnMode(false);
                    setActiveViewIdx(idx);
                  }}
                  aria-label={view.label}
                  className={`relative h-16 w-16 overflow-hidden rounded-xl border bg-[#FAF6F0] p-1 transition-all ${
                    isActive
                      ? "border-[#181614] ring-1 ring-[#181614]"
                      : "border-[#181614]/15 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={view.image}
                    alt={view.label}
                    className={`h-full w-full rounded-lg object-cover mix-blend-multiply ${
                      view.scaleClass ?? ""
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Center Stage with Interactive Circular ZOOM Loupe */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div
              ref={stageRef}
              onMouseEnter={() => setZoomHover(true)}
              onMouseLeave={() => setZoomHover(false)}
              onMouseMove={handleMouseMove}
              className="relative flex h-[320px] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-3xl border border-[#181614]/8 bg-gradient-to-b from-[#FAF5EE] to-[#EAE0D0] p-4 sm:h-[480px] sm:p-6"
            >
              <img
                src={activeImage}
                alt={`${FLAGSHIP_PRODUCT.name} - ${tryOnMode ? "Try-on bust" : currentView.label}`}
                className={`max-h-[90%] max-w-[90%] object-contain transition-transform duration-500 ${
                  tryOnMode ? "rounded-2xl" : "mix-blend-multiply"
                } ${!tryOnMode && currentView.scaleClass ? currentView.scaleClass : ""}`}
              />

              {/* Circular Magnifying Loupe ("ZOOM") */}
              {zoomHover && (
                <div
                  className="pointer-events-none absolute z-20 hidden h-36 w-36 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-white/90 shadow-[0_18px_42px_rgba(30,22,12,0.32)] ring-1 ring-[#B88B4A]/60 sm:block"
                  style={{
                    left: `${cursorPos.px}px`,
                    top: `${cursorPos.py}px`,
                    backgroundImage: `url(${activeImage})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "240%",
                    backgroundPosition: `${cursorPos.x}% ${cursorPos.y}%`,
                    backgroundColor: "#FAF5EE",
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center bg-black/5">
                    <span className="rounded-full bg-[#B88B4A]/90 px-2.5 py-0.5 text-[9px] font-bold tracking-[0.2em] text-white">
                      ZOOM
                    </span>
                  </div>
                </div>
              )}

              {/* Mobile / Touch subtle label */}
              <span className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#5B5248] uppercase backdrop-blur-sm">
                {tryOnMode ? "Bust scale preview" : "Hover to inspect 22K detail"}
              </span>
            </div>

            {/* Bottom Summary Spec Strip */}
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#181614]/10 pt-4 sm:grid-cols-4">
              <div>
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">Purity</p>
                <p className="mt-0.5 text-base font-medium text-[#181614]">{variant.label}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">Weight</p>
                <p className="mt-0.5 text-base font-medium text-[#181614] tabular-nums">
                  {variant.weightGrams.toFixed(1)} g
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">Making</p>
                <p className="mt-0.5 text-base font-medium text-[#181614] tabular-nums">
                  {formatINR(variant.makingCharge)}
                </p>
              </div>
              <div className="flex items-end justify-start sm:justify-end">
                <button
                  onClick={() => setQuickViewItem(FULL_CATALOG[0])}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#181614] underline-offset-4 hover:underline"
                >
                  <span>Full details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Floating Price Breakdown Card */}
          <div className="order-3 lg:col-span-4">
            <div className="rounded-3xl border border-[#181614]/10 bg-white p-6 shadow-[0_28px_70px_-22px_rgba(45,35,20,0.14)] sm:p-7">
              <p className="text-[10px] font-semibold tracking-[0.26em] text-[#84786A] uppercase">
                PRICE BREAKDOWN
              </p>

              {/* Purity Toggle Pill */}
              <div className="mt-3 grid grid-cols-2 rounded-full border border-[#181614]/10 bg-[#F6F1EA] p-1">
                {(["22K", "18K"] as PurityKey[]).map((key) => {
                  const active = selectedPurity === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedPurity(key)}
                      className={`rounded-full py-2 text-xs font-medium transition-all ${
                        active
                          ? "bg-[#181614] text-white shadow-sm"
                          : "text-[#5B5248] hover:text-[#181614]"
                      }`}
                    >
                      {FLAGSHIP_PRODUCT.variants[key].label}
                    </button>
                  );
                })}
              </div>

              {/* Itemized Breakdown Rows */}
              <div className="mt-6 space-y-3 text-xs text-[#4F473E] tabular-nums">
                <div className="flex items-center justify-between">
                  <span>Weight</span>
                  <span className="font-medium text-[#181614]">
                    {variant.weightGrams.toFixed(2)} g
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Gold rate ({selectedPurity}) · indicative</span>
                  <span className="font-medium text-[#181614]">
                    {formatINR(variant.goldRatePerGram)}/g
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Gold value</span>
                  <span className="font-medium text-[#181614]">{formatINR(variant.goldValue)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Making ({FLAGSHIP_PRODUCT.makingPercent}%)</span>
                  <span className="font-medium text-[#181614]">
                    {formatINR(variant.makingCharge)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#181614]/10 pb-3">
                  <span>GST ({FLAGSHIP_PRODUCT.gstPercent}%)</span>
                  <span className="font-medium text-[#181614]">{formatINR(variant.gstAmount)}</span>
                </div>

                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-sm font-semibold text-[#181614]">Total</span>
                  <span className="font-serif-editorial text-3xl font-medium text-[#181614]">
                    {formatINR(variant.totalPrice)}
                  </span>
                </div>
              </div>

              {/* Try-on View Mini Box */}
              <button
                onClick={() => setTryOnMode((prev) => !prev)}
                className={`mt-5 flex w-full items-center gap-3.5 rounded-2xl border p-2.5 text-left transition-all ${
                  tryOnMode
                    ? "border-[#181614] bg-[#F8F3EC]"
                    : "border-[#181614]/10 bg-[#FAF7F2] hover:border-[#181614]/30"
                }`}
              >
                <img
                  src={FLAGSHIP_PRODUCT.tryOnImage}
                  alt="Try-on bust thumbnail"
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#181614]">
                    {tryOnMode ? "Viewing bust try-on ✓" : "Try-on view"}
                  </p>
                  <p className="text-[11px] leading-snug text-[#73675B]">
                    On a plain bust, true to scale. No facets.
                  </p>
                </div>
              </button>

              {/* Action Row */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  onClick={() =>
                    addToBag({
                      id: FLAGSHIP_PRODUCT.id,
                      name: FLAGSHIP_PRODUCT.name,
                      purity: variant.label,
                      weightGrams: variant.weightGrams,
                      price: variant.totalPrice,
                      image: FLAGSHIP_PRODUCT.views[0].image,
                    })
                  }
                  className="flex-1 rounded-full bg-[#181614] py-3.5 text-xs font-medium text-white transition-all hover:bg-[#322C26]"
                >
                  Add to cart
                </button>
                <button
                  onClick={() => toggleWishlist(FLAGSHIP_PRODUCT.id)}
                  aria-label="Save to wishlist"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                    isWishlisted
                      ? "border-[#B88B4A] bg-[#B88B4A]/10 text-[#B88B4A]"
                      : "border-[#181614]/15 text-[#5B5248] hover:border-[#181614]"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-[#8A7F73]">
                Shortlist to cart · Visit our Mandipet, Davanagere showroom to try &amp; purchase at today&apos;s live rate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
