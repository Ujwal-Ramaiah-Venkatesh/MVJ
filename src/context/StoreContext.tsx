"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  BUSINESS_INFO,
  BullionRates,
  CatalogItem,
  GoldRateKey,
  PurityKey,
  SilverRateKey,
  formatINR,
} from "@/data/catalog";

export interface BagItem {
  id: string;
  name: string;
  purity: string;
  weightGrams: number;
  price: number;
  image: string;
  quantity: number;
}

export interface LiveRatesState extends BullionRates {
  source: "live-market" | "baseline" | "custom";
  updatedAt: string;
  loading: boolean;
}

const CUSTOM_RATES_STORAGE_KEY = "mvj_custom_bullion_rates_v1";

interface StoreContextValue {
  bag: BagItem[];
  wishlist: string[];
  bagOpen: boolean;
  searchOpen: boolean;
  goldRateOpen: boolean;
  bookingOpen: boolean;
  accountOpen: boolean;
  searchCategory: string;
  selectedPurity: PurityKey;
  rates: LiveRatesState;
  setBagOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean, category?: string) => void;
  setGoldRateOpen: (open: boolean) => void;
  setBookingOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  setSelectedPurity: (p: PurityKey) => void;
  addToBag: (item: Omit<BagItem, "quantity">) => void;
  updateBagQty: (id: string, delta: number) => void;
  removeFromBag: (id: string) => void;
  toggleWishlist: (id: string) => void;
  openWhatsAppWithBag: () => string;
  bagCount: number;
  bagTotal: number;
  quickViewItem: CatalogItem | null;
  setQuickViewItem: (item: CatalogItem | null) => void;
  refreshLiveRates: () => Promise<void>;
  saveCustomRates: (gold: Record<GoldRateKey, number>, silver: Record<SilverRateKey, number>) => void;
  resetToLiveRates: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpenState] = useState(false);
  const [searchCategory, setSearchCategory] = useState("All");
  const [goldRateOpen, setGoldRateOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [selectedPurity, setSelectedPurity] = useState<PurityKey>("22K");
  const [quickViewItem, setQuickViewItem] = useState<CatalogItem | null>(null);

  const [rates, setRates] = useState<LiveRatesState>({
    goldRates: BUSINESS_INFO.goldRates,
    silverRates: BUSINESS_INFO.silverRates,
    source: "baseline",
    updatedAt: "",
    loading: false,
  });

  const fetchMarketRates = useCallback(async () => {
    setRates((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch("/api/rates", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch /api/rates");
      const data = await res.json();
      setRates({
        goldRates: data.goldRates ?? BUSINESS_INFO.goldRates,
        silverRates: data.silverRates ?? BUSINESS_INFO.silverRates,
        source: data.source === "live-market" ? "live-market" : "baseline",
        updatedAt: data.updatedAt ?? new Date().toISOString(),
        loading: false,
      });
    } catch {
      setRates((prev) => ({
        ...prev,
        loading: false,
        updatedAt: prev.updatedAt || new Date().toISOString(),
      }));
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_RATES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.goldRates && parsed?.silverRates) {
          setRates({
            goldRates: parsed.goldRates,
            silverRates: parsed.silverRates,
            source: "custom",
            updatedAt: parsed.updatedAt ?? new Date().toISOString(),
            loading: false,
          });
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    fetchMarketRates();
  }, [fetchMarketRates]);

  const saveCustomRates = (
    goldRates: Record<GoldRateKey, number>,
    silverRates: Record<SilverRateKey, number>
  ) => {
    const updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(
        CUSTOM_RATES_STORAGE_KEY,
        JSON.stringify({ goldRates, silverRates, updatedAt })
      );
    } catch {
      // ignore storage errors
    }
    setRates({
      goldRates,
      silverRates,
      source: "custom",
      updatedAt,
      loading: false,
    });
  };

  const resetToLiveRates = async () => {
    try {
      localStorage.removeItem(CUSTOM_RATES_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    await fetchMarketRates();
  };

  const setSearchOpen = (open: boolean, category?: string) => {
    if (category) setSearchCategory(category);
    else if (!open) setSearchCategory("All");
    setSearchOpenState(open);
  };

  const addToBag = (item: Omit<BagItem, "quantity">) => {
    setBag((prev) => {
      const idx = prev.findIndex((x) => x.id === item.id && x.purity === item.purity);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, quantity: x.quantity + delta } : x))
        .filter((x) => x.quantity > 0)
    );
  };

  const removeFromBag = (id: string) => {
    setBag((prev) => prev.filter((x) => x.id !== id));
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const openWhatsAppWithBag = () => {
    const lines = bag.map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.purity}, ${item.weightGrams} g) x${item.quantity} — ${formatINR(
          item.price * item.quantity
        )}`
    );
    const message =
      `Namaskara ${BUSINESS_INFO.name}! I have shortlisted these pieces in my Cart and would like to visit your Mandipet showroom to try & buy them:\n\n` +
      (lines.length > 0 ? lines.join("\n") + `\n\nEstimated Total: ${formatINR(bagTotal)}` : "General showroom visit inquiry") +
      `\n\nReferenced 22K rate: ${formatINR(rates.goldRates["22K"])}/g. Please confirm availability.`;
    return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagOpen,
        searchOpen,
        goldRateOpen,
        bookingOpen,
        accountOpen,
        searchCategory,
        selectedPurity,
        rates,
        setBagOpen,
        setSearchOpen,
        setGoldRateOpen,
        setBookingOpen,
        setAccountOpen,
        setSelectedPurity,
        addToBag,
        updateBagQty,
        removeFromBag,
        toggleWishlist,
        openWhatsAppWithBag,
        bagCount,
        bagTotal,
        quickViewItem,
        setQuickViewItem,
        refreshLiveRates: fetchMarketRates,
        saveCustomRates,
        resetToLiveRates,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
