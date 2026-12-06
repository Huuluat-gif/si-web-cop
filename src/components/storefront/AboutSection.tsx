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
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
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
        "Sàng lọc quang học, kiểm độ ẩm, dư lượng thuốc BVTV & vi sinh theo chuẩn EU/FDA kèm tọa độ truy xuất EUDR.",
      descEn:
        "Optical sorting, moisture, pesticide MRL & microbiology lab verification with EUDR polygon traceability.",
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
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART 1: Executive Corporate Story + Dual-Photo Collage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="relative lg:col-span-5">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3">
              <div className="aspect-[4/3] overflow-hidden border border-[var(--border-hairline)]">
                <img
                  src={about.imageUrl || "/images/prod-coffee.jpg"}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] overflow-hidden border border-[var(--border-hairline)]">
                  <img
                    src="/images/prod-coconut.jpg"
                    alt="Coconut export"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden border border-[var(--border-hairline)]">
                  <img
                    src="/images/prod-pepper.jpg"
                    alt="Spices QC"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="swiss-label mt-3 flex items-center justify-between text-[var(--ink-muted)]">
              <span>{brand.name}</span>
              <span className="text-[var(--accent-primary)]">VIETNAM</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="swiss-label text-[var(--accent-primary)]">
              02 / {locale === "vi" ? about.eyebrowVi : about.eyebrowEn}
            </span>

            <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-5xl">
              {locale === "vi" ? about.titleVi : about.titleEn}
            </h2>

            <p className="mt-6 text-sm leading-[1.85] text-[var(--ink-secondary)] sm:text-base">
              {locale === "vi" ? about.bodyVi : about.bodyEn}
            </p>

            <div className="mt-7 border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent-primary)] bg-[var(--bg-card)] p-6">
              <p className="swiss-label text-[var(--status-organic)]">
                {t.about.missionTitle}
              </p>
              <p className="font-editorial mt-2.5 text-xl italic leading-snug text-[var(--ink-primary)] sm:text-2xl">
                &ldquo;
                {locale === "vi" ? about.missionVi : about.missionEn}
                &rdquo;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-none bg-[var(--status-organic)] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--ink-primary)] active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {locale === "vi"
                    ? "Xem thêm Hồ sơ Năng lực"
                    : "Read Full Company Profile"}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>

              {brand.socials.whatsapp && (
                <a
                  href={brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.98]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                  <span>WhatsApp Direct</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* PART 2: 4 Core Competitive Pillars */}
        <div className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8">
            <span className="swiss-label text-[var(--accent-primary)]">
              {locale === "vi" ? "02.1 / Lợi thế cạnh tranh" : "02.1 / Core Capabilities"}
            </span>
            <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)] sm:text-4xl">
              {locale === "vi"
                ? "Tại sao đối tác quốc tế chọn SI IMPORT & EXPORT"
                : "Why Global Importers Partner With Us"}
            </h3>
          </div>

          <div className="grid border-l border-t border-[var(--border-hairline)] bg-[var(--bg-card)] sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="flex flex-col border-b border-r border-[var(--border-hairline)] p-6 transition-colors hover:bg-[var(--bg-canvas)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--status-organic)]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="swiss-label text-[var(--accent-primary)]">
                      {pillar.num}
                    </span>
                  </div>
                  <h4 className="mt-5 text-base font-medium text-[var(--ink-primary)]">
                    {locale === "vi" ? pillar.titleVi : pillar.titleEn}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {locale === "vi" ? pillar.descVi : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* PART 3: 5 Strategic Sourcing Zones Nationwide */}
        <div className="mt-14 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center">
            <div className="swiss-label flex items-center gap-2 text-[var(--status-organic)]">
              <MapPin
                className="h-4 w-4 text-[var(--accent-primary)]"
                strokeWidth={1.5}
              />
              <span>
                {locale === "vi"
                  ? "02.2 / Mạng lưới 5 Vùng Nguyên Liệu Trọng Điểm"
                  : "02.2 / Nationwide 5 Strategic Sourcing Regions"}
              </span>
            </div>
            <span className="swiss-label text-[var(--ink-muted)]">
              100% Direct Traceability
            </span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {sourcingZones.map((zone, idx) => (
              <div
                key={zone.region}
                className="border-l border-[var(--border-hairline)] pl-3.5 transition-colors hover:border-l-[var(--accent-primary)]"
              >
                <p className="swiss-label text-[var(--ink-muted)]">
                  ZONE 0{idx + 1}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                  {zone.region}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {locale === "vi" ? zone.focusVi : zone.focusEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PART 4: Swiss Tabular Rolling Number Counters */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="swiss-label text-[var(--accent-primary)]">
                02.3 / {t.about.statsEyebrow}
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)] sm:text-4xl">
                {t.about.statsTitle}
              </h3>
            </div>
            <span className="swiss-label text-[var(--ink-muted)]">
              {brand.taxOrLicense}
            </span>
          </div>

          <div className="grid grid-cols-2 border-l border-t border-[var(--border-hairline)] bg-[var(--bg-card)] lg:grid-cols-4">
            {about.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="group border-b border-r border-[var(--border-hairline)] p-6 transition-colors hover:bg-[var(--bg-canvas)] sm:p-8"
              >
                <span className="swiss-label text-[var(--ink-muted)]">
                  0{idx + 1}
                </span>

                <div className="font-editorial mt-3 text-4xl font-normal text-[var(--status-organic)] sm:text-5xl">
                  <RollingCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </div>

                <div className="mt-4 h-[1px] w-12 bg-[var(--accent-primary)] transition-all duration-300 ease-editorial group-hover:w-20" />

                <p className="swiss-label mt-3 text-[var(--ink-secondary)]">
                  {locale === "vi" ? stat.labelVi : stat.labelEn}
                </p>
              </div>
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
          <div className="aspect-[16/9] overflow-hidden border border-[var(--border-hairline)]">
            <img
              src={brand.heroImageUrl || "/images/hero-agri.jpg"}
              alt={brand.name}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm leading-[1.85] text-[var(--ink-secondary)]">
            {locale === "vi" ? about.bodyVi : about.bodyEn}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <Ship
                className="h-5 w-5 text-[var(--accent-primary)]"
                strokeWidth={1.5}
              />
              <p className="swiss-label mt-2.5 text-[var(--ink-primary)]">
                {locale === "vi"
                  ? "Container Ghép & Nguyên Chuyến"
                  : "Consolidated & Full FCL"}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                {locale === "vi"
                  ? "Hỗ trợ ghép nhiều mã SKU trong 1 container 20ft/40ft giúp tối ưu chi phí nhập khẩu."
                  : "Multi-SKU 20ft/40ft FCL consolidation to minimize landed freight cost."}
              </p>
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <ShieldCheck
                className="h-5 w-5 text-[var(--status-organic)]"
                strokeWidth={1.5}
              />
              <p className="swiss-label mt-2.5 text-[var(--ink-primary)]">
                {locale === "vi"
                  ? "OEM / Private Label Trọn Gói"
                  : "Turnkey OEM / Private Label"}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                {locale === "vi"
                  ? "Thiết kế bao bì, khắc laser logo, in nhãn dinh dưỡng chuẩn EU/FDA/Nhật Bản."
                  : "Custom retail pouches, laser logo engraving & compliant export labeling."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <div className="swiss-label flex items-center gap-2 text-[var(--status-organic)]">
              <CheckCircle2
                className="h-4 w-4 text-[var(--accent-primary)]"
                strokeWidth={1.5}
              />
              <span>{brand.taxOrLicense}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setCartOpen(true);
              }}
              className="rounded-none bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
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
