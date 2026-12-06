"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle GPU-accelerated scroll-linked depth parallax on hero cover
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const headline =
    locale === "vi" ? config.brand.heroHeadlineVi : config.brand.heroHeadlineEn;
  const subtitle =
    locale === "vi" ? config.brand.heroSubtitleVi : config.brand.heroSubtitleEn;

  const eyebrowText =
    locale === "vi"
      ? "SI IMPORT & EXPORT — VIỆT NAM"
      : "SI IMPORT & EXPORT — VIETNAM";

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[calc(100vh-72px)] w-full flex-col justify-between overflow-hidden bg-[#15251E] text-white"
    >
      {/* Full-Bleed Edge-to-Edge Cover Photo + Subtle Depth Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={config.brand.heroImageUrl || "/images/hero-agri.jpg"}
          alt={config.brand.name}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#13221B]/85 via-[#13221B]/50 to-[#13221B]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13221B]/70 via-transparent to-transparent" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-20 will-change-transform sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC4A3]"
          >
            {eyebrowText}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-editorial mt-4 text-3xl font-normal tracking-[-0.02em] leading-[1.14] text-white sm:mt-5 sm:text-5xl sm:leading-[1.08] lg:text-[64px]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-[56ch] font-sans text-sm font-normal leading-relaxed text-white/85 sm:text-base"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <Link
              href="/collections"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#1F4334] px-7 py-3.5 font-sans text-[14px] font-medium text-white shadow-sm transition-colors hover:bg-[#285643] active:scale-[0.98] sm:w-auto"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/40 bg-white/10 px-7 py-3.5 font-sans text-[14px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#1B2420] active:scale-[0.98] sm:w-auto"
            >
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Clean Metadata Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#13221B]/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-medium text-white/80">
            <span>GlobalG.A.P</span>
            <span className="text-white/35">•</span>
            <span>ISO 22000</span>
            <span className="hidden text-white/35 sm:inline">•</span>
            <span className="hidden sm:inline">HACCP &amp; FDA Registered</span>
          </div>

          <a
            href="#featured"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-white/85 transition-colors hover:text-[#DFC4A3]"
          >
            <span>{t.hero.scrollLabel}</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
}
