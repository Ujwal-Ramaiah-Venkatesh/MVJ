export type PurityKey = "22K" | "18K";
export type GoldRateKey = "24K" | "22K" | "18K";
export type SilverRateKey = "999" | "925";

export interface BullionRates {
  goldRates: Record<GoldRateKey, number>;
  silverRates: Record<SilverRateKey, number>;
}

export interface BusinessInfo {
  name: string;
  shortName: string;
  monogram: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  postalCode: string;
  phoneDisplay: string;
  whatsappDigits: string;
  googleProfileUrl: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  rating: string;
  hours: {
    regular: string;
    saturday: string;
  };
  goldRates: Record<GoldRateKey, number>;
  silverRates: Record<SilverRateKey, number>;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: "Mudegowdru Vinayaka Jewelries",
  shortName: "MUDEGOWDRU VINAYAKA",
  monogram: "MVJ",
  tagline: "Hallmarked 22K Gold & Bridal Jewellery · Davanagere",
  address: "Morigere Building, #637/6, Binny Company Road, Mandipet",
  landmark: "Near Central Bank of India",
  city: "Davanagere",
  state: "Karnataka",
  postalCode: "577001",
  phoneDisplay: "+91 85535 55651",
  whatsappDigits: "918553555651",
  googleProfileUrl: "https://www.google.com/search?kgmid=%2Fg%2F11s8z35564",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mudegowdru+Vinayaka+Jewelries+Morigere+Building+637%2F6+Binny+Company+Road+Mandipet+Davanagere+Karnataka+577001",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Mudegowdru+Vinayaka+Jewelries,+Mandipet,+Davanagere,+Karnataka+577001&t=&z=16&ie=UTF8&iwloc=&output=embed",
  rating: "4.6",
  hours: {
    regular: "Mon – Fri & Sun: 10:00 AM – 8:30 PM",
    saturday: "Saturday: 10:00 AM – 4:00 PM",
  },
  // Verified Karnataka / Davanagere current market baseline (per gram)
  goldRates: {
    "24K": 12584,
    "22K": 11535,
    "18K": 9438,
  },
  silverRates: {
    "999": 160,
    "925": 148,
  },
};

export interface PieceBreakdown {
  weightGrams: number;
  goldRatePerGram: number;
  goldValue: number;
  makingCharge: number;
  gstAmount: number;
  totalPrice: number;
}

export function computePieceBreakdown(
  weightGrams: number,
  ratePerGram: number,
  makingPercent = 12,
  gstPercent = 3
): PieceBreakdown {
  const goldValue = Math.round(weightGrams * ratePerGram);
  const makingCharge = Math.round(goldValue * (makingPercent / 100));
  const subTotal = goldValue + makingCharge;
  const gstAmount = Math.round(subTotal * (gstPercent / 100));
  const totalPrice = subTotal + gstAmount;
  return {
    weightGrams,
    goldRatePerGram: ratePerGram,
    goldValue,
    makingCharge,
    gstAmount,
    totalPrice,
  };
}

export interface CatalogItem {
  id: string;
  name: string;
  category: "Necklaces" | "Earrings" | "Bangles" | "Bridal" | "Temple" | "Daily wear" | "Gifting";
  purity: string;
  purityKey: GoldRateKey;
  weightGrams: number;
  makingPercent: number;
  image: string;
  description: string;
  badge?: string;
}

export function getCatalogItemPrice(
  item: Pick<CatalogItem, "weightGrams" | "purityKey" | "makingPercent">,
  goldRates: Record<GoldRateKey, number>
): number {
  return computePieceBreakdown(item.weightGrams, goldRates[item.purityKey], item.makingPercent).totalPrice;
}

export interface CollectionSlide {
  id: string;
  indexLabel: string;
  title: string;
  watermark: string;
  watermarkColor: string;
  subtitle: string;
  count: number;
  ctaLabel: string;
  bgTint: string;
  accentTint: string;
  heroImage: string;
  categoryFilter: CatalogItem["category"];
}

