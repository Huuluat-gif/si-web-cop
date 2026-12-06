"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  MapPin,
  Package,
  Scale,
  Droplets,
  CalendarClock,
  Hash,
  Anchor,
  ShoppingBag,
  Check,
  MessageCircle,
  Maximize2,
  X,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { CERTIFICATIONS } from "@/data/defaults";
import { SmoothScroll } from "@/components/storefront/SmoothScroll";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { InquiryCartDrawer } from "@/components/storefront/InquiryCartDrawer";
import { FloatingSocialDock } from "@/components/storefront/FloatingSocialDock";

type DetailTab = "overview" | "specs" | "docs";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = typeof params?.id === "string" ? params.id : "";
  const { config, locale, addToCart, setCartOpen } = useSiteConfig();
  const t = getText(locale);

  const product = useMemo(
    () => config.products.find((p) => p.id === productId) || null,
    [config.products, productId]
  );

  const collection = useMemo(
    () =>
      product
        ? config.collections.find((c) => c.id === product.collectionId) || null
        : null,
    [config.collections, product]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return config.products
      .filter(
        (p) => p.collectionId === product.collectionId && p.id !== product.id
      )
      .slice(0, 3);
  }, [config.products, product]);

  // Build full multi-image gallery (main image + custom gallery images)
  const galleryImages = useMemo(() => {
    if (!product) return [];
    const base = [
      product.imageUrl || "/images/prod-coffee.jpg",
      ...(product.gallery ?? []),
    ];
    // Deduplicate while preserving order
    const unique = Array.from(new Set(base.filter(Boolean)));
    return unique;
  }, [product]);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [qty, setQty] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  // Reset gallery & tab when navigating between related products
  useEffect(() => {
    setActiveImgIdx(0);
    setActiveTab("overview");
    setQty("");
    setJustAdded(false);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-bg text-ink">
        <Header onFocusSearch={() => {}} />
        <main className="mx-auto max-w-3xl px-4 py-40 text-center">
          <h1 className="text-2xl font-bold text-ink">
            {locale === "vi"
              ? "Không tìm thấy sản phẩm"
              : "Product Not Found"}
          </h1>
          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--primary-fg)" }}
          >
            {locale === "vi" ? "← Quay lại Bộ Sưu Tập" : "← Back to Collections"}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const title =
    locale === "en" && product.nameEn ? product.nameEn : product.name;
  const rawDescription =
    locale === "en" && product.descriptionEn
      ? product.descriptionEn
      : product.description;
  const descriptionParagraphs = rawDescription
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const safeImgIdx = Math.min(activeImgIdx, Math.max(0, galleryImages.length - 1));
  const currentImg = galleryImages[safeImgIdx] || "/images/prod-coffee.jpg";

  const handleNext = () =>
    setActiveImgIdx((i) => (i + 1) % galleryImages.length);
  const handlePrev = () =>
    setActiveImgIdx(
      (i) => (i - 1 + galleryImages.length) % galleryImages.length
    );

  const handleAdd = () => {
    addToCart(product.id, qty.trim() || product.moq);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setCartOpen(true);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-bg text-ink">
      <SmoothScroll />
      <Header onFocusSearch={() => {}} />

      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[var(--border-hairline)] bg-[#141413] pt-24 pb-5 text-white/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-accent">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-accent" />
          <Link href="/collections" className="hover:text-accent">
            {t.nav.collections}
          </Link>
          {collection && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-accent" />
              <Link
                href={`/collections?c=${collection.id}`}
                className="hover:text-accent"
              >
                {locale === "vi" ? collection.nameVi : collection.nameEn}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-accent" />
          <span className="truncate text-white">{title}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Sticky Multi-Image Editorial Gallery */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="relative overflow-hidden border border-[var(--border-hairline)] bg-surface">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImg}
                    src={currentImg}
                    alt={title}
                    initial={{ opacity: 0.3, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => setLightboxOpen(true)}
                    className="h-full w-full cursor-zoom-in object-cover"
                  />
                </AnimatePresence>

                {/* Photo Counter & Lightbox Trigger */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="border border-white/25 bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-sm tabular-data">
                    {String(safeImgIdx + 1).padStart(2, "0")} /{" "}
                    {String(galleryImages.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  title="Phóng to ảnh"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Prev / Next Arrows if multiple photos */}
                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip (supports many images seamlessly) */}
              {galleryImages.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-[var(--border-hairline)] bg-bg p-3">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden border transition-all ${
                        idx === safeImgIdx
                          ? "border-accent ring-2 ring-accent/40"
                          : "border-[var(--border-hairline)] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${title} ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: B2B Executive Spec Sheet & Inquiry Controls */}
          <div className="lg:col-span-5">
            <div className="border border-[var(--border-hairline)] bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {collection && (
                  <Link
                    href={`/collections?c=${collection.id}`}
                    className="border border-accent/35 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent"
                  >
                    {locale === "vi" ? collection.nameVi : collection.nameEn}
                  </Link>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {product.origin}
                </span>
              </div>

              <h1 className="font-editorial mt-4 text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
                {title}
              </h1>

              <p className="mt-3 font-mono text-xs font-medium text-[var(--status-organic)]">
                {product.priceLabel}
              </p>

              {/* Key Export Metrics Box */}
              <div className="mt-6 grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] text-xs">
                <div className="bg-bg p-3.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                    <Scale className="h-3.5 w-3.5 text-accent" />
                    {t.collections.moq}
                  </p>
                  <p className="mt-1 font-mono font-bold text-ink tabular-data">
                    {product.moq}
                  </p>
                </div>

                {product.specs?.hsCode && (
                  <div className="bg-bg p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Hash className="h-3.5 w-3.5 text-primary" />
                      {t.collections.modalHsCode}
                    </p>
                    <p className="mt-1 font-mono font-bold text-ink tabular-data">
                      {product.specs.hsCode}
                    </p>
                  </div>
                )}

                {product.specs?.moisture && (
                  <div className="bg-bg p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Droplets className="h-3.5 w-3.5 text-accent" />
                      {t.collections.modalMoisture}
                    </p>
                    <p className="mt-1 font-semibold text-ink">
                      {product.specs.moisture}
                    </p>
                  </div>
                )}

                {product.specs?.shelfLife && (
                  <div className="bg-bg p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <CalendarClock className="h-3.5 w-3.5 text-primary" />
                      {t.collections.modalShelfLife}
                    </p>
                    <p className="mt-1 font-semibold text-ink">
                      {product.specs.shelfLife}
                    </p>
                  </div>
                )}

                {product.specs?.portOfLoading && (
                  <div className="col-span-2 bg-bg p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Anchor className="h-3.5 w-3.5 text-accent" />
                      {t.collections.modalPort}
                    </p>
                    <p className="mt-1 font-semibold text-ink">
                      {product.specs.portOfLoading}
                    </p>
                  </div>
                )}
              </div>

              {/* Packaging Spec */}
              <div className="mt-4 flex items-start gap-2.5 border-l-2 border-accent bg-bg p-3.5 text-xs text-ink">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <span className="font-bold uppercase tracking-wider text-muted">
                    {t.collections.packaging}:{" "}
                  </span>
                  <span>{product.packagingSpec}</span>
                </div>
              </div>

              {/* Order Volume & RFQ Action */}
              <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-ink">
                  {t.collections.modalQtyLabel}
                </label>
                <input
                  type="text"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder={product.moq}
                  className="w-full border border-[var(--border-hairline)] bg-bg px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                />

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex w-full items-center justify-center gap-2 rounded-none bg-[var(--accent-primary)] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} />
                      <span>{t.collections.added}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                      <span>{t.collections.modalAddBtn}</span>
                    </>
                  )}
                </button>

                {config.brand.socials.whatsapp && (
                  <a
                    href={config.brand.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-[var(--border-hairline)] bg-bg py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <MessageCircle className="h-4 w-4 text-accent" />
                    <span>
                      {locale === "vi"
                        ? "Chat WhatsApp nhận báo giá nhanh"
                        : "Quick Quote via WhatsApp"}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* LONG-FORM EDITORIAL DESCRIPTION & EXPORT SPECS TABS */}
        <section className="mt-16 border border-[var(--border-hairline)] bg-surface">
          {/* Tab Header */}
          <div className="flex flex-wrap border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/55">
            {(
              [
                {
                  id: "overview",
                  labelVi: "Mô tả chi tiết sản phẩm",
                  labelEn: "Detailed Overview",
                },
                {
                  id: "specs",
                  labelVi: "Quy cách Đóng gói & Logistics",
                  labelEn: "Packaging & Container Specs",
                },
                {
                  id: "docs",
                  labelVi: "Chứng nhận & Chứng từ Xuất khẩu",
                  labelEn: "Certifications & Export Docs",
                },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {locale === "vi" ? tab.labelVi : tab.labelEn}
                  {active && (
                    <motion.span
                      layoutId="productDetailTabLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Body */}
          <div className="p-6 sm:p-10">
            {activeTab === "overview" && (
              <div className="max-w-3xl space-y-5">
                {descriptionParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-[1.9] text-ink/90 sm:text-base"
                  >
                    {para}
                  </p>
                ))}
                <div className="mt-6 grid gap-3 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
                  {[
                    locale === "vi"
                      ? "Hỗ trợ gửi mẫu thử (Pre-shipment Sample) qua DHL/FedEx"
                      : "Pre-shipment sample dispatch via DHL/FedEx",
                    locale === "vi"
                      ? "Tùy chỉnh bao bì OEM / Private Label theo thương hiệu khách hàng"
                      : "Custom OEM / Private Label packaging & barcoding",
                    locale === "vi"
                      ? "Kiểm định độc lập SGS / Vinacontrol tại cảng xuất theo yêu cầu"
                      : "Independent SGS / Vinacontrol inspection at loading port",
                    locale === "vi"
                      ? "Cung cấp đầy đủ hồ sơ truy xuất nguồn gốc & COA từng lô hàng"
                      : "Full lot traceability & lab COA included per shipment",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="max-w-3xl divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-bg text-sm">
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.origin}
                  </span>
                  <span className="col-span-2 font-semibold text-ink">
                    {product.origin}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.packaging}
                  </span>
                  <span className="col-span-2 text-ink">
                    {product.packagingSpec}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.moq}
                  </span>
                  <span className="col-span-2 font-mono font-semibold text-ink tabular-data">
                    {product.moq}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.modalMoisture}
                  </span>
                  <span className="col-span-2 text-ink">
                    {product.specs?.moisture || "Standard Export Grade"}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.modalShelfLife}
                  </span>
                  <span className="col-span-2 text-ink">
                    {product.specs?.shelfLife || "12 – 24 months"}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-4">
                  <span className="font-semibold text-muted">
                    {t.collections.modalPort}
                  </span>
                  <span className="col-span-2 text-ink">
                    {product.specs?.portOfLoading || "Cat Lai / Hai Phong Port"}
                  </span>
                </div>
              </div>
            )}

            {activeTab === "docs" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {CERTIFICATIONS.slice(0, 4).map((cert) => (
                    <div
                      key={cert.code}
                      className="flex items-center gap-3 border border-[var(--border-hairline)] bg-bg p-3.5"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.name}
                        className="h-11 w-11 shrink-0 object-contain"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-ink">
                          {cert.name}
                        </p>
                        <p className="font-mono text-[10px] text-accent">
                          {cert.code}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-2.5 border-l-2 border-primary bg-bg p-4 text-xs leading-relaxed text-muted sm:text-sm">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {locale === "vi"
                      ? "Bộ chứng từ xuất khẩu tiêu chuẩn bao gồm: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin (Form EUR.1 / D / E), Phytosanitary Certificate, Fumigation Certificate & Lab COA."
                      : "Standard export documentation pack includes: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin (EUR.1 / Form D / E), Phytosanitary Certificate, Fumigation Certificate & Lab COA."}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RELATED PRODUCTS IN SAME COLLECTION */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <div className="flex items-end justify-between border-b border-[var(--border-hairline)] pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                  {locale === "vi" ? "Cùng Bộ Sưu Tập" : "Related Products"}
                </span>
                <h2 className="mt-1.5 text-2xl font-semibold text-ink">
                  {locale === "vi"
                    ? "Sản phẩm khác trong dòng hàng này"
                    : "More from this Collection"}
                </h2>
              </div>
              {collection && (
                <Link
                  href={`/collections?c=${collection.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent"
                >
                  <span>{locale === "vi" ? "Xem tất cả" : "View All"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => {
                const relTitle =
                  locale === "en" && rel.nameEn ? rel.nameEn : rel.name;
                return (
                  <Link
                    key={rel.id}
                    href={`/products/${rel.id}`}
                    className="group flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-surface transition-all hover:-translate-y-1 hover:border-accent"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-ink/5">
                      <img
                        src={rel.imageUrl || "/images/prod-coffee.jpg"}
                        alt={relTitle}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                        {rel.origin}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-ink group-hover:text-accent">
                        {relTitle}
                      </h3>
                      <p className="mt-2 font-mono text-xs text-muted tabular-data">
                        MOQ: {rel.moq}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/60 text-white hover:border-accent hover:bg-accent"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={currentImg}
              alt={title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Bottom Conversion Bar — Flat 1px Swiss Border */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 lg:hidden">
        <button
          type="button"
          onClick={handleAdd}
          className="flex flex-1 items-center justify-center gap-2 rounded-none bg-[var(--accent-primary)] py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
          <span>{justAdded ? t.collections.added : t.collections.addToCart}</span>
        </button>
        {config.brand.socials.whatsapp && (
          <a
            href={config.brand.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-1.5 rounded-none bg-[var(--status-organic)] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      <Footer />
      <FloatingSocialDock />
      <InquiryCartDrawer />
    </div>
  );
}
