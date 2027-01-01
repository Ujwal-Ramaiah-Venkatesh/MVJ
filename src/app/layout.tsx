import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.name} | Hallmarked 22K Gold & Bridal Jewellery, Davanagere`,
  description:
    "Explore 22K BIS 916 hallmarked bridal sets, temple kasu malas, lightweight daily wear, and festive gold coins at Mudegowdru Vinayaka Jewelries, Mandipet, Davanagere.",
  openGraph: {
    title: `${BUSINESS_INFO.name} — Davanagere`,
    description:
      "Heirloom 22K hallmarked gold, bridal sets, temple ornaments & transparent pricing at Mandipet, Davanagere.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.tagline,
    telephone: BUSINESS_INFO.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_INFO.address}, ${BUSINESS_INFO.landmark}`,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.state,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Sunday"],
        opens: "10:00",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating,
      bestRating: "5",
      ratingCount: "120",
    },
    sameAs: [BUSINESS_INFO.googleProfileUrl],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F6F1EA] text-[#181614] selection:bg-[#C99E52]/25 selection:text-[#181614]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
