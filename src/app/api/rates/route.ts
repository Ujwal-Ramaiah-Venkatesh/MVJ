import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/data/catalog";

const TROY_OUNCE_IN_GRAMS = 31.1034768;
// India domestic retail bullion parity factors (customs duty + AIDC + local Karnataka market spread)
const INDIA_GOLD_PARITY_FACTOR = 1.1685;
const INDIA_SILVER_PARITY_FACTOR = 1.258;

export const revalidate = 3600; // Re-fetch at most once per hour

export async function GET() {
  try {
    const [xauRes, xagRes, fxRes] = await Promise.all([
      fetch("https://api.gold-api.com/price/XAU", { next: { revalidate: 3600 } }),
      fetch("https://api.gold-api.com/price/XAG", { next: { revalidate: 3600 } }),
      fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 3600 } }),
    ]);

    if (!xauRes.ok || !xagRes.ok || !fxRes.ok) {
      throw new Error("Upstream bullion or FX feed returned non-200 status");
    }

    const [xauJson, xagJson, fxJson] = await Promise.all([
      xauRes.json(),
      xagRes.json(),
      fxRes.json(),
    ]);

    const xauUsd = Number(xauJson?.price);
    const xagUsd = Number(xagJson?.price);
    const usdInr = Number(fxJson?.rates?.INR);

    if (!Number.isFinite(xauUsd) || !Number.isFinite(xagUsd) || !Number.isFinite(usdInr)) {
      throw new Error("Invalid numeric payload from market feeds");
    }

    const spotGoldInrPerGram = (xauUsd * usdInr) / TROY_OUNCE_IN_GRAMS;
    const spotSilverInrPerGram = (xagUsd * usdInr) / TROY_OUNCE_IN_GRAMS;

    const rate24K = Math.round(spotGoldInrPerGram * INDIA_GOLD_PARITY_FACTOR);
    const rate22K = Math.round(rate24K * 0.9166);
    const rate18K = Math.round(rate24K * 0.75);

    const silver999 = Math.round(spotSilverInrPerGram * INDIA_SILVER_PARITY_FACTOR);
    const silver925 = Math.round(silver999 * 0.925);

    return NextResponse.json({
      goldRates: {
        "24K": rate24K,
        "22K": rate22K,
        "18K": rate18K,
      },
      silverRates: {
        "999": silver999,
        "925": silver925,
      },
      source: "live-market",
      updatedAt: new Date().toISOString(),
      spot: {
        xauUsd: Number(xauUsd.toFixed(2)),
        xagUsd: Number(xagUsd.toFixed(2)),
        usdInr: Number(usdInr.toFixed(2)),
      },
    });
  } catch {
    return NextResponse.json({
      goldRates: BUSINESS_INFO.goldRates,
      silverRates: BUSINESS_INFO.silverRates,
      source: "baseline",
      updatedAt: new Date().toISOString(),
      spot: null,
    });
  }
}
