"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)] bg-[#141413] text-[#FAF9F6]"
    >
      {/* Full-bleed Hero with Restrained Editorial Scrim */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
          alt={config.brand.name}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/80 via-[#141413]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/25 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[var(--accent-primary)]" />
            <span className="swiss-label text-[#FAF9F6]/85">
              00 / {config.brand.name}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-editorial mt-6 text-4xl font-normal text-[#FAF9F6] sm:text-6xl lg:text-[68px]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-2xl border-l border-[var(--accent-primary)] pl-5 text-sm font-normal leading-relaxed text-[#FAF9F6]/85 sm:text-base"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/collections"
              className="group inline-flex items-center gap-3 rounded-none bg-[var(--accent-primary)] px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-3 rounded-none border border-[#FAF9F6]/40 bg-[#141413]/35 px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#141413] active:scale-[0.98]"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Swiss Metadata Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#141413]/65">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="swiss-label flex items-center gap-5 text-[#FAF9F6]/70">
            <span>GLOBALG.A.P</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline">ISO 22000</span>
            <span className="hidden md:inline">/</span>
            <span className="hidden md:inline">EUDR TRACEABLE</span>
          </div>

          <a
            href="#featured"
            className="swiss-label inline-flex items-center gap-2 text-[#FAF9F6]/85 transition-colors hover:text-[var(--accent-primary)]"
          >
            <span>{t.hero.scrollLabel}</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
