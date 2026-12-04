"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

export function Hero() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const headline =
    locale === "vi" ? config.brand.heroHeadlineVi : config.brand.heroHeadlineEn;
  const subtitle =
    locale === "vi" ? config.brand.heroSubtitleVi : config.brand.heroSubtitleEn;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0D1310] text-white"
    >
      {/* Full-Bleed Architectural Parallax Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
          alt={config.brand.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0D1310]/95" />
      </motion.div>

      {/* Subtle Architectural Hairline Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-white/10" />

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-16 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl">
          {/* Eyebrow Line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="h-[1px] w-12 bg-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-accent sm:text-xs">
              {config.brand.name}
            </span>
          </motion.div>

          {/* Architectural Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-5xl lg:text-[62px]"
          >
            {headline}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-7 max-w-2xl border-l-2 border-accent/70 pl-5 text-sm font-light leading-relaxed text-white/80 sm:text-base lg:text-lg"
          >
            {subtitle}
          </motion.p>

          {/* Sharp Architectural CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#collections"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer group inline-flex items-center gap-3 bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] shadow-xl transition-all"
              style={{ color: "var(--accent-fg)" }}
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-3 border border-white/35 bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-white/15"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>{t.hero.ctaSecondary}</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Architectural Bar */}
      <div className="relative z-10 border-t border-white/15 bg-black/30 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-white/65">
            <span>GlobalG.A.P</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">ISO 22000</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">EUDR Traceable</span>
          </div>

          <a
            href="#featured"
            className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-accent"
          >
            <span>{t.hero.scrollLabel}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
