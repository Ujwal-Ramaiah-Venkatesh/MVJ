import React from "react";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { DailyClockSection } from "@/components/DailyClockSection";
import { ProductConfiguratorSection } from "@/components/ProductConfiguratorSection";
import { TrustCraftSection } from "@/components/TrustCraftSection";
import { FestiveEditSection } from "@/components/FestiveEditSection";
import { TestimonialsFooterSection } from "@/components/TestimonialsFooterSection";
import { ModalsAndDrawers } from "@/components/ModalsAndDrawers";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <Preloader />
      <Header />
      <HeroSection />
      <CollectionsSection />
      <DailyClockSection />
      <ProductConfiguratorSection />
      <TrustCraftSection />
      <FestiveEditSection />
      <TestimonialsFooterSection />
      <ModalsAndDrawers />
    </main>
  );
}
