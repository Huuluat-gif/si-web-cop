"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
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
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART 1: Executive Corporate Story + Dual-Photo Collage */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div className="border border-[var(--border-hairline)] bg-bg p-3">
              <div className="aspect-[4/4] overflow-hidden">
                <img
                  src={about.imageUrl || "/images/prod-coffee.jpg"}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="aspect-[16/10] overflow-hidden border border-[var(--border-hairline)]">
                  <img
                    src="/images/prod-coconut.jpg"
                    alt="Coconut export"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden border border-[var(--border-hairline)]">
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

            <div className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <span>{brand.name}</span>
              <span className="font-mono text-accent">VIETNAM</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {locale === "vi" ? about.eyebrowVi : about.eyebrowEn}
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "vi" ? about.titleVi : about.titleEn}
            </h2>

            <p className="mt-5 text-sm leading-[1.85] text-muted sm:text-base">
              {locale === "vi" ? about.bodyVi : about.bodyEn}
            </p>

            <div className="mt-6 border-l-2 border-accent bg-bg p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                {t.about.missionTitle}
              </p>
              <p className="mt-2 font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
                &ldquo;
                {locale === "vi" ? about.missionVi : about.missionEn}
                &rdquo;
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="btn-shimmer group inline-flex items-center gap-2.5 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-transform active:scale-95"
                style={{ color: "var(--primary-fg)" }}
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {locale === "vi"
                    ? "Xem thêm Hồ sơ Năng lực"
                    : "Read Full Company Profile"}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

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
          </div>
        </div>

        {/* PART 2: 4 Core Competitive Pillars */}
        <div className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                {locale === "vi" ? "Lợi thế cạnh tranh" : "Core Capabilities"}
              </span>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {locale === "vi"
                  ? "Tại sao đối tác quốc tế chọn SI IMPORT & EXPORT"
                  : "Why Global Importers Partner With Us"}
              </h3>
            </div>
          </div>

          <div className="grid border border-[var(--border-hairline)] bg-bg sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="flex flex-col border-b border-r border-[var(--border-hairline)] p-6 transition-colors hover:bg-surface sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-surface text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-accent tabular-data">
                      {pillar.num}
                    </span>
                  </div>
                  <h4 className="mt-5 text-base font-bold text-ink">
                    {locale === "vi" ? pillar.titleVi : pillar.titleEn}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {locale === "vi" ? pillar.descVi : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* PART 3: 5 Strategic Sourcing Zones Nationwide */}
        <div className="mt-14 border border-[var(--border-hairline)] bg-bg p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <MapPin className="h-4 w-4 text-accent" />
              <span>
                {locale === "vi"
                  ? "Mạng lưới 5 Vùng Nguyên Liệu Trọng Điểm Toàn Quốc"
                  : "Nationwide 5 Strategic Sourcing Regions"}
              </span>
            </div>
            <span className="font-mono text-[11px] text-muted">
              100% Direct Traceability
            </span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {sourcingZones.map((zone, idx) => (
              <div
                key={zone.region}
                className="border-l-2 border-accent/60 pl-3.5"
              >
                <p className="font-mono text-[10px] font-bold text-muted">
                  ZONE 0{idx + 1}
                </p>
                <p className="mt-0.5 text-sm font-bold text-ink">
                  {zone.region}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {locale === "vi" ? zone.focusVi : zone.focusEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PART 4: Architectural Rolling Number Counters Band */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                {t.about.statsEyebrow}
              </span>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t.about.statsTitle}
              </h3>
            </div>
            <span className="font-mono text-xs text-muted tabular-data">
              {brand.taxOrLicense}
            </span>
          </div>

          <div className="grid grid-cols-2 border border-[var(--border-hairline)] bg-bg lg:grid-cols-4">
            {about.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="group border-b border-r border-[var(--border-hairline)] p-6 transition-colors hover:bg-surface sm:p-8 [&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0 lg:border-b-0"
              >
                <span className="font-mono text-[11px] font-semibold text-muted/70 tabular-data">
                  0{idx + 1}
                </span>

                <div className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-5xl">
                  <RollingCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </div>

                <div className="mt-4 h-[2px] w-12 bg-accent transition-all duration-300 group-hover:w-20" />

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:text-[13px]">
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

          <p className="text-sm leading-[1.85] text-muted">
            {locale === "vi" ? about.bodyVi : about.bodyEn}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-[var(--border-hairline)] bg-bg p-4">
              <Ship className="h-5 w-5 text-accent" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-ink">
                {locale === "vi"
                  ? "Container Ghép & Nguyên Chuyến"
                  : "Consolidated & Full FCL"}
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
                {locale === "vi"
                  ? "OEM / Private Label Trọn Gói"
                  : "Turnkey OEM / Private Label"}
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
