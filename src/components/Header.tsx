"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { BUSINESS_INFO, formatINR } from "@/data/catalog";
import { Menu, X, ShoppingBag } from "lucide-react";

export function Header() {
  const {
    bagCount,
    rates,
    setBagOpen,
    setSearchOpen,
    setGoldRateOpen,
    setAccountOpen,
    setBookingOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (id: string, categoryFilter?: string) => {
    setMobileMenuOpen(false);
    if (categoryFilter) {
      setSearchOpen(true, categoryFilter);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#181614]/8 bg-[#F6F1EA]/90 py-2.5 backdrop-blur-md"
            : "bg-transparent py-3.5 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:items-start sm:px-10">
          {/* Left 2-column stacked micro links (desktop) */}
          <nav
            aria-label="Category quick links"
            className="hidden grid-cols-2 gap-x-9 gap-y-1 text-[11.5px] font-medium tracking-[0.02em] text-[#5B5248] md:grid"
          >
            <button
              onClick={() => jumpTo("collections", "Necklaces")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Necklaces
            </button>
            <button
              onClick={() => jumpTo("collections")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Bridal
            </button>
            <button
              onClick={() => jumpTo("collections", "Earrings")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Earrings
            </button>
            <button
              onClick={() => jumpTo("collections")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Temple
            </button>
            <button
              onClick={() => jumpTo("collections", "Bangles")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Bangles
            </button>
            <button
              onClick={() => jumpTo("collections")}
              className="text-left transition-colors hover:text-[#181614]"
            >
              Gifting
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#181614]/15 bg-[#F6F1EA]/85 text-[#181614] md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          {/* Center Brand Lockup + Gold & Silver Rate Strip */}
          <div className="flex min-w-0 flex-col items-center text-center">
            <a
              href="#hero"
              className="flex flex-col items-center text-center transition-opacity hover:opacity-80"
            >
              <span className="font-serif-editorial whitespace-nowrap text-[13px] font-medium tracking-[0.18em] text-[#181614] sm:text-[22px] sm:tracking-[0.26em]">
                {BUSINESS_INFO.shortName}
              </span>
              <span className="mt-0.5 text-[8px] font-medium tracking-[0.26em] text-[#7B7166] uppercase sm:text-[9px] sm:tracking-[0.34em]">
                JEWELRIES · DAVANAGERE
              </span>
            </a>

            {/* Desktop Live Gold (24K/22K/18K) & Silver (999/925) Rate Strip */}
            <button
              onClick={() => setGoldRateOpen(true)}
              aria-label="Open Mandipet Gold and Silver Rate Desk"
              className={`mt-2.5 hidden flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#181614]/10 bg-white/80 px-4 py-1 text-[10.5px] text-[#4A4138] shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#B88B4A] hover:bg-white sm:inline-flex tabular-nums ${
                scrolled ? "pointer-events-none mt-0 max-h-0 overflow-hidden border-0 py-0 opacity-0" : "opacity-100"
              }`}
            >
              <span className="font-semibold tracking-[0.14em] text-[#9A6F2E] uppercase">
                Gold
              </span>
              <span>
                24K <strong className="text-[#181614]">{formatINR(rates.goldRates["24K"])}</strong>
              </span>
              <span className="text-[#CBBBA5]">·</span>
              <span>
                22K <strong className="text-[#181614]">{formatINR(rates.goldRates["22K"])}</strong>
              </span>
              <span className="text-[#CBBBA5]">·</span>
              <span>
                18K <strong className="text-[#181614]">{formatINR(rates.goldRates["18K"])}</strong>
              </span>
              <span className="mx-0.5 text-[#CBBBA5]">|</span>
              <span className="font-semibold tracking-[0.14em] text-[#6B6660] uppercase">
                Silver
              </span>
              <span>
                999 <strong className="text-[#181614]">{formatINR(rates.silverRates["999"])}/g</strong>
              </span>
              <span className="text-[#CBBBA5]">·</span>
              <span>
                925 <strong className="text-[#181614]">{formatINR(rates.silverRates["925"])}/g</strong>
              </span>
              <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" title="Daily market rate" />
            </button>

            {/* Compact Mobile Rate Pill */}
            <button
              onClick={() => setGoldRateOpen(true)}
              className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#181614]/10 bg-white/80 px-2.5 py-0.5 text-[9.5px] text-[#4A4138] shadow-sm sm:hidden tabular-nums ${
                scrolled ? "hidden" : ""
              }`}
            >
              <span>24K {formatINR(rates.goldRates["24K"])}</span>
              <span className="text-[#CBBBA5]">·</span>
              <span>22K {formatINR(rates.goldRates["22K"])}</span>
              <span className="text-[#CBBBA5]">·</span>
              <span>Ag {formatINR(rates.silverRates["999"])}</span>
            </button>
          </div>

          {/* Right Utility Links */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-7">
            <div className="hidden grid-cols-2 gap-x-6 gap-y-1 text-[11.5px] font-medium tracking-[0.02em] text-[#5B5248] lg:grid">
              <button
                onClick={() => setGoldRateOpen(true)}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Gold &amp; Silver
              </button>
              <button
                onClick={() => setSearchOpen(true)}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Search
              </button>
              <button
                onClick={() => jumpTo("craft")}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Our craft
              </button>
              <button
                onClick={() => setAccountOpen(true)}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Saved
              </button>
              <button
                onClick={() => jumpTo("showroom")}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Showroom
              </button>
              <button
                onClick={() => setBookingOpen(true)}
                className="text-left transition-colors hover:text-[#181614]"
              >
                Visit shop
              </button>
            </div>

            {/* Sticky Cart Pill (Shortlist Only — Visit Shop to Buy) */}
            <button
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#181614]/15 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#181614] shadow-sm transition-all hover:border-[#181614]/40 hover:bg-white sm:px-4 sm:text-xs"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:hidden" />
              <span>Cart</span>
              {bagCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#181614] px-1 text-[10px] text-white tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-[#F6F1EA] p-6 md:hidden">
          <div className="flex items-center justify-between border-b border-[#181614]/10 pb-4">
            <div>
              <p className="font-serif-editorial text-lg tracking-[0.22em]">{BUSINESS_INFO.shortName}</p>
              <p className="text-[10px] tracking-[0.28em] text-[#7B7166]">MANDIPET, DAVANAGERE</p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="rounded-full border border-[#181614]/15 p-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-col gap-5 font-serif-editorial text-2xl">
            <button onClick={() => jumpTo("collections")} className="text-left">
              Collections
            </button>
            <button onClick={() => jumpTo("daily-clock")} className="text-left">
              Daily wear clock
            </button>
            <button onClick={() => jumpTo("configurator")} className="text-left">
              Mayuri Haar configurator
            </button>
            <button onClick={() => jumpTo("craft")} className="text-left">
              Our craft
            </button>
            <button onClick={() => jumpTo("festive")} className="text-left">
              The Festive Edit
            </button>
            <button onClick={() => jumpTo("showroom")} className="text-left">
              Mandipet Showroom
            </button>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-[#9A6F2E]"
            >
              Directions (Google Maps) →
            </a>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-[#181614]/10 pt-5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setGoldRateOpen(true);
              }}
              className="rounded-full border border-[#181614]/20 py-2.5 text-xs font-medium"
            >
              Today&apos;s Gold &amp; Silver
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setBookingOpen(true);
              }}
              className="rounded-full bg-[#181614] py-2.5 text-xs font-medium text-white"
            >
              Visit showroom
            </button>
          </div>
        </div>
      )}
    </>
  );
}
