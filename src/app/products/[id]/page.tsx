"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  MapPin,
  ShoppingBag,
  Check,
  MessageCircle,
  Maximize2,
  X,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Package,
  Award,
  Scan,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { CERTIFICATIONS } from "@/data/defaults";
import { SmoothScroll } from "@/components/storefront/SmoothScroll";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { InquiryCartDrawer } from "@/components/storefront/InquiryCartDrawer";
import { FloatingSocialDock } from "@/components/storefront/FloatingSocialDock";
import { ProductCard } from "@/components/storefront/ProductCard";
import {
  SafeImage,
  getCollectionFallbackImage,
} from "@/components/shared/SafeImage";

type DetailTab = "specs" | "logistics" | "certs";
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = typeof params?.id === "string" ? params.id : "";
  const { config, locale, cart, addToCart, setCartOpen } = useSiteConfig();
  const inCartIds = useMemo(
    () => new Set(cart.map((item) => item.productId)),
    [cart]
  );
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
    const sameCol = config.products.filter(
      (p) => p.collectionId === product.collectionId && p.id !== product.id
    );
    return sameCol.slice(0, 4);
  }, [config.products, product]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const base = [
      product.imageUrl || getCollectionFallbackImage(product.collectionId),
      ...(product.gallery ?? []),
    ];
    return Array.from(new Set(base.filter(Boolean)));
  }, [product]);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [containMode, setContainMode] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>("specs");
  const [qty, setQty] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActiveImgIdx(0);
    setSlideDir(1);
    setContainMode(false);
    setActiveTab("specs");
    setQty("");
    setJustAdded(false);
  }, [productId]);

  // Keyboard arrow navigation for gallery & lightbox
  useEffect(() => {
    if (galleryImages.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setSlideDir(1);
        setActiveImgIdx((i) => (i + 1) % galleryImages.length);
      } else if (e.key === "ArrowLeft") {
        setSlideDir(-1);
        setActiveImgIdx(
          (i) => (i - 1 + galleryImages.length) % galleryImages.length
        );
      } else if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryImages.length]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F7F3] text-[#1B2420]">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-32 text-center">
          <h1 className="font-editorial text-3xl text-[#1B2420]">
            {locale === "vi" ? "Không tìm thấy sản phẩm" : "Product Not Found"}
          </h1>
          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1F4334] px-6 py-3 font-sans text-[14px] font-medium text-[#FFFFFF] hover:bg-[#163226]"
          >
            {locale === "vi" ? "← Quay lại Bộ Sưu Tập" : "← Back to Catalog"}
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
  const shortSummary = descriptionParagraphs[0] || rawDescription;

  const safeImgIdx = Math.min(
    activeImgIdx,
    Math.max(0, galleryImages.length - 1)
  );
  const currentImg =
    galleryImages[safeImgIdx] ||
    getCollectionFallbackImage(product.collectionId);

  const handleNext = () => {
    setSlideDir(1);
    setActiveImgIdx((i) => (i + 1) % galleryImages.length);
  };
  const handlePrev = () => {
    setSlideDir(-1);
    setActiveImgIdx(
      (i) => (i - 1 + galleryImages.length) % galleryImages.length
    );
  };
  const handleSelectThumb = (idx: number) => {
    if (idx === safeImgIdx) return;
    setSlideDir(idx > safeImgIdx ? 1 : -1);
    setActiveImgIdx(idx);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0.85,
      scale: 1.03,
    }),
    center: {
      x: "0%",
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-30%" : "30%",
      opacity: 0.25,
      scale: 0.98,
    }),
  };

  const handleAdd = () => {
    addToCart(product.id, qty.trim() || product.moq);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setCartOpen(true);
    }, 300);
  };

  const handleRequestSample = () => {
    addToCart(
      product.id,
      locale === "vi"
        ? "Mẫu thử xuất khẩu (Pre-shipment Sample)"
        : "Pre-shipment Export Sample"
    );
    setCartOpen(true);
  };

  const specRows = [
    {
      label: locale === "vi" ? "Xuất xứ / Vùng trồng" : "Origin / Sourcing Zone",
      value: product.origin,
    },
    {
      label: locale === "vi" ? "Mã HS Code xuất khẩu" : "Export HS Code",
      value: product.specs?.hsCode || "Available on Invoice",
    },
    {
      label: locale === "vi" ? "Độ ẩm tiêu chuẩn" : "Moisture Content",
      value: product.specs?.moisture || "Max 12.0% – 13.5%",
    },
    {
      label: locale === "vi" ? "Tạp chất tối đa" : "Admixture / Foreign Matter",
      value: "Max 0.5% (Export Clean)",
    },
    {
      label: locale === "vi" ? "Hạn sử dụng" : "Shelf Life",
      value: product.specs?.shelfLife || "18 – 24 months",
    },
    {
      label: locale === "vi" ? "Quy cách đóng gói" : "Packaging Options",
      value: product.packagingSpec,
    },
    {
      label: locale === "vi" ? "Đơn hàng tối thiểu (MOQ)" : "Minimum Order (MOQ)",
      value: product.moq,
    },
    {
      label: locale === "vi" ? "Cảng xếp hàng" : "Port of Loading",
      value: product.specs?.portOfLoading || "Cat Lai / Hai Phong Port, Vietnam",
    },
    {
      label: locale === "vi" ? "Điều kiện giao hàng" : "Supported Incoterms",
      value: "FOB / CIF / CFR / DDP",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F3] pb-20 text-[#1B2420] lg:pb-0">
      <SmoothScroll />
      <Header />

      {/* 1. Top Breadcrumb Bar — compact single-line scroll on mobile */}
      <div className="border-b border-[#E5E2DA] bg-[#F8F7F3]">
        <nav className="no-scrollbar mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-3.5 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#53605A] sm:px-6 sm:py-4 sm:text-[11px] lg:px-8">
          <Link href="/collections" className="shrink-0 transition-colors hover:text-[#1B2420]">
            {locale === "vi" ? "DANH MỤC" : "CATALOG"}
          </Link>
          <span className="shrink-0 text-[#808C86]">/</span>
          {collection && (
            <>
              <Link
                href={`/collections?c=${collection.id}`}
                className="shrink-0 transition-colors hover:text-[#1B2420]"
              >
                {locale === "vi" ? collection.nameVi : collection.nameEn}
              </Link>
              <span className="shrink-0 text-[#808C86]">/</span>
            </>
          )}
          <span className="truncate text-[#1B2420]">{title}</span>
        </nav>
      </div>

      {/* 2. Split Editorial Hero Layout (Desktop 2-Column) */}
      <main className="mx-auto max-w-7xl px-3.5 py-5 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid items-start gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Sticky Visual Gallery (Warm Ivory Studio Backdrop — crisp for PNGs too!) */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="group relative overflow-hidden rounded-2xl border border-[#E5E2DA] bg-[#F6F4EE] shadow-[0_12px_32px_-20px_rgba(27,36,32,0.18)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F4EE]">
                <AnimatePresence initial={false} custom={slideDir}>
                  <motion.div
                    key={safeImgIdx}
                    custom={slideDir}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { duration: 0.42, ease: EDITORIAL_EASE },
                      opacity: { duration: 0.3, ease: "easeOut" },
                      scale: { duration: 0.42, ease: EDITORIAL_EASE },
                    }}
                    drag={galleryImages.length > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -45 || info.velocity.x < -280) {
                        handleNext();
                      } else if (info.offset.x > 45 || info.velocity.x > 280) {
                        handlePrev();
                      }
                    }}
                    className="absolute inset-0 cursor-zoom-in will-change-transform"
                  >
                    <SafeImage
                      src={currentImg}
                      collectionId={product.collectionId}
                      priority
                      alt={title}
                      draggable={false}
                      onClick={() => setLightboxOpen(true)}
                      className={`h-full w-full select-none transition-transform duration-700 ease-out ${
                        containMode
                          ? "object-contain p-3 sm:p-4"
                          : "object-cover group-hover:scale-[1.03]"
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                {galleryImages.length > 1 && (
                  <span className="swiss-label pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-[#E5E2DA] bg-white/92 px-2.5 py-1 text-[10px] text-[#1B2420] shadow-sm backdrop-blur-sm">
                    {String(safeImgIdx + 1).padStart(2, "0")} /{" "}
                    {String(galleryImages.length).padStart(2, "0")}
                  </span>
                )}

                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setContainMode((v) => !v)}
                    title={
                      containMode
                        ? locale === "vi"
                          ? "Phóng đầy khung ảnh"
                          : "Fill frame"
                        : locale === "vi"
                        ? "Xem trọn toàn bộ ảnh (không cắt)"
                        : "Fit full image"
                    }
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm backdrop-blur-sm transition-colors active:scale-[0.95] ${
                      containMode
                        ? "border-[#1F4334] bg-[#1F4334] text-white"
                        : "border-[#E5E2DA] bg-white/92 text-[#1B2420] hover:border-[#1F4334] hover:text-[#1F4334]"
                    }`}
                  >
                    <Scan className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    title={locale === "vi" ? "Phóng to ảnh" : "Expand image"}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E2DA] bg-white/92 text-[#1B2420] shadow-sm backdrop-blur-sm transition-colors hover:border-[#1F4334] hover:bg-[#1F4334] hover:text-white active:scale-[0.95]"
                  >
                    <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-[#E5E2DA] bg-[#FFFFFF]/90 text-[#1B2420] transition-colors hover:border-[#1B2420] hover:bg-[#1B2420] hover:text-[#FFFFFF] active:scale-[0.94]"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-[#E5E2DA] bg-[#FFFFFF]/90 text-[#1B2420] transition-colors hover:border-[#1B2420] hover:bg-[#1B2420] hover:text-[#FFFFFF] active:scale-[0.94]"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Crisp Horizontal aspect-[4/3] Thumbnails with Sliding Active Frame */}
            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-2.5">
                {galleryImages.map((imgUrl, idx) => {
                  const isActive = idx === safeImgIdx;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => handleSelectThumb(idx)}
                      className={`relative aspect-[4/3] overflow-hidden rounded-xl border bg-[#F6F4EE] transition-opacity duration-300 active:scale-[0.97] ${
                        isActive
                          ? "border-transparent opacity-100"
                          : "border-[#E5E2DA] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        collectionId={product.collectionId}
                        alt={`${title} ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="activeThumbFrame"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#1F4334]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Product Identity & RFQ Action Panel */}
          <div className="lg:col-span-6">
            {/* Eyebrow Metadata Row: Origin + HS Code + Deep Moss Status Dot */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#53605A] tabular-data">
              <span className="inline-flex items-center gap-1.5 text-[#1B2420]">
                <MapPin className="h-3.5 w-3.5 text-[#1F4334]" strokeWidth={1.5} />
                {product.origin}
              </span>
              {product.specs?.hsCode && (
                <>
                  <span className="text-[#808C86]">/</span>
                  <span>HS {product.specs.hsCode}</span>
                </>
              )}
              <span className="text-[#808C86]">/</span>
              <span className="inline-flex items-center gap-1.5 text-[#1F4334]">
                <span className="h-2 w-2 rounded-full bg-[#1F4334]" />
                {locale === "vi" ? "SẴN HÀNG XUẤT KHẨU" : "READY FOR EXPORT"}
              </span>
            </div>

            {/* Product Title (H1) — Newsreader (Mobile-scaled) */}
            <h1 className="font-editorial mt-4 text-3xl font-normal tracking-[-0.02em] leading-[1.12] text-[#1B2420] sm:text-5xl sm:tracking-[-0.025em] sm:leading-[1.08]">
              {title}
            </h1>

            {/* Commercial Summary — Inter 15–16px */}
            <p className="mt-5 font-sans text-[15px] leading-relaxed text-[#53605A] sm:text-[16px]">
              {shortSummary}
            </p>

            {/* Key Trade Metrics Strip — Clean Rounded Cards (2-col mobile, 3-col desktop) */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-3 sm:gap-3">
              <div className="rounded-xl border border-[#E5E2DA] bg-white p-3.5 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#808C86] sm:text-[11px]">
                  {t.collections.moq}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-[#1B2420] tabular-data sm:mt-1.5 sm:text-[13px]">
                  {product.moq}
                </p>
              </div>
              <div className="rounded-xl border border-[#E5E2DA] bg-white p-3.5 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#808C86] sm:text-[11px]">
                  {locale === "vi" ? "Cảng xuất" : "Port of Loading"}
                </p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-[#1B2420] sm:mt-1.5 sm:text-[13px]">
                  {product.specs?.portOfLoading || "Cat Lai, HCMC"}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#E5E2DA] bg-white p-3.5 sm:col-span-1 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#808C86] sm:text-[11px]">
                  {t.collections.packaging}
                </p>
                <p className="mt-1 line-clamp-2 font-mono text-[11.5px] font-medium text-[#1B2420] sm:mt-1.5 sm:text-[12px]">
                  {product.packagingSpec}
                </p>
              </div>
            </div>

            {/* Pricing Indicator */}
            <div className="mt-5 flex items-center justify-between border-y border-[#E5E2DA] py-3">
              <span className="font-sans text-[13px] text-[#53605A]">
                {locale === "vi" ? "Điều kiện báo giá" : "Commercial Term"}
              </span>
              <span className="font-mono text-[13px] font-medium text-[#1F4334] tabular-data">
                {product.priceLabel}
              </span>
            </div>

            {/* Primary Action Area */}
            <div className="mt-6 space-y-3">
              <div>
                <label className="swiss-label mb-1.5 block text-[#53605A]">
                  {t.collections.modalQtyLabel}
                </label>
                <input
                  type="text"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder={product.moq}
                  className="w-full rounded-xl border border-[#E5E2DA] bg-[#FFFFFF] px-4 py-3 font-sans text-[14px] text-[#1B2420] placeholder:text-[#808C86] focus:border-[#1F4334] focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4334] px-5 py-3.5 font-sans text-[14px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#163226] active:scale-[0.97]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} />
                      <span>{t.collections.added}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                      <span>
                        {locale === "vi"
                          ? "Thêm vào Giỏ Báo Giá"
                          : "Add to Inquiry Cart"}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRequestSample}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1B2420] bg-[#FFFFFF] px-5 py-3.5 font-sans text-[14px] font-medium text-[#1B2420] transition-colors hover:bg-[#1B2420] hover:text-[#FFFFFF] active:scale-[0.97]"
                >
                  <Package className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {locale === "vi" ? "Yêu cầu Mẫu thử" : "Request Sample"}
                  </span>
                </button>
              </div>

              {config.brand.socials.whatsapp && (
                <a
                  href={config.brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E2DA] bg-[#EFECE5]/60 py-2.5 font-sans text-[13px] font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#1F4334]"
                    strokeWidth={1.5}
                  />
                  <span>
                    {locale === "vi"
                      ? "Chat WhatsApp trực tiếp với bộ phận Xuất khẩu"
                      : "Direct Export Desk on WhatsApp"}
                  </span>
                </a>
              )}
            </div>

            {/* 4A. Minimal Bordered Quality Certifications Strip */}
            <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-xl border border-[#E5E2DA] bg-white sm:grid-cols-4">
              {CERTIFICATIONS.slice(0, 4).map((cert) => (
                <div
                  key={cert.code}
                  className="flex items-center gap-2 border-b border-r border-[#EFECE5] px-3 py-2.5"
                >
                  <Award
                    className="h-3.5 w-3.5 shrink-0 text-[#1F4334]"
                    strokeWidth={1.5}
                  />
                  <span className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#1B2420]">
                    {cert.name.split(":")[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Technical Specifications & Export Data (Swiss Grid Table + layoutId Tabs) */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="mt-12 overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white shadow-sm sm:mt-16 lg:mt-24"
        >
          {/* Tabs with sliding #1F4334 layoutId underline */}
          <div className="no-scrollbar flex flex-nowrap overflow-x-auto border-b border-[#E5E2DA] bg-[#EFECE5] px-4">
            {(
              [
                {
                  id: "specs",
                  labelVi: "Thông số Kỹ thuật & Mô tả",
                  labelEn: "Specifications & Overview",
                },
                {
                  id: "logistics",
                  labelVi: "Đóng gói & Vận tải Container",
                  labelEn: "Packaging & Logistics",
                },
                {
                  id: "certs",
                  labelVi: "Chứng nhận & Chứng từ",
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
                  className={`relative shrink-0 px-5 py-4 font-sans text-[14px] font-medium transition-colors ${
                    active
                      ? "text-[#1B2420]"
                      : "text-[#53605A] hover:text-[#1B2420]"
                  }`}
                >
                  {locale === "vi" ? tab.labelVi : tab.labelEn}
                  {active && (
                    <motion.span
                      layoutId="pdpTabUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1F4334]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="p-6 sm:p-10">
            {activeTab === "specs" && (
              <div className="grid gap-10 lg:grid-cols-12">
                {/* Flat 2-Column Exposed 1px Swiss Spec Table */}
                <div className="lg:col-span-6">
                  <h2 className="swiss-label mb-4 text-[#1F4334]">
                    {locale === "vi"
                      ? "Bảng Thông Số Xuất Khẩu"
                      : "Technical Export Data"}
                  </h2>
                  <div className="divide-y divide-[#E5E2DA] border border-[#E5E2DA] bg-[#FFFFFF]">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col gap-1 px-4 py-3 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3"
                      >
                        <span className="font-sans text-[12px] text-[#53605A] sm:col-span-5 sm:text-[13px]">
                          {row.label}
                        </span>
                        <span className="font-mono text-[13px] font-medium text-[#1B2420] tabular-data sm:col-span-7 sm:text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Long-Form Commercial Description */}
                <div className="lg:col-span-6">
                  <h2 className="swiss-label mb-4 text-[#1F4334]">
                    {locale === "vi"
                      ? "Mô Tả Chi Tiết Sản Phẩm"
                      : "Product Narrative & Quality Profile"}
                  </h2>
                  <div className="space-y-4">
                    {descriptionParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-[15px] leading-[1.85] text-[#53605A]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "logistics" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="divide-y divide-[#E5E2DA] border border-[#E5E2DA] bg-[#FFFFFF]">
                  <div className="flex flex-col gap-1 px-4 py-3 sm:grid sm:grid-cols-12 sm:gap-3">
                    <span className="font-sans text-[12px] text-[#53605A] sm:col-span-5 sm:text-[13px]">
                      {locale === "vi" ? "Đóng gói Bulk / OEM" : "Bulk & OEM Packing"}
                    </span>
                    <span className="font-mono text-[13px] text-[#1B2420] sm:col-span-7 sm:text-right">
                      {product.packagingSpec}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 px-4 py-3 sm:grid sm:grid-cols-12 sm:gap-3">
                    <span className="font-sans text-[12px] text-[#53605A] sm:col-span-5 sm:text-[13px]">
                      {locale === "vi" ? "Tải trọng Container 20ft / 40ft" : "20ft / 40ft Container Load"}
                    </span>
                    <span className="font-mono text-[13px] text-[#1B2420] tabular-data sm:col-span-7 sm:text-right">
                      16 – 24 MT (20ft) / 26 – 28 MT (40ft HC)
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 px-4 py-3 sm:grid sm:grid-cols-12 sm:gap-3">
                    <span className="font-sans text-[12px] text-[#53605A] sm:col-span-5 sm:text-[13px]">
                      {locale === "vi" ? "Thời gian giao hàng" : "Standard Lead Time"}
                    </span>
                    <span className="font-mono text-[13px] text-[#1B2420] tabular-data sm:col-span-7 sm:text-right">
                      10 – 15 days post-deposit
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    locale === "vi"
                      ? "Hỗ trợ gửi mẫu thử (Pre-shipment Sample) qua DHL/FedEx trong 3–5 ngày."
                      : "Express pre-shipment samples dispatched via DHL/FedEx in 3–5 business days.",
                    locale === "vi"
                      ? "Hỗ trợ đóng pallet ISPM-15 hun trùng nhiệt và túi hút ẩm chống ngưng tụ container."
                      : "ISPM-15 heat-treated pallets and container desiccant poles against moisture.",
                    locale === "vi"
                      ? "Nhận gia công OEM / Private Label in ấn bao bì và mã vạch theo yêu cầu thị trường đích."
                      : "Full OEM / Private Label retail pouch printing and destination barcoding.",
                  ].map((note, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 border border-[#E5E2DA] bg-[#F8F7F3] p-4 font-sans text-[14px] text-[#1B2420]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4334]"
                        strokeWidth={1.5}
                      />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "certs" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {CERTIFICATIONS.slice(0, 4).map((cert) => (
                    <div
                      key={cert.code}
                      className="flex items-center gap-3 rounded-xl border border-[#E5E2DA] bg-[#F8F7F3] p-4"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.name}
                        className="h-12 w-12 shrink-0 object-contain"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-sans text-xs font-medium text-[#1B2420]">
                          {cert.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#1F4334] tabular-data">
                          {cert.code}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-3 border-l-2 border-[#1F4334] bg-[#F8F7F3] p-4 font-sans text-sm leading-relaxed text-[#53605A]">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4334]"
                    strokeWidth={1.5}
                  />
                  <span>
                    {locale === "vi"
                      ? "Bộ chứng từ xuất khẩu chuẩn gồm: Commercial Invoice, Packing List, Bill of Lading, C/O (Form EUR.1 / D / E), Phytosanitary Certificate, Fumigation Certificate & SGS Lab COA."
                      : "Standard export dossier includes: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin (EUR.1 / Form D / E), Phytosanitary Certificate, Fumigation Certificate & SGS Lab COA."}
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* 4B. Related Products — Spaced Cards + Hover Spec Preview */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="mt-20"
          >
            <div className="flex items-end justify-between border-b border-[#E5E2DA] pb-6">
              <div>
                <span className="swiss-label text-[#1F4334]">
                  {locale === "vi" ? "Cùng Bộ Sưu Tập" : "Related Commodities"}
                </span>
                <h2 className="font-editorial mt-2 text-2xl font-normal text-[#1B2420] sm:text-4xl">
                  {locale === "vi"
                    ? "Sản phẩm khác trong dòng hàng này"
                    : "More from this Collection"}
                </h2>
              </div>
              {collection && (
                <Link
                  href={`/collections?c=${collection.id}`}
                  className="swiss-label inline-flex items-center gap-1.5 text-[#1B2420] hover:text-[#1F4334]"
                >
                  <span>{locale === "vi" ? "Xem tất cả" : "View All"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  collectionName={
                    collection
                      ? locale === "vi"
                        ? collection.nameVi
                        : collection.nameEn
                      : undefined
                  }
                  locale={locale}
                  isAdded={inCartIds.has(rel.id)}
                  onAdd={addToCart}
                  compact
                />
              ))}
            </div>
          </motion.section>
        )}
      </main>

      {/* Fullscreen Lightbox Modal with Prev/Next Navigation & Clean Studio Backing */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141C18]/92 p-3 backdrop-blur-sm sm:p-6"
          >
            {galleryImages.length > 1 && (
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-xs text-white sm:left-6 sm:top-6">
                {String(safeImgIdx + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-[#1B2420]/90 text-white hover:border-[#DFC4A3] hover:bg-[#1F4334] sm:right-6 sm:top-6 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-[#1F4334] sm:left-6 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-[#1F4334] sm:right-6 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85dvh] max-w-[92vw] overflow-hidden rounded-2xl border border-white/15 bg-[#F6F4EE] shadow-2xl"
            >
              <img
                src={currentImg}
                alt={title}
                onError={(e) => {
                  const fb = getCollectionFallbackImage(product.collectionId);
                  if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
                }}
                className="max-h-[85dvh] max-w-[92vw] object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Bottom Conversion Bar with iPhone safe-area padding */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#E5E2DA] bg-white/95 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(27,36,32,0.16)] backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-sans text-[13px] font-semibold text-white transition-colors active:scale-[0.97] ${
            justAdded ? "bg-[#9E6E3F]" : "bg-[#1F4334] hover:bg-[#163226]"
          }`}
        >
          {justAdded ? (
            <Check className="h-4 w-4" strokeWidth={2} />
          ) : (
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
          )}
          <span>{justAdded ? t.collections.added : t.collections.addToCart}</span>
        </button>
        {config.brand.socials.whatsapp && (
          <a
            href={config.brand.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#1F4334] bg-[#F8F7F3] px-4 font-sans text-[13px] font-semibold text-[#1F4334] active:scale-[0.97]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      <Footer />
      <div className="hidden lg:block">
        <FloatingSocialDock />
      </div>
      <InquiryCartDrawer />
    </div>
  );
}