export const COLLECTION_SLIDES: CollectionSlide[] = [
  {
    id: "bridal",
    indexLabel: "01 / 04",
    title: "Bridal",
    watermark: "BRIDAL",
    watermarkColor: "rgba(141, 49, 36, 0.85)",
    subtitle: "Kundan, polki and ruby sets for the wedding day",
    count: 48,
    ctaLabel: "View bridal · 48",
    bgTint: "#EFE7DF",
    accentTint: "#E5C9BE",
    heroImage: "/images/cutouts/collection-bridal.png",
    categoryFilter: "Bridal",
  },
  {
    id: "temple",
    indexLabel: "02 / 04",
    title: "Temple",
    watermark: "TEMPLE",
    watermarkColor: "rgba(143, 94, 36, 0.82)",
    subtitle: "Kasu malas and coin haars in antique 22K",
    count: 36,
    ctaLabel: "View temple · 36",
    bgTint: "#EFE3CE",
    accentTint: "#E2C38E",
    heroImage: "/images/cutouts/collection-temple.png",
    categoryFilter: "Temple",
  },
  {
    id: "daily",
    indexLabel: "03 / 04",
    title: "Daily wear",
    watermark: "DAILY WEAR",
    watermarkColor: "rgba(92, 83, 73, 0.72)",
    subtitle: "Light pieces under 10 g for every day",
    count: 120,
    ctaLabel: "View daily wear · 120",
    bgTint: "#F1ECE6",
    accentTint: "#DCD3C6",
    heroImage: "/images/cutouts/collection-daily.png",
    categoryFilter: "Daily wear",
  },
  {
    id: "gifting",
    indexLabel: "04 / 04",
    title: "Gifting",
    watermark: "GIFTING",
    watermarkColor: "rgba(141, 84, 75, 0.78)",
    subtitle: "Rose gold and small treasures, gift-boxed",
    count: 64,
    ctaLabel: "View gifting · 64",
    bgTint: "#EFE5DF",
    accentTint: "#E6CBBF",
    heroImage: "/images/cutouts/collection-gifting.png",
    categoryFilter: "Gifting",
  },
];

export interface ClockHourItem {
  hour: number;
  hourLabel: string;
  typeLabel: string;
  id: string;
  name: string;
  purity: string;
  purityKey: GoldRateKey;
  weightGrams: number;
  makingPercent: number;
  motif: "chain" | "pendant" | "studs" | "hoops" | "ring" | "bangle" | "floral" | "bracelet" | "drops" | "signet" | "cuff" | "choker";
  image: string;
}

export const DAILY_CLOCK_ITEMS: ClockHourItem[] = [
  {
    hour: 12,
    hourLabel: "12 O'CLOCK",
    typeLabel: "PENDANT",
    id: "clock-12",
    name: "Kala coin locket",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 3.4,
    makingPercent: 10,
    motif: "pendant",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 1,
    hourLabel: "1 O'CLOCK",
    typeLabel: "STUDS",
    id: "clock-01",
    name: "Bindu studs",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 2.1,
    makingPercent: 10,
    motif: "studs",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 2,
    hourLabel: "2 O'CLOCK",
    typeLabel: "HOOPS",
    id: "clock-02",
    name: "Surya bali hoops",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 3.8,
    makingPercent: 10,
    motif: "hoops",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 3,
    hourLabel: "3 O'CLOCK",
    typeLabel: "RING",
    id: "clock-03",
    name: "Nitya band",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 2.4,
    makingPercent: 10,
    motif: "ring",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 4,
    hourLabel: "4 O'CLOCK",
    typeLabel: "PENDANT CHAIN",
    id: "clock-04",
    name: "Asha drop chain",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 4.5,
    makingPercent: 10,
    motif: "chain",
    image: "/images/collection-gifting.jpg",
  },
  {
    hour: 5,
    hourLabel: "5 O'CLOCK",
    typeLabel: "BANGLE",
    id: "clock-05",
    name: "Rekha daily bangle",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 8.2,
    makingPercent: 9,
    motif: "bangle",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 6,
    hourLabel: "6 O'CLOCK",
    typeLabel: "FLORAL STUD",
    id: "clock-06",
    name: "Mallige cluster",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 2.9,
    makingPercent: 10,
    motif: "floral",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 7,
    hourLabel: "7 O'CLOCK",
    typeLabel: "BRACELET",
    id: "clock-07",
    name: "Tara charm bracelet",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 5.1,
    makingPercent: 10,
    motif: "bracelet",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 8,
    hourLabel: "8 O'CLOCK",
    typeLabel: "DROPS",
    id: "clock-08",
    name: "Pearl tassel drops",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 3.6,
    makingPercent: 10,
    motif: "drops",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 9,
    hourLabel: "9 O'CLOCK",
    typeLabel: "SIGNET",
    id: "clock-09",
    name: "Navratna slim ring",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 4.1,
    makingPercent: 11,
    motif: "signet",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 10,
    hourLabel: "10 O'CLOCK",
    typeLabel: "CUFF",
    id: "clock-10",
    name: "Kaveri open Kada",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 7.9,
    makingPercent: 9,
    motif: "cuff",
    image: "/images/collection-daily.jpg",
  },
  {
    hour: 11,
    hourLabel: "11 O'CLOCK",
    typeLabel: "CHAIN",
    id: "clock-11",
    name: "Beaded mangalsutra line",
    purity: "22K",
    purityKey: "22K",
    weightGrams: 6.4,
    makingPercent: 10,
    motif: "choker",
    image: "/images/collection-daily.jpg",
  },
];

