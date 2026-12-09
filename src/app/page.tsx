"use client";

import React from "react";
import { SmoothScroll } from "@/components/storefront/SmoothScroll";
import { Header } from "@/components/storefront/Header";
import { Hero } from "@/components/storefront/Hero";
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts";
import { BotanicalBridge } from "@/components/storefront/BotanicalBridge";
import { AboutSection } from "@/components/storefront/AboutSection";
import { CollectionsSection } from "@/components/storefront/CollectionsSection";
import { SupplyChain } from "@/components/storefront/SupplyChain";
import { CertificationsMarquee } from "@/components/storefront/CertificationsMarquee";
import { MarketNews } from "@/components/storefront/MarketNews";
import { Footer } from "@/components/storefront/Footer";
import { InquiryCartDrawer } from "@/components/storefront/InquiryCartDrawer";
import { FloatingSocialDock } from "@/components/storefront/FloatingSocialDock";

export default function StorefrontPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-ink">
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <BotanicalBridge />
        <AboutSection />
        <CollectionsSection />
        <SupplyChain />
        <CertificationsMarquee />
        <MarketNews />
      </main>
      <Footer />
      <FloatingSocialDock />
      <InquiryCartDrawer />
    </div>
  );
}
