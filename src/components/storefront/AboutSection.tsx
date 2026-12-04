"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  BookOpen,
  CheckCircle2,
  MapPin,
  Ship,
  ShieldCheck,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

function RollingCounter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1750;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setVal(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-data">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const { about, brand } = config;
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!config.sections.about) return null;

  const sourcingZones = [
    {
      region: "Bến Tre & Trà Vinh",
      focusVi: "Cơm dừa nạo sấy, Dầu dừa VCO, Mụn dừa Low-EC & Bát gáo dừa",
      focusEn: "Desiccated coconut, VCO, Low-EC coco peat & coconut bowls",
    },
    {
      region: "Tây Nguyên (Đắk Lắk, Gia Lai)",
      focusVi: "Cà phê nhân Robusta EUDR, Hồ tiêu đen ASTA & Gỗ cà phê thú cưng",
      focusEn: "EUDR Robusta coffee, ASTA black pepper & coffee wood pet chews",
    },
    {
      region: "Bình Phước & Tây Ninh",
      focusVi: "Hạt điều W320 chuẩn AFI, Tinh bột sắn hữu cơ & Viên nén bã mía",
      focusEn: "AFI W320 cashews, organic tapioca starch & bagasse pellets",
    },
    {
      region: "Yên Bái & Lạng Sơn",
      focusVi: "Quế điếu Cassia, Hoa hồi 8 cánh & Tinh dầu tự nhiên xuất khẩu",
      focusEn: "Cassia cinnamon quills, star anise & natural essential oils",
    },
    {
      region: "Khánh Hòa & ĐBSCL",
      focusVi: "Gạo thơm ST25, Trái cây sấy dẻo, Rong nho tách nước & Thủy sản khô",
      focusEn: "ST25 jasmine rice, soft-dried fruits, sea grapes & dried seafood",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Editorial Company Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 18% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden border border-[var(--border-hairline)] bg-bg p-3">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={about.imageUrl || "/images/prod-coffee.jpg"}
                  alt={brand.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 border-b-2 border-r-2 border-accent" />
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span>{brand.shortName}</span>
              <span>EST. VIETNAM</span>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-accent" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  {locale === "vi" ? about.eyebrowVi : about.eyebrowEn}
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-4xl">
                {locale === "vi" ? about.titleVi : about.titleEn}
              </h2>

              <p className="mt-6 text-base leading-[1.85] text-muted">
                {locale === "vi" ? about.bodyVi : about.bodyEn}
              </p>

              <div className="mt-8 border-l-2 border-accent bg-bg p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  {t.about.missionTitle}
                </p>
                <p className="mt-2 font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
                  &ldquo;
                  {locale === "vi" ? about.missionVi : about.missionEn}
                  &rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setDrawerOpen(true)}
                  className="btn-shimmer group inline-flex items-center gap-2.5 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: "var(--primary-fg)" }}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {locale === "vi"
                      ? "Xem thêm Hồ sơ Năng lực"
                      : "Read Full Company Profile"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>

                {brand.socials.whatsapp && (
                  <a
                    href={brand.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-bg px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <MessageCircle className="h-4 w-4 text-accent" />
                    <span>WhatsApp Direct</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Architectural Rolling Number Counters Band */}
        <div className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                {t.about.statsEyebrow}
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t.about.statsTitle}
              </h3>
            </div>
            <span className="font-mono text-xs text-muted tabular-data">
              {brand.taxOrLicense}
            </span>
          </div>

          <div className="grid grid-cols-2 border border-[var(--border-hairline)] bg-bg lg:grid-cols-4">
            {about.stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ backgroundColor: "rgb(var(--card-rgb))" }}
                className="group relative border-b border-r border-[var(--border-hairline)] p-6 transition-colors sm:p-8 [&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0 lg:border-b-0"
              >
                <span className="font-mono text-[11px] font-semibold text-muted/70 tabular-data">
                  0{idx + 1}
                </span>

                <div className="mt-3 text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                  <RollingCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.25 + idx * 0.1 }}
                  className="mt-4 h-[2px] w-12 origin-left bg-accent transition-all duration-300 group-hover:w-20"
                />

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:text-[13px]">
                  {locale === "vi" ? stat.labelVi : stat.labelEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Deep-Dive Company Profile Drawer */}
      <DeepDiveDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        eyebrow={locale === "vi" ? "Hồ sơ Năng lực Doanh nghiệp" : "Corporate Profile"}
        title={brand.name}
      >
        <div className="space-y-6">
          <div className="aspect-[16/9] overflow-hidden border border-[var(--border-hairline)]">
            <img
              src={brand.heroImageUrl || "/images/hero-agri.jpg"}
              alt={brand.name}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm leading-[1.85] text-muted">
            {locale === "vi" ? about.bodyVi : about.bodyEn}
          </p>

          <div className="border-l-2 border-accent bg-bg p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {t.about.missionTitle}
            </p>
            <p className="mt-1.5 font-serif text-lg italic text-ink">
              &ldquo;{locale === "vi" ? about.missionVi : about.missionEn}&rdquo;
            </p>
          </div>

          {/* 5 Strategic Sourcing Regions */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-ink">
              <MapPin className="h-4 w-4 text-accent" />
              <span>
                {locale === "vi"
                  ? "Mạng lưới 5 Vùng Nguyên Liệu Trọng Điểm"
                  : "5 Strategic Vietnamese Sourcing Zones"}
              </span>
            </h4>
            <div className="mt-3 divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-bg">
              {sourcingZones.map((z) => (
                <div key={z.region} className="p-4">
                  <p className="text-sm font-bold text-primary">{z.region}</p>
                  <p className="mt-1 text-xs text-muted">
                    {locale === "vi" ? z.focusVi : z.focusEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key B2B Guarantees */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-[var(--border-hairline)] bg-bg p-4">
              <Ship className="h-5 w-5 text-accent" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-ink">
                {locale === "vi" ? "Container Ghép & Nguyên Chuyến" : "Consolidated & Full FCL"}
              </p>
              <p className="mt-1 text-xs text-muted">
                {locale === "vi"
                  ? "Hỗ trợ ghép nhiều mã SKU trong 1 container 20ft/40ft giúp tối ưu chi phí nhập khẩu."
                  : "Multi-SKU 20ft/40ft FCL consolidation to minimize landed freight cost."}
              </p>
            </div>
            <div className="border border-[var(--border-hairline)] bg-bg p-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-ink">
                {locale === "vi" ? "OEM / Private Label Trọn Gói" : "Turnkey OEM / Private Label"}
              </p>
              <p className="mt-1 text-xs text-muted">
                {locale === "vi"
                  ? "Thiết kế bao bì, khắc laser logo, in nhãn dinh dưỡng chuẩn EU/FDA/Nhật Bản."
                  : "Custom retail pouches, laser logo engraving & compliant export labeling."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>{brand.taxOrLicense}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setCartOpen(true);
              }}
              className="btn-shimmer bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: "var(--accent-fg)" }}
            >
              {locale === "vi" ? "Gửi Yêu Cầu Hợp Tác (RFQ)" : "Request Partnership Quote"}
            </button>
          </div>
        </div>
      </DeepDiveDrawer>
    </section>
  );
}