export interface FlagshipProductConfig {
  id: string;
  name: string;
  subtitle: string;
  makingPercent: number;
  gstPercent: number;
  variants: Record<
    PurityKey,
    {
      label: string;
      weightGrams: number;
    }
  >;
  views: {
    id: string;
    label: string;
    image: string;
    scaleClass?: string;
  }[];
  tryOnImage: string;
}

export const FLAGSHIP_PRODUCT: FlagshipProductConfig = {
  id: "mayuri-haar",
  name: "Mayuri Haar",
  subtitle: "bridal necklace",
  makingPercent: 12,
  gstPercent: 3,
  variants: {
    "22K": {
      label: "22K · 916",
      weightGrams: 62.4,
    },
    "18K": {
      label: "18K · 750",
      weightGrams: 60.8,
    },
  },
  views: [
    {
      id: "front",
      label: "Full Necklace",
      image: "/images/mayuri-haar.jpg",
      scaleClass: "scale-100",
    },
    {
      id: "pendant",
      label: "Ruby Pendant Detail",
      image: "/images/mayuri-haar.jpg",
      scaleClass: "scale-125 translate-y-[-8%]",
    },
    {
      id: "peacocks",
      label: "Mayuri Craftsmanship",
      image: "/images/mayuri-haar.jpg",
      scaleClass: "scale-125 translate-x-[6%] translate-y-[6%]",
    },
    {
      id: "bridal-pair",
      label: "Complete Bridal View",
      image: "/images/collection-bridal.jpg",
      scaleClass: "scale-105",
    },
  ],
  tryOnImage: "/images/mayuri-tryon-bust.jpg",
};

export interface CraftStep {
  step: string;
  title: string;
  description: string;
  iconKey: "sketch" | "wax" | "cast" | "set" | "polish";
}

export const CRAFT_STEPS: CraftStep[] = [
  {
    step: "01",
    title: "Sketch",
    description: "A pencil drawing at true size",
    iconKey: "sketch",
  },
  {
    step: "02",
    title: "Wax",
    description: "Carved, then cast in lost wax",
    iconKey: "wax",
  },
  {
    step: "03",
    title: "Cast",
    description: "22K poured at 1,064 °C",
    iconKey: "cast",
  },
  {
    step: "04",
    title: "Set",
    description: "Each stone set under a loupe",
    iconKey: "set",
  },
  {
    step: "05",
    title: "Polish",
    description: "Burnished with agate until it holds light",
    iconKey: "polish",
  },
];

export interface FestiveItem {
  id: string;
  title: string;
  isStartingFrom?: boolean;
  weightGrams: number;
  makingPercent: number;
  purityKey: GoldRateKey;
  purity: string;
  image: string;
  badge?: string;
  category: CatalogItem["category"];
}

