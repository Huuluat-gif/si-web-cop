"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  ArrowUpDown,
  FileText,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { SmoothScroll } from "@/components/storefront/SmoothScroll";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { InquiryCartDrawer } from "@/components/storefront/InquiryCartDrawer";
import { FloatingSocialDock } from "@/components/storefront/FloatingSocialDock";
import { ProductCard } from "@/components/storefront/ProductCard";
import { SafeImage } from "@/components/shared/SafeImage";

type SortMode = "manual" | "featured" | "name-asc" | "collection";
type ViewMode = "grid" | "list";

const PAGE_SIZE = 24;

function CollectionsCatalogContent() {
  const { config, locale, cart, addToCart, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const initialCol = searchParams.get("c") || "all";
  const [selectedCollectionId, setSelectedCollectionId] =
    useState<string>(initialCol);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("manual");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const param = searchParams.get("c");
    if (param) {
      setSelectedCollectionId(param);
    }
  }, [searchParams]);

  // Reset pagination whenever filters/search/sort change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCollectionId, query, sortBy]);

  const inCartIds = useMemo(
    () => new Set(cart.map((item) => item.productId)),
    [cart]
  );

  const productCountByCollection = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of config.products) {
      map[p.collectionId] = (map[p.collectionId] || 0) + 1;
    }
    return map;
  }, [config.products]);

  const activeCollection = useMemo(
    () => config.collections.find((c) => c.id === selectedCollectionId) || null,
    [config.collections, selectedCollectionId]
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = config.products.filter((p) => {
      const matchesCol =
        selectedCollectionId === "all" ||
        p.collectionId === selectedCollectionId;
      if (!matchesCol) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
        p.origin.toLowerCase().includes(q) ||
        p.packagingSpec.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === "featured") {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => {
        const na = locale === "en" && a.nameEn ? a.nameEn : a.name;
        const nb = locale === "en" && b.nameEn ? b.nameEn : b.name;
        return na.localeCompare(nb);
      });
    } else if (sortBy === "collection") {
      sorted.sort((a, b) => a.collectionId.localeCompare(b.collectionId));
    }
    return sorted;
  }, [config.products, selectedCollectionId, query, sortBy, locale]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );
  const remainingCount = Math.max(0, filteredProducts.length - visibleCount);

  const getColName = (id: string) => {
    const col = config.collections.find((c) => c.id === id);
    if (!col) return "";
    return locale === "vi" ? col.nameVi : col.nameEn;
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F3] text-[#1B2420]">
      <SmoothScroll />
      <Header onFocusSearch={() => searchInputRef.current?.focus()} />

      {/* Compact, Crisp Editorial Banner */}
      <section className="relative overflow-hidden bg-[#15251E] py-9 text-white sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0">
          <SafeImage
            src={
              activeCollection?.imageUrl ||
              config.brand.heroImageUrl ||
              "/images/hero-agri.jpg"
            }
            fallbackSrc="/images/hero-agri.jpg"
            priority
            alt="Collections Banner"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13221B]/92 via-[#13221B]/60 to-[#13221B]/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <nav className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap font-sans text-[11px] font-medium text-white/75 sm:text-xs">
            <Link href="/" className="hover:text-[#DFC4A3]">
              {t.nav.home}
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 text-[#DFC4A3]"
              strokeWidth={1.75}
            />
            <button
              type="button"
              onClick={() => setSelectedCollectionId("all")}
              className="text-white hover:text-[#DFC4A3]"
            >
              {t.nav.collections}
            </button>
            {activeCollection && (
              <>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-[#DFC4A3]"
                  strokeWidth={1.75}
                />
                <span className="truncate text-[#DFC4A3]">
                  {locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn}
                </span>
              </>
            )}
          </nav>

          <div className="mt-3.5 flex flex-col justify-between gap-4 sm:mt-5 sm:gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-editorial text-2xl font-normal text-white sm:text-5xl lg:text-6xl">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn
                  : t.collections.title}
              </h1>
              <p className="mt-2.5 max-w-[56ch] font-sans text-xs leading-relaxed text-white/80 sm:mt-4 sm:text-base">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.descriptionVi
                    : activeCollection.descriptionEn
                  : t.collections.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 font-sans text-[11px] font-medium sm:gap-2.5 sm:text-xs">
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm sm:px-4 sm:py-2">
                {config.collections.length}{" "}
                {locale === "vi" ? "Bộ sưu tập" : "Collections"}
              </span>
              <span className="rounded-full bg-[#1F4334] px-3 py-1.5 text-white sm:px-4 sm:py-2">
                {filteredProducts.length} {t.collections.itemsUnit}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main className="mx-auto max-w-7xl px-3.5 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        {/* Filter & Control Card */}
        <div className="overflow-hidden rounded-xl border border-[#E5E2DA] bg-white shadow-sm sm:rounded-2xl">
          {/* Top Utility Strip */}
          <div className="flex flex-col gap-3 border-b border-[#EFECE5] bg-[#F8F7F3] p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F4334]/10 text-[#1F4334]">
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-sans text-sm font-semibold text-[#1B2420]">
                  {locale === "vi"
                    ? "Bộ Lọc & Tìm Kiếm Sản Phẩm"
                    : "Product Filter & Search"}
                </p>
                <p className="font-sans text-xs text-[#53605A]">
                  {locale === "vi"
                    ? `Hiển thị ${visibleProducts.length} / ${filteredProducts.length} sản phẩm`
                    : `Showing ${visibleProducts.length} of ${filteredProducts.length} products`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#808C86]"
                  strokeWidth={1.6}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.collections.searchPlaceholder}
                  className="w-full rounded-lg border border-[#D8D4CA] bg-white py-2 pl-9 pr-8 font-sans text-[13px] text-[#1B2420] placeholder:text-[#808C86] focus:border-[#1F4334] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#808C86] hover:text-[#1F4334]"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>

              <div className="flex items-center rounded-lg border border-[#D8D4CA] bg-white px-2 sm:px-2.5">
                <ArrowUpDown
                  className="h-3.5 w-3.5 shrink-0 text-[#1F4334]"
                  strokeWidth={1.6}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="bg-transparent py-2 pl-1.5 pr-1 font-sans text-xs font-medium text-[#1B2420] focus:outline-none sm:text-[13px]"
                >
                  <option value="manual">
                    {locale === "vi" ? "Mặc định" : "Default"}
                  </option>
                  <option value="featured">
                    {locale === "vi" ? "Nổi bật" : "Featured"}
                  </option>
                  <option value="name-asc">
                    {locale === "vi" ? "Tên A–Z" : "Name A–Z"}
                  </option>
                  <option value="collection">
                    {locale === "vi" ? "Bộ sưu tập" : "Collection"}
                  </option>
                </select>
              </div>

              <div className="flex rounded-lg border border-[#D8D4CA] bg-white p-0.5">
                {(
                  [
                    { id: "grid", icon: LayoutGrid, label: "Grid (2/4 cols)" },
                    { id: "list", icon: List, label: "List" },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon;
                  const active = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      title={mode.label}
                      aria-label={mode.label}
                      className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        active
                          ? "bg-[#1F4334] text-white"
                          : "text-[#808C86] hover:text-[#1B2420]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable Pill/Tab Bar */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto px-2.5 sm:flex-wrap sm:px-4">
            <button
              type="button"
              onClick={() => setSelectedCollectionId("all")}
              className={`relative shrink-0 px-3 py-3 font-sans text-[12.5px] font-medium transition-colors active:scale-[0.97] sm:px-3.5 sm:py-3.5 sm:text-[14px] ${
                selectedCollectionId === "all"
                  ? "text-[#1F4334]"
                  : "text-[#53605A] hover:text-[#1F4334]"
              }`}
            >
              <span className="inline-flex items-center gap-1">
                <span>{t.collections.allCollections}</span>
                <span className="font-mono text-[10.5px] text-[#808C86] tabular-data sm:text-[11px]">
                  ({config.products.length})
                </span>
              </span>
              {selectedCollectionId === "all" && (
                <motion.span
                  layoutId="catalogActiveBar"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-[#1F4334]"
                />
              )}
            </button>

            {config.collections.map((col) => {
              const active = selectedCollectionId === col.id;
              const count = productCountByCollection[col.id] || 0;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedCollectionId(col.id)}
                  className={`relative shrink-0 px-3 py-3 font-sans text-[12.5px] font-medium transition-colors active:scale-[0.97] sm:px-3.5 sm:py-3.5 sm:text-[14px] ${
                    active
                      ? "text-[#1F4334]"
                      : "text-[#53605A] hover:text-[#1F4334]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <span>{locale === "vi" ? col.nameVi : col.nameEn}</span>
                    <span className="font-mono text-[10.5px] text-[#808C86] tabular-data sm:text-[11px]">
                      ({count})
                    </span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="catalogActiveBar"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-[#1F4334]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Collection CTA Strip */}
        {activeCollection && (
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#E5E2DA] border-l-4 border-l-[#1F4334] bg-white p-4 sm:mt-6 sm:flex-row sm:items-center sm:rounded-2xl sm:p-5">
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E6E3F] sm:text-xs">
                {locale === "vi" ? "Bộ Sưu Tập đang xem" : "Active Collection"}
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#53605A] sm:text-sm">
                {locale === "vi"
                  ? activeCollection.descriptionVi
                  : activeCollection.descriptionEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#1F4334] px-4 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-[13px]"
            >
              <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.6} />
              <span>
                {locale === "vi"
                  ? "Báo giá dòng hàng này"
                  : "Quote This Collection"}
              </span>
            </button>
          </div>
        )}

        {/* Mobile item count line */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#53605A] sm:hidden">
          <span>
            {locale === "vi"
              ? `Hiển thị ${visibleProducts.length} / ${filteredProducts.length} sản phẩm`
              : `Showing ${visibleProducts.length} of ${filteredProducts.length} products`}
          </span>
          {(query || selectedCollectionId !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCollectionId("all");
              }}
              className="font-medium text-[#1F4334] underline underline-offset-2"
            >
              {locale === "vi" ? "Xóa lọc" : "Reset"}
            </button>
          )}
        </div>

        {/* Responsive 2-Col Mobile / 3-Col Tablet / 4-Col Desktop Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E5E2DA] bg-white p-12 text-center sm:p-16">
            <p className="text-base font-semibold text-[#1B2420] sm:text-lg">
              {t.collections.emptyTitle}
            </p>
            <p className="mt-2 text-xs text-[#53605A] sm:text-sm">
              {t.collections.emptySub}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCollectionId("all");
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#1F4334] px-4 py-2 text-xs font-medium text-white hover:bg-[#163226]"
            >
              {locale === "vi" ? "Xem tất cả sản phẩm" : "Show all products"}
            </button>
          </div>
        ) : (
          <>
            <div
              className={
                viewMode === "grid"
                  ? "mt-4 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
                  : "mt-4 flex flex-col gap-3 sm:mt-7 sm:gap-4"
              }
            >
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  collectionName={getColName(product.collectionId)}
                  locale={locale}
                  isAdded={inCartIds.has(product.id)}
                  onAdd={addToCart}
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Lightweight Progressive Load-More (keeps mobile rendering super fast!) */}
            {remainingCount > 0 && (
              <div className="mt-8 flex flex-col items-center gap-2 sm:mt-10">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1F4334] bg-white px-6 py-3 font-sans text-xs font-semibold text-[#1F4334] transition-colors hover:bg-[#1F4334] hover:text-white active:scale-[0.98] sm:text-sm"
                >
                  <span>
                    {locale === "vi"
                      ? `Xem thêm ${Math.min(PAGE_SIZE, remainingCount)} sản phẩm (còn ${remainingCount})`
                      : `Load ${Math.min(PAGE_SIZE, remainingCount)} more products (${remainingCount} left)`}
                  </span>
                  <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="font-sans text-[11px] font-medium text-[#53605A] underline underline-offset-2 hover:text-[#1F4334]"
                >
                  {locale === "vi"
                    ? `Hiển thị toàn bộ ${filteredProducts.length} sản phẩm`
                    : `Show all ${filteredProducts.length} products`}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
      <FloatingSocialDock />
      <InquiryCartDrawer />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F7F3] px-4 py-20 text-center font-mono text-xs text-[#53605A]">
          Loading catalog...
        </div>
      }
    >
      <CollectionsCatalogContent />
    </Suspense>
  );
}
