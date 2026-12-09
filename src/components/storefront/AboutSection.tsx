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
  Sprout,
  Factory,
  FileCheck2,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const formatNum = (n: number) =>
    decimals > 0
      ? n.toFixed(decimals)
      : Math.round(n).toLocaleString("en-US");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!inView) {
      el.textContent = `${formatNum(0)}${suffix}`;
      return;
    }

    // Respect reduced motion preference
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.textContent = `${formatNum(target)}${suffix}`;
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Smooth exponential ease-out for natural deceleration
      const eased =
        progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * eased;
      el.textContent = `${formatNum(current)}${suffix}`;

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        el.textContent = `${formatNum(target)}${suffix}`;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix, decimals]);

  return (
    <span ref={ref} className="notranslate tabular-data">
      {formatNum(0)}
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

  const pillars = [
    {
      num: "01",
      icon: Sprout,
      titleVi: "Nguồn hàng Trực tiếp từ Vùng trồng",
      titleEn: "Direct Farm & Factory Sourcing",
      descVi:
        "Thu mua trực tiếp tại các hợp tác xã & nhà máy chế biến trọng điểm, cắt giảm trung gian để tối ưu giá FOB/CIF.",
      descEn:
        "Direct contracts with cooperatives and processing plants — eliminating middlemen for competitive FOB/CIF pricing.",
    },
    {
      num: "02",
      icon: ShieldCheck,
      titleVi: "Kiểm định 3 Lớp ISO / HACCP / SGS",
      titleEn: "3-Tier ISO / HACCP / SGS QC",
      descVi:
        "Sàng lọc quang học, kiểm độ ẩm, dư lượng thuốc BVTV & vi sinh theo chuẩn EU/FDA cho từng lô hàng xuất khẩu.",
      descEn:
        "Optical sorting, moisture, pesticide MRL & microbiology lab verification to EU/FDA thresholds for every shipment.",
    },
    {
      num: "03",
      icon: Factory,
      titleVi: "OEM / Private Label & Ghép Container",
      titleEn: "OEM / Private Label & Mixed FCL",
      descVi:
        "Đáp ứng đa dạng từ bao Bulk 25–1000kg đến túi bán lẻ in thương hiệu riêng và ghép nhiều mã hàng trong 1 container.",
      descEn:
        "From 25–1000kg bulk packs to custom retail private-label packaging and multi-SKU container consolidation.",
    },
    {
      num: "04",
      icon: FileCheck2,
      titleVi: "Logistics Biển & Chứng từ 48 Giờ",
      titleEn: "Ocean Freight & 48h Export Docs",
      descVi:
        "Booking trực tiếp hãng tàu lớn, hoàn thiện trọn bộ B/L, C/O Form EUR.1/D/E, Kiểm dịch thực vật và Hun trùng.",
      descEn:
        "Direct tier-1 carrier allocations with complete B/L, EUR.1/D/E C/O, Phytosanitary & Fumigation certificates.",
    },
  ];

  const sourcingZones = [
    {
      region: locale === "vi" ? "Bến Tre & Trà Vinh" : "Ben Tre & Tra Vinh",
      focusVi: "Cơm dừa nạo sấy, Dầu dừa VCO, Bát gáo dừa & Sản phẩm Eco-Friendly",
      focusEn: "Desiccated coconut, VCO, coconut shell bowls & Eco-Friendly goods",
    },
    {
      region: locale === "vi" ? "Tây Bắc & Thanh Hóa" : "Northwest & Thanh Hoa",
      focusVi: "Nhựa cánh kiến trắng (Siam Benzoin), Hạt Sacha Inchi & Thảo mộc",
      focusEn: "Siam Benzoin resin tears, highland Sacha Inchi & botanical herbs",
    },
    {
      region:
        locale === "vi"
          ? "Tây Nguyên & Quảng Nam"
          : "Central Highlands & Quang Nam",
      focusVi: "Hạt & Dầu Sacha Inchi, Bột bời lời (Joss) & Nguyên liệu nhang trầm",
      focusEn: "Sacha Inchi oil/kernels, Joss binder powder & incense raw materials",
    },
    {
      region: locale === "vi" ? "Hà Nội & Bình Dương" : "Hanoi & Binh Duong",
      focusVi: "Làng nghề Mây đan Rattan, Chậu cây & Đồ trang trí nội thất xuất khẩu",
      focusEn: "Artisan handwoven Rattan baskets, planters & minimalist home decor",
    },
    {
      region: locale === "vi" ? "Khánh Hòa & ĐBSCL" : "Khanh Hoa & Mekong Delta",
      focusVi: "Trái cây & Rau củ tươi/IQF/sấy khô, Rong nho & Rong biển xuất khẩu",
      focusEn: "Fresh/IQF/Dried fruits & vegetables, sea grapes & dried seaweed",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#E5E2DA] bg-[#F3F1EB] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART 1: Corporate Story + Natural Rounded Collage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="relative lg:col-span-5">
            <div className="rounded-2xl border border-[#E5E2DA] bg-white p-3 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={about.imageUrl || "/images/prod-sacha-inchi.jpg"}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={about.secondaryImage1 || "/images/prod-coconut.jpg"}
                    alt="Coconut export"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={about.secondaryImage2 || "/images/prod-benzoin.jpg"}
                    alt="Siam Benzoin resin"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
              {locale === "vi" ? about.eyebrowVi : about.eyebrowEn}
            </span>

            <h2 className="font-editorial mt-3 text-3xl font-normal text-[#1B2420] sm:text-5xl">
              {locale === "vi" ? about.titleVi : about.titleEn}
            </h2>

            <p className="mt-5 text-sm leading-[1.85] text-[#53605A] sm:text-base">
              {locale === "vi" ? about.bodyVi : about.bodyEn}
            </p>

            <div className="mt-7 rounded-xl border border-[#E5E2DA] border-l-4 border-l-[#1F4334] bg-white p-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4334]">
                {t.about.missionTitle}
              </p>
              <p className="font-editorial mt-2 text-lg leading-snug text-[#1B2420] sm:text-xl">
                &ldquo;
                {locale === "vi" ? about.missionVi : about.missionEn}
                &rdquo;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#1F4334] px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.75} />
                <span>
                  {locale === "vi"
                    ? "Xem Hồ sơ Năng lực"
                    : "Read Company Profile"}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </button>

              {brand.socials.whatsapp && (
                <a
                  href={brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-6 py-3 font-sans text-sm font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334] active:scale-[0.98]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#1F4334]"
                    strokeWidth={1.75}
                  />
                  <span>WhatsApp Direct</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* PART 2: 4 Core Competitive Pillars */}
        <div className="mt-20 border-t border-[#E5E2DA] pt-14">
          <div className="mb-8">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
              {locale === "vi" ? "Lợi thế cạnh tranh" : "Core Capabilities"}
            </span>
            <h3 className="font-editorial mt-2 text-2xl font-normal text-[#1B2420] sm:text-4xl">
              {locale === "vi"
                ? "Tại sao đối tác quốc tế chọn SI IMPORT & EXPORT"
                : "Why Global Importers Partner With Us"}
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: EDITORIAL_EASE,
                  }}
                  className="flex flex-col rounded-2xl border border-[#E5E2DA] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5D2CB] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F4334]/10 text-[#1F4334]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h4 className="mt-5 text-base font-semibold text-[#1B2420]">
                    {locale === "vi" ? pillar.titleVi : pillar.titleEn}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#53605A] sm:text-sm">
                    {locale === "vi" ? pillar.descVi : pillar.descEn}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PART 3: 5 Strategic Sourcing Zones Nationwide */}
        <div className="mt-14 rounded-2xl border border-[#E5E2DA] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#EFECE5] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-sans text-sm font-semibold text-[#1F4334]">
              <MapPin className="h-4 w-4 text-[#9E6E3F]" strokeWidth={1.75} />
              <span>
                {locale === "vi"
                  ? "Mạng lưới 5 Vùng Nguyên Liệu Trọng Điểm"
                  : "Nationwide 5 Strategic Sourcing Regions"}
              </span>
            </div>
            <span className="font-sans text-xs font-medium text-[#808C86]">
              100% Direct Traceability
            </span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {sourcingZones.map((zone) => (
              <div
                key={zone.region}
                className="border-l-2 border-[#E5E2DA] pl-3.5 transition-colors hover:border-l-[#1F4334]"
              >
                <p className="text-sm font-semibold text-[#1B2420]">
                  {zone.region}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#53605A]">
                  {locale === "vi" ? zone.focusVi : zone.focusEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PART 4: Rolling Number Counters */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
                {t.about.statsEyebrow}
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-normal text-[#1B2420] sm:text-4xl">
                {t.about.statsTitle}
              </h3>
            </div>
            <span className="font-mono text-xs text-[#808C86]">
              {brand.taxOrLicense}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {about.stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group rounded-2xl border border-[#E5E2DA] bg-white p-6 transition-all duration-300 hover:border-[#C5D2CB] hover:shadow-sm sm:p-7"
              >
                <div className="font-editorial text-4xl font-normal text-[#1F4334] sm:text-5xl">
                  <RollingCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </div>

                <div className="mt-4 h-[2px] w-10 rounded-full bg-[#9E6E3F]/60 transition-all duration-300 ease-editorial group-hover:w-16 group-hover:bg-[#1F4334]" />

                <p className="mt-3 font-sans text-xs font-medium text-[#53605A] sm:text-sm">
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
        eyebrow={
          locale === "vi"
            ? "Hồ sơ Năng lực Doanh nghiệp"
            : "Corporate Profile"
        }
        title={brand.name}
      >
        <div className="space-y-6">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E5E2DA]">
            <img
              src={brand.heroImageUrl || "/images/hero-agri.jpg"}
              alt={brand.name}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm leading-[1.85] text-[#53605A]">
            {locale === "vi" ? about.bodyVi : about.bodyEn}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5E2DA] bg-[#F8F7F3] p-4">
              <Ship className="h-5 w-5 text-[#1F4334]" strokeWidth={1.6} />
              <p className="mt-2.5 text-sm font-semibold text-[#1B2420]">
                {locale === "vi"
                  ? "Container Ghép & Nguyên Chuyến"
                  : "Consolidated & Full FCL"}
              </p>
              <p className="mt-1.5 text-xs text-[#53605A]">
                {locale === "vi"
                  ? "Hỗ trợ ghép nhiều mã SKU trong 1 container 20ft/40ft giúp tối ưu chi phí nhập khẩu."
                  : "Multi-SKU 20ft/40ft FCL consolidation to minimize landed freight cost."}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E2DA] bg-[#F8F7F3] p-4">
              <ShieldCheck
                className="h-5 w-5 text-[#1F4334]"
                strokeWidth={1.6}
              />
              <p className="mt-2.5 text-sm font-semibold text-[#1B2420]">
                {locale === "vi"
                  ? "OEM / Private Label Trọn Gói"
                  : "Turnkey OEM / Private Label"}
              </p>
              <p className="mt-1.5 text-xs text-[#53605A]">
                {locale === "vi"
                  ? "Thiết kế bao bì, khắc laser logo, in nhãn dinh dưỡng chuẩn EU/FDA/Nhật Bản."
                  : "Custom retail pouches, laser logo engraving & compliant export labeling."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E2DA] pt-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#1F4334]">
              <CheckCircle2
                className="h-4 w-4 text-[#9E6E3F]"
                strokeWidth={1.6}
              />
              <span>{brand.taxOrLicense}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setCartOpen(true);
              }}
              className="rounded-lg bg-[#1F4334] px-5 py-2.5 font-sans text-xs font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98]"
            >
              {locale === "vi"
                ? "Gửi Yêu Cầu Hợp Tác (RFQ)"
                : "Request Partnership Quote"}
            </button>
          </div>
        </div>
      </DeepDiveDrawer>
    </section>
  );
}