export const FESTIVE_ITEMS: FestiveItem[] = [
  {
    id: "festive-lakshmi-coins",
    title: "Lakshmi coins & bars",
    isStartingFrom: true,
    weightGrams: 1.0,
    makingPercent: 4,
    purityKey: "24K",
    purity: "24K · 999 / 22K · 916",
    image: "/images/festive-lakshmi-coins.jpg",
    category: "Gifting",
  },
  {
    id: "festive-rani-bridal",
    title: "Rani bridal set",
    weightGrams: 68.0,
    makingPercent: 9,
    purityKey: "22K",
    purity: "22K · 916",
    image: "/images/festive-rani-bridal.jpg",
    badge: "NEW SET",
    category: "Bridal",
  },
  {
    id: "festive-mayil-temple",
    title: "Mayil temple set",
    weightGrams: 38.0,
    makingPercent: 8,
    purityKey: "22K",
    purity: "22K · 916",
    image: "/images/festive-mayil-temple.jpg",
    category: "Temple",
  },
  {
    id: "festive-jaali-bangles",
    title: "Jaali bangles set of six",
    weightGrams: 42.0,
    makingPercent: 7,
    purityKey: "22K",
    purity: "22K · 916",
    image: "/images/festive-jaali-bangles.jpg",
    category: "Bangles",
  },
  {
    id: "festive-gift-box",
    title: "Gift box pendant + studs",
    weightGrams: 5.2,
    makingPercent: 10,
    purityKey: "22K",
    purity: "22K · 916",
    image: "/images/festive-gift-box.jpg",
    category: "Gifting",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  occasion: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    quote:
      "The Mayuri bridal haar caught every light in the mandap. Seeing the 916 hallmark and itemised weight on screen before visiting Mandipet made the whole family confident.",
    author: "Ananya & Karthik G.",
    occasion: "Wedding Jewellery · Davanagere",
  },
  {
    id: "rev-2",
    quote:
      "I exchanged my mother's old gold bangles at Mudegowdru Vinayaka on Binny Company Road — full day's gold value with zero fuss and patient customization.",
    author: "Shruthi Patil",
    occasion: "Bridal & Exchange · Vidyanagar",
  },
  {
    id: "rev-3",
    quote:
      "Bought lightweight daily-wear studs and a Lakshmi coin gift box for Dhanteras. Honest making charges, authentic Karnataka designs, and warm hospitality.",
    author: "Prashanth Deshpande",
    occasion: "Festive Gifting · Davanagere",
  },
];

export const FULL_CATALOG: CatalogItem[] = [
  {
    id: "mayuri-haar",
    name: "Mayuri Haar",
    category: "Bridal",
    purity: "22K · 916",
    purityKey: "22K",
    weightGrams: 62.4,
    makingPercent: 12,
    image: "/images/mayuri-haar.jpg",
    description: "Peacock-motif 22K bridal necklace with pearl drops and cabochon ruby pendant.",
    badge: "SIGNATURE",
  },
  {
    id: "bridal-kundan-set",
    name: "Kundan Polki Bridal Set",
    category: "Bridal",
    purity: "22K · 916",
    purityKey: "22K",
    weightGrams: 76.0,
    makingPercent: 11,
    image: "/images/collection-bridal.jpg",
    description: "Choker, long haram, and jhumka ensemble for Karnataka weddings.",
  },
  {
    id: "temple-kasu-mala",
    name: "Lakshmi Kasu Mala",
    category: "Temple",
    purity: "22K · 916",
    purityKey: "22K",
    weightGrams: 48.5,
    makingPercent: 10,
    image: "/images/collection-temple.jpg",
    description: "Antique finish 22K temple coin necklace with ruby medallion.",
  },
  {
    id: "daily-bindu-studs",
    name: "Bindu Studs",
    category: "Earrings",
    purity: "22K · 916",
    purityKey: "22K",
    weightGrams: 2.1,
    makingPercent: 10,
    image: "/images/collection-daily.jpg",
    description: "Lightweight everyday 22K gold ball studs under 3 g.",
  },
  {
    id: "daily-nitya-band",
    name: "Nitya Band Ring",
    category: "Daily wear",
    purity: "22K · 916",
    purityKey: "22K",
    weightGrams: 2.4,
    makingPercent: 10,
    image: "/images/collection-daily.jpg",
    description: "Minimalist 22K daily comfort-fit gold ring.",
  },
  {
    id: "rose-gold-pendant",
    name: "Rose Gold Teardrop Set",
    category: "Gifting",
    purity: "18K · 750",
    purityKey: "18K",
    weightGrams: 5.8,
    makingPercent: 12,
    image: "/images/collection-gifting.jpg",
    description: "Gift-boxed 18K rose gold pendant and solitaire stud pair.",
  },
  ...FESTIVE_ITEMS.map((item) => ({
    id: item.id,
    name: item.title,
    category: item.category,
    purity: item.purity,
    purityKey: item.purityKey,
    weightGrams: item.weightGrams,
    makingPercent: item.makingPercent,
    image: item.image,
    description: `From The Festive Edit at Mudegowdru Vinayaka Jewelries (${item.purity}).`,
    badge: item.badge,
  })),
];

export function formatINR(amount: number): string {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}
