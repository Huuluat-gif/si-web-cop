"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

export function Hero() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);

  const headline =
    locale === "vi" ? config.brand.heroHeadlineVi : config.brand.heroHeadlineEn;
  const subtitle =
    locale === "vi" ? config.brand.heroSubtitleVi : config.brand.heroSubtitleEn;

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#111512] text-white"
    >
      {/* Clean GPU-friendly static full-bleed editorial image (zero scroll jank) */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
          alt={config.brand.name}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-[#111512]/90" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-4"
          >
            <span className="h-[1px] w-10 bg-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-accent sm:text-xs">
              {config.brand.name}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-5xl lg:text-[60px]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl border-l-2 border-accent pl-5 text-sm font-light leading-relaxed text-white/85 sm:text-base lg:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/collections"
              className="btn-shimmer group inline-flex items-center gap-3 bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] shadow-lg transition-transform active:scale-[0.98]"
              style={{ color: "var(--accent-fg)" }}
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-3 border border-white/40 bg-black/25 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:bg-black/45 active:scale-[0.98]"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Bar */}
      <div className="relative z-10 border-t border-white/15 bg-black/45">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-white/70">
            <span>GlobalG.A.P</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">ISO 22000</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">EUDR Traceable</span>
          </div>

          <a
            href="#featured"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-accent"
          >
            <span>{t.hero.scrollLabel}</span>
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
