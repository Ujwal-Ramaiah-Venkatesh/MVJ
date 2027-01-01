"use client";

import React, { useEffect, useMemo, useState } from "react";
import { X, Plus, Minus, Trash2, Search, Calendar, MapPin, Heart, MessageCircle, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BUSINESS_INFO, FULL_CATALOG, formatINR, getCatalogItemPrice } from "@/data/catalog";

const CATEGORIES = ["All", "Bridal", "Temple", "Daily wear", "Gifting", "Necklaces", "Earrings", "Bangles"];

export function ModalsAndDrawers() {
  const {
    bag,
    bagOpen,
    setBagOpen,
    updateBagQty,
    removeFromBag,
    bagTotal,
    openWhatsAppWithBag,
    searchOpen,
    setSearchOpen,
    searchCategory,
    goldRateOpen,
    setGoldRateOpen,
    bookingOpen,
    setBookingOpen,
    accountOpen,
    setAccountOpen,
    wishlist,
    toggleWishlist,
    addToBag,
    quickViewItem,
    setQuickViewItem,
    rates,
    refreshLiveRates,
    saveCustomRates,
    resetToLiveRates,
  } = useStore();

  const [query, setQuery] = useState("");
  const [rateGrams, setRateGrams] = useState(10);
  const [editRatesOpen, setEditRatesOpen] = useState(false);
  const [draftGold, setDraftGold] = useState(rates.goldRates);
  const [draftSilver, setDraftSilver] = useState(rates.silverRates);

  useEffect(() => {
    setDraftGold(rates.goldRates);
    setDraftSilver(rates.silverRates);
  }, [rates.goldRates, rates.silverRates]);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    mode: "Mandipet Showroom Visit",
    date: "",
    slot: "11:30 AM",
    interest: "Bridal & Wedding Sets",
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredCatalog = useMemo(() => {
    return FULL_CATALOG.filter((item) => {
      const catOk = searchCategory === "All" || item.category === searchCategory;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, searchCategory]);

  const savedProducts = useMemo(
    () => FULL_CATALOG.filter((item) => wishlist.includes(item.id)),
    [wishlist]
  );

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
    const text = `Namaskara ${BUSINESS_INFO.name}! I would like to book a viewing:\nName: ${bookingForm.name}\nPhone: ${bookingForm.phone}\nType: ${bookingForm.mode}\nPreferred Date: ${bookingForm.date || "Flexible"} (${bookingForm.slot})\nInterest: ${bookingForm.interest}`;
    window.open(
      `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* 1. Slide-Over Showroom Cart Drawer (No Online Checkout — Visit Shop to Buy) */}
      {bagOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end bg-black/45 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-[#FAF6F0] p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#181614]/10 pb-4">
              <div>
                <h3 className="font-serif-editorial text-2xl font-normal text-[#181614]">
                  Your Showroom Cart
                </h3>
                <p className="text-[11px] text-[#7D7163]">
                  Shortlist pieces to try &amp; buy in-store at Mandipet
                </p>
              </div>
              <button
                onClick={() => setBagOpen(false)}
                aria-label="Close cart"
                className="rounded-full border border-[#181614]/15 p-2 hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* In-store purchase notice banner */}
            <div className="mt-3 rounded-2xl border border-[#B88B4A]/35 bg-[#F3EAD9]/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#4F473E]">
              <strong className="text-[#181614]">In-Store Purchase Only:</strong> Online checkout is disabled. Please visit{" "}
              <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.address}) to inspect and purchase.
            </div>

            <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
              {bag.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif-editorial text-2xl text-[#4F473E]">Your cart is empty</p>
                  <p className="mt-1 max-w-xs text-xs text-[#7D7163]">
                    Add pieces from the Bridal Clock, Mayuri Haar configurator, or Festive Edit to shortlist them for your showroom visit.
                  </p>
                </div>
              ) : (
                bag.map((item) => (
                  <div
                    key={`${item.id}-${item.purity}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#181614]/10 bg-white p-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif-editorial truncate text-lg text-[#181614]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#73675B] tabular-nums">
                        {item.purity} · {item.weightGrams} g
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#181614] tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromBag(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#8E8274] hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <div className="flex items-center gap-2 rounded-full border border-[#181614]/15 px-2 py-0.5 text-xs">
                        <button onClick={() => updateBagQty(item.id, -1)}>
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-nums">{item.quantity}</span>
                        <button onClick={() => updateBagQty(item.id, 1)}>
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bag.length > 0 && (
              <div className="mt-4 border-t border-[#181614]/10 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#665D52]">Estimated In-Store Total (incl. 3% GST)</span>
                  <span className="font-serif-editorial text-2xl font-medium text-[#181614] tabular-nums">
                    {formatINR(bagTotal)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setBagOpen(false);
                    setBookingOpen(true);
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#181614] py-3.5 text-xs font-medium text-white transition-colors hover:bg-[#322C26]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Showroom Visit to Buy</span>
                </button>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#181614]/20 py-2.5 text-[11px] font-medium text-[#181614] hover:bg-white"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#B88B4A]" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={openWhatsAppWithBag()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#181614]/20 py-2.5 text-[11px] font-medium text-[#181614] hover:bg-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#B88B4A]" />
                    <span>Check Stock</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/50 p-4 pt-16 backdrop-blur-sm">
          <div className="w-full max-w-4xl rounded-3xl bg-[#FAF6F0] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#181614]/10 pb-4">
              <div className="flex flex-1 items-center gap-3">
                <Search className="h-4 w-4 text-[#7D7163]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bridal sets, kasu mala, daily studs, coins..."
                  className="w-full bg-transparent text-sm text-[#181614] outline-none placeholder:text-[#9A8E80]"
                />
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full border border-[#181614]/15 p-2 hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSearchOpen(true, cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    searchCategory === cat
                      ? "bg-[#181614] text-white"
                      : "border border-[#181614]/15 bg-white text-[#5B5248] hover:border-[#181614]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-6 grid max-h-[55vh] grid-cols-1 gap-4 overflow-y-auto pr-1 sm:grid-cols-2 md:grid-cols-3">
              {filteredCatalog.map((item) => {
                const livePrice = getCatalogItemPrice(item, rates.goldRates);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#181614]/10 bg-white p-4"
                  >
                    <div>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-36 w-full rounded-xl object-cover"
                      />
                      <p className="mt-3 text-[10px] tracking-[0.2em] text-[#84786A] uppercase">
                        {item.category} · {item.purity}
                      </p>
                      <h4 className="font-serif-editorial mt-1 text-xl text-[#181614]">{item.name}</h4>
                      <p className="mt-1 text-xs text-[#665D52]">{item.description}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#181614]/8 pt-3">
                      <span className="text-xs font-semibold text-[#181614] tabular-nums">
                        {formatINR(livePrice)}
                      </span>
                      <button
                        onClick={() => {
                          addToBag({
                            id: item.id,
                            name: item.name,
                            purity: item.purity,
                            weightGrams: item.weightGrams,
                            price: livePrice,
                            image: item.image,
                          });
                          setSearchOpen(false);
                        }}
                        className="rounded-full bg-[#181614] px-3.5 py-1.5 text-[11px] font-medium text-white"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredCatalog.length === 0 && (
                <p className="col-span-full py-10 text-center text-sm text-[#7D7163]">
                  No pieces matched &ldquo;{query}&rdquo;. Contact our Mandipet showroom at{" "}
                  {BUSINESS_INFO.phoneDisplay} for custom orders.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Live / Indicative Gold & Silver Rate Modal */}
      {goldRateOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-[#FAF6F0] p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between border-b border-[#181614]/10 pb-3">
              <div>
                <h3 className="font-serif-editorial text-2xl text-[#181614]">
                  Mandipet Gold &amp; Silver Rate Desk
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#7D7163]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-[#181614]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        rates.source === "live-market"
                          ? "bg-emerald-600"
                          : rates.source === "custom"
                            ? "bg-amber-600"
                            : "bg-[#B88B4A]"
                      }`}
                    />
                    {rates.source === "live-market"
                      ? "Live daily market sync"
                      : rates.source === "custom"
                        ? "Custom showroom board rate"
                        : "Davanagere market baseline"}
                  </span>
                  {rates.updatedAt && (
                    <span>
                      Updated{" "}
                      {new Date(rates.updatedAt).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => refreshLiveRates()}
                  title="Refresh live market rate"
                  className="rounded-full border border-[#181614]/15 p-2 text-[#5B5248] hover:bg-white"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${rates.loading ? "animate-spin" : ""}`} />
                </button>
                <button
                  onClick={() => setGoldRateOpen(false)}
                  className="rounded-full border border-[#181614]/15 p-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-[10px] font-semibold tracking-[0.22em] text-[#9A6F2E] uppercase">
              Gold Rates (per gram)
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2.5 tabular-nums">
              <div className="rounded-2xl border border-[#B88B4A]/45 bg-white p-3.5">
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">24K · 999</p>
                <p className="font-serif-editorial mt-1 text-2xl text-[#181614]">
                  {formatINR(rates.goldRates["24K"])}
                </p>
                <p className="text-[10px] text-[#7D7163]">10g: {formatINR(rates.goldRates["24K"] * 10)}</p>
              </div>
              <div className="rounded-2xl border border-[#B88B4A]/45 bg-white p-3.5">
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">22K · 916</p>
                <p className="font-serif-editorial mt-1 text-2xl text-[#181614]">
                  {formatINR(rates.goldRates["22K"])}
                </p>
                <p className="text-[10px] text-[#7D7163]">10g: {formatINR(rates.goldRates["22K"] * 10)}</p>
              </div>
              <div className="rounded-2xl border border-[#181614]/10 bg-white p-3.5">
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">18K · 750</p>
                <p className="font-serif-editorial mt-1 text-2xl text-[#181614]">
                  {formatINR(rates.goldRates["18K"])}
                </p>
                <p className="text-[10px] text-[#7D7163]">10g: {formatINR(rates.goldRates["18K"] * 10)}</p>
              </div>
            </div>

            <p className="mt-4 text-[10px] font-semibold tracking-[0.22em] text-[#6B6660] uppercase">
              Silver Rates (per gram)
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2.5 tabular-nums">
              <div className="rounded-2xl border border-[#181614]/12 bg-white p-3.5">
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">999 Fine Silver</p>
                <p className="font-serif-editorial mt-1 text-2xl text-[#181614]">
                  {formatINR(rates.silverRates["999"])}
                </p>
                <p className="text-[10px] text-[#7D7163]">
                  10g: {formatINR(rates.silverRates["999"] * 10)} · 1kg: {formatINR(rates.silverRates["999"] * 1000)}
                </p>
              </div>
              <div className="rounded-2xl border border-[#181614]/12 bg-white p-3.5">
                <p className="text-[10px] tracking-[0.18em] text-[#84786A] uppercase">925 Sterling</p>
                <p className="font-serif-editorial mt-1 text-2xl text-[#181614]">
                  {formatINR(rates.silverRates["925"])}
                </p>
                <p className="text-[10px] text-[#7D7163]">
                  10g: {formatINR(rates.silverRates["925"] * 10)} · 100g: {formatINR(rates.silverRates["925"] * 100)}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#181614]/10 bg-white p-4">
              <label className="text-xs font-medium text-[#181614]">
                Quick Weight Estimator ({rateGrams} g):
              </label>
              <input
                type="range"
                min={1}
                max={100}
                value={rateGrams}
                onChange={(e) => setRateGrams(Number(e.target.value))}
                className="mt-2 w-full accent-[#B88B4A]"
              />
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[#5B5248] tabular-nums">
                <span>24K Gold: <strong>{formatINR(rateGrams * rates.goldRates["24K"])}</strong></span>
                <span>Silver 999: <strong>{formatINR(rateGrams * rates.silverRates["999"])}</strong></span>
                <span>22K Gold: <strong>{formatINR(rateGrams * rates.goldRates["22K"])}</strong></span>
                <span>Silver 925: <strong>{formatINR(rateGrams * rates.silverRates["925"])}</strong></span>
                <span>18K Gold: <strong>{formatINR(rateGrams * rates.goldRates["18K"])}</strong></span>
              </div>
            </div>

            {/* Optional Showroom Board Rate Override */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px]">
                <button
                  onClick={() => setEditRatesOpen((v) => !v)}
                  className="font-medium text-[#6B6257] underline underline-offset-4 hover:text-[#181614]"
                >
                  {editRatesOpen ? "Hide showroom board override" : "Set custom Mandipet board rate"}
                </button>
                {rates.source === "custom" && (
                  <button
                    onClick={() => resetToLiveRates()}
                    className="font-medium text-[#9A6F2E] underline underline-offset-4"
                  >
                    Reset to live daily feed
                  </button>
                )}
              </div>

              {editRatesOpen && (
                <div className="mt-2.5 rounded-2xl border border-[#181614]/12 bg-white p-3.5 text-[11px]">
                  <div className="grid grid-cols-3 gap-2">
                    <label className="block">
                      <span className="text-[#7D7163]">24K /g</span>
                      <input
                        type="number"
                        value={draftGold["24K"]}
                        onChange={(e) => setDraftGold({ ...draftGold, "24K": Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-[#181614]/15 px-2 py-1 tabular-nums"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[#7D7163]">22K /g</span>
                      <input
                        type="number"
                        value={draftGold["22K"]}
                        onChange={(e) => setDraftGold({ ...draftGold, "22K": Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-[#181614]/15 px-2 py-1 tabular-nums"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[#7D7163]">18K /g</span>
                      <input
                        type="number"
                        value={draftGold["18K"]}
                        onChange={(e) => setDraftGold({ ...draftGold, "18K": Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-[#181614]/15 px-2 py-1 tabular-nums"
                      />
                    </label>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="text-[#7D7163]">Silver 999 /g</span>
                      <input
                        type="number"
                        value={draftSilver["999"]}
                        onChange={(e) => setDraftSilver({ ...draftSilver, "999": Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-[#181614]/15 px-2 py-1 tabular-nums"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[#7D7163]">Silver 925 /g</span>
                      <input
                        type="number"
                        value={draftSilver["925"]}
                        onChange={(e) => setDraftSilver({ ...draftSilver, "925": Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-[#181614]/15 px-2 py-1 tabular-nums"
                      />
                    </label>
                  </div>
                  <button
                    onClick={() => {
                      saveCustomRates(draftGold, draftSilver);
                      setEditRatesOpen(false);
                    }}
                    className="mt-3 w-full rounded-full bg-[#B88B4A] py-2 font-medium text-white"
                  >
                    Apply Showroom Rates
                  </button>
                </div>
              )}
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
                `Namaskara! Please confirm today's live Gold (24K/22K/18K) & Silver rates at ${BUSINESS_INFO.name}, Mandipet.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full rounded-full bg-[#181614] py-3 text-center text-xs font-medium text-white"
            >
              Confirm Today&apos;s Live Rate on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* 4. Book a Viewing Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-[#FAF6F0] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#181614]/10 pb-3">
              <div>
                <h3 className="font-serif-editorial text-3xl text-[#181614]">Book a viewing</h3>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#7D7163] underline-offset-4 hover:text-[#181614] hover:underline"
                >
                  <MapPin className="h-3 w-3 text-[#B88B4A]" />
                  <span>
                    {BUSINESS_INFO.address}, {BUSINESS_INFO.city} (Google Maps)
                  </span>
                </a>
              </div>
              <button
                onClick={() => {
                  setBookingOpen(false);
                  setBookingConfirmed(false);
                }}
                className="rounded-full border border-[#181614]/15 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-[#181614]/10 bg-white p-3.5 text-[11px] text-[#5B5248]">
              <p className="flex items-center gap-1.5 font-medium text-[#181614]">
                <Calendar className="h-3.5 w-3.5 text-[#B88B4A]" />
                Showroom Hours
              </p>
              <p className="mt-1">
                {BUSINESS_INFO.hours.regular} · {BUSINESS_INFO.hours.saturday}
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3.5 py-2.5 outline-none focus:border-[#181614]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Mobile / WhatsApp number"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3.5 py-2.5 outline-none focus:border-[#181614]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={bookingForm.mode}
                  onChange={(e) => setBookingForm({ ...bookingForm, mode: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3 py-2.5 outline-none"
                >
                  <option>Mandipet Showroom Visit</option>
                  <option>WhatsApp Video Viewing</option>
                </select>
                <select
                  value={bookingForm.interest}
                  onChange={(e) => setBookingForm({ ...bookingForm, interest: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3 py-2.5 outline-none"
                >
                  <option>Bridal &amp; Wedding Sets</option>
                  <option>Temple Kasu Mala</option>
                  <option>Daily Wear (&lt; 10 g)</option>
                  <option>Old Gold Exchange</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3.5 py-2.5 outline-none"
                />
                <select
                  value={bookingForm.slot}
                  onChange={(e) => setBookingForm({ ...bookingForm, slot: e.target.value })}
                  className="rounded-xl border border-[#181614]/15 bg-white px-3 py-2.5 outline-none"
                >
                  <option>10:30 AM</option>
                  <option>11:30 AM</option>
                  <option>1:00 PM</option>
                  <option>3:30 PM (Sat &amp; All Days)</option>
                  <option>5:30 PM (Sun–Fri)</option>
                  <option>7:00 PM (Sun–Fri)</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#181614] py-3.5 text-xs font-medium text-white transition-colors hover:bg-[#322C26]"
              >
                Confirm via WhatsApp ({BUSINESS_INFO.phoneDisplay})
              </button>

              {bookingConfirmed && (
                <p className="text-center text-[11px] font-medium text-[#7B5A23]">
                  WhatsApp confirmation opened. We look forward to welcoming you in Mandipet!
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* 5. Account & Saved Wishlist Modal */}
      {accountOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#FAF6F0] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#181614]/10 pb-3">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-[#B88B4A]" />
                <h3 className="font-serif-editorial text-2xl text-[#181614]">Saved Pieces</h3>
              </div>
              <button
                onClick={() => setAccountOpen(false)}
                className="rounded-full border border-[#181614]/15 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {savedProducts.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#7D7163]">
                  No saved items yet. Tap the heart icon on Mayuri Haar to shortlist pieces for your showroom visit.
                </p>
              ) : (
                savedProducts.map((item) => {
                  const livePrice = getCatalogItemPrice(item, rates.goldRates);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-2xl border border-[#181614]/10 bg-white p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="h-12 w-12 rounded-xl object-cover" />
                        <div>
                          <p className="font-serif-editorial text-lg">{item.name}</p>
                          <p className="text-[11px] text-[#7D7163] tabular-nums">{formatINR(livePrice)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWishlist(item.id)}
                        className="text-xs text-[#7D7163] underline"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-2 rounded-2xl border border-[#181614]/10 bg-white p-3 text-[11px] text-[#5B5248] transition-colors hover:border-[#B88B4A]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#B88B4A]" />
              <span>
                {BUSINESS_INFO.name}, {BUSINESS_INFO.address}, {BUSINESS_INFO.city} — Open in Google Maps →
              </span>
            </a>
          </div>
        </div>
      )}

      {/* 6. Full Details Quick-View Modal */}
      {quickViewItem && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-[#FAF6F0] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between border-b border-[#181614]/10 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.24em] text-[#84786A] uppercase">
                  {quickViewItem.category} · {quickViewItem.purity}
                </p>
                <h3 className="font-serif-editorial mt-1 text-3xl text-[#181614]">
                  {quickViewItem.name}
                </h3>
              </div>
              <button
                onClick={() => setQuickViewItem(null)}
                className="rounded-full border border-[#181614]/15 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <img
                src={quickViewItem.image}
                alt={quickViewItem.name}
                className="h-48 w-full rounded-2xl object-cover"
              />
              <div className="flex flex-col justify-between text-xs text-[#4F473E]">
                <p className="leading-relaxed">{quickViewItem.description}</p>
                <div className="mt-4 space-y-1.5 rounded-xl bg-white p-3 tabular-nums">
                  <div className="flex justify-between">
                    <span>Gross Weight</span>
                    <strong>{quickViewItem.weightGrams} g</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Certification</span>
                    <strong>BIS 916 HUID</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Price</span>
                    <strong>{formatINR(getCatalogItemPrice(quickViewItem, rates.goldRates))}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  addToBag({
                    id: quickViewItem.id,
                    name: quickViewItem.name,
                    purity: quickViewItem.purity,
                    weightGrams: quickViewItem.weightGrams,
                    price: getCatalogItemPrice(quickViewItem, rates.goldRates),
                    image: quickViewItem.image,
                  });
                  setQuickViewItem(null);
                }}
                className="flex-1 rounded-full bg-[#181614] py-3 text-xs font-medium text-white"
              >
                Add to cart
              </button>
              <button
                onClick={() => {
                  setQuickViewItem(null);
                  setBookingOpen(true);
                }}
                className="rounded-full border border-[#181614]/20 px-5 py-3 text-xs font-medium text-[#181614]"
              >
                Book viewing
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
