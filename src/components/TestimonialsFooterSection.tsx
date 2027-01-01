"use client";

import React from "react";
import { Star, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { BUSINESS_INFO, TESTIMONIALS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function TestimonialsFooterSection() {
  const { setBookingOpen, setSearchOpen } = useStore();

  return (
    <div className="w-full bg-[#F6F1EA] text-[#181614]">
      {/* Section 8: Testimonials ("Worn on the biggest days") */}
      <section className="mx-auto max-w-[1360px] px-5 py-24 sm:px-10">
        <div className="text-center">
          <h2 className="font-serif-editorial text-4xl font-normal text-[#181614] sm:text-6xl">
            Worn on the biggest days
          </h2>
          <a
            href={BUSINESS_INFO.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#75685A] transition-colors hover:text-[#181614]"
          >
            <span>{BUSINESS_INFO.rating}★ rated in Davanagere · View Google Business Profile</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-[#181614]/8 bg-white/80 p-7 shadow-[0_20px_50px_-24px_rgba(60,45,20,0.12)]"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B88B4A]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-serif-editorial mt-5 text-2xl leading-snug font-normal text-[#181614]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[#181614]/8 pt-4">
                <p className="text-xs font-semibold text-[#181614]">{review.author}</p>
                <p className="text-[11px] text-[#7D7163]">{review.occasion}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 9: Showroom Viewing CTA & Giant Outline Wordmark Footer */}
      <footer
        id="showroom"
        className="relative overflow-hidden border-t border-[#181614]/10 bg-[#EFE9E0] pt-20"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 pb-14 sm:px-10 lg:grid-cols-12">
          {/* Left CTA */}
          <div className="lg:col-span-5">
            <h2 className="font-serif-editorial text-4xl leading-[1.06] font-normal text-[#181614] sm:text-5xl">
              Try it in the
              <br />
              store or at home
            </h2>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#665D52]">
              Visit our Mandipet showroom in Davanagere for private bridal consultations, try-ons, and in-store purchases.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setBookingOpen(true)}
                className="rounded-full bg-[#181614] px-6 py-3 text-xs font-medium text-white transition-all hover:bg-[#322C26]"
              >
                Book a viewing
              </button>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B88B4A]/50 bg-white/85 px-5 py-3 text-xs font-medium text-[#181614] transition-colors hover:bg-white"
              >
                <MapPin className="h-3.5 w-3.5 text-[#B88B4A]" />
                <span>Google Maps</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#181614]/20 bg-white/70 px-5 py-3 text-xs font-medium text-[#181614] transition-colors hover:bg-white"
              >
                WhatsApp {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right 3-Column Directory */}
          <div className="grid grid-cols-1 gap-8 text-xs sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#84786A] uppercase">
                Collections
              </p>
              <ul className="mt-3 space-y-2.5 text-[#3D362F]">
                <li>
                  <button onClick={() => setSearchOpen(true, "Bridal")} className="hover:underline">
                    Bridal sets
                  </button>
                </li>
                <li>
                  <button onClick={() => setSearchOpen(true, "Temple")} className="hover:underline">
                    Temple kasu mala
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSearchOpen(true, "Daily wear")}
                    className="hover:underline"
                  >
                    Daily wear (&lt; 10 g)
                  </button>
                </li>
                <li>
                  <button onClick={() => setSearchOpen(true, "Gifting")} className="hover:underline">
                    Coins &amp; gifting
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#84786A] uppercase">
                Assurance
              </p>
              <ul className="mt-3 space-y-2.5 text-[#3D362F]">
                <li>
                  <a href="#craft" className="hover:underline">
                    Our craft
                  </a>
                </li>
                <li>
                  <a href="#configurator" className="hover:underline">
                    BIS 916 hallmark
                  </a>
                </li>
                <li>
                  <a href="#configurator" className="hover:underline">
                    Transparent breakdown
                  </a>
                </li>
                <li>
                  <button onClick={() => setBookingOpen(true)} className="hover:underline">
                    Lifetime exchange
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#84786A] uppercase">
                Davanagere Showroom
              </p>
              <div className="mt-3 space-y-2.5 text-[#3D362F]">
                <p className="font-medium text-[#181614]">{BUSINESS_INFO.name}</p>
                <p className="flex items-start gap-2 leading-relaxed">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88B4A]" />
                  <span>
                    {BUSINESS_INFO.address} ({BUSINESS_INFO.landmark}), {BUSINESS_INFO.city},{" "}
                    {BUSINESS_INFO.state} – {BUSINESS_INFO.postalCode}
                  </span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#B88B4A]" />
                  <a href={`tel:${BUSINESS_INFO.whatsappDigits}`} className="hover:underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <div className="flex items-start gap-2 text-[11px] text-[#665D52]">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88B4A]" />
                  <div>
                    <p>{BUSINESS_INFO.hours.regular}</p>
                    <p>{BUSINESS_INFO.hours.saturday}</p>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 font-medium text-[#181614] underline underline-offset-4"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Showroom Map Card */}
        <div className="mx-auto mb-10 max-w-[1360px] px-5 sm:px-10">
          <div className="overflow-hidden rounded-3xl border border-[#181614]/10 bg-white/80 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181614]/8 px-5 py-3.5 text-xs">
              <div className="flex items-center gap-2 text-[#181614]">
                <MapPin className="h-4 w-4 text-[#B88B4A]" />
                <span className="font-medium">
                  {BUSINESS_INFO.name} — {BUSINESS_INFO.address}, {BUSINESS_INFO.city}
                </span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#181614] px-4 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-[#322C26]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="relative h-56 w-full bg-[#EAE2D6] sm:h-64">
              <iframe
                title="Mudegowdru Vinayaka Jewelries Davanagere Location"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Fine Print Bar */}
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-5 pb-4 text-[10.5px] text-[#7D7163] sm:px-10">
          <span>
            {BUSINESS_INFO.name} · Mandipet, Davanagere · Indicative gold rates shown for preview
          </span>
          <span>BIS 916 &amp; 750 Hallmarked Jewellery</span>
        </div>

        {/* Full-Bleed Giant Hairline Outline Watermark Typography */}
        <div className="pointer-events-none w-full overflow-hidden pt-4 select-none">
          <p className="font-serif-editorial outline-watermark w-full text-center text-[11.8vw] leading-[0.76] font-light tracking-[0.04em] uppercase sm:text-[13.5vw] sm:tracking-[0.06em]">
            MUDEGOWDRU
          </p>
        </div>
      </footer>
    </div>
  );
}
