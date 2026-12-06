"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Package,
  Plus,
  Check,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  ArrowUpDown,
  FileText,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { SmoothScroll } from "@/components/storefront/SmoothScroll";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { InquiryCartDrawer } from "@/components/storefront/InquiryCartDrawer";
import { FloatingSocialDock } from "@/components/storefront/FloatingSocialDock";

type SortMode = "featured" | "name-asc" | "collection";
type ViewMode = "grid" | "list";

function CollectionsCatalogContent() {
  const { config, locale, cart, addToCart, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const initialCol = searchParams.get("c") || "all";
  const [selectedCollectionId, setSelectedCollectionId] =
    useState<string>(initialCol);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  useEffect(() => {
    const param = searchParams.get("c");
    if (param) {
      setSelectedCollectionId(param);
    }
  }, [searchParams]);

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
      sorted.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    } else if (sortBy === "collection") {
      sorted.sort((a, b) => a.collectionId.localeCompare(b.collectionId));
    }
    return sorted;
  }, [config.products, selectedCollectionId, query, sortBy]);

  const getColName = (id: string) => {
    const col = config.collections.find((c) => c.id === id);
    if (!col) return "";
    return locale === "vi" ? col.nameVi : col.nameEn;
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F3] text-[#1B2420]">
      <SmoothScroll />
      <Header onFocusSearch={() => searchInputRef.current?.focus()} />

      {/* Full-Width Natural Editorial Banner */}
      <section className="relative overflow-hidden bg-[#15251E] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={
              activeCollection?.imageUrl ||
              config.brand.heroImageUrl ||
              "/images/hero-agri.jpg"
            }
            alt="Collections Banner"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13221B]/90 via-[#13221B]/55 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 font-sans text-xs font-medium text-white/75">
            <Link href="/" className="hover:text-[#DFC4A3]">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#DFC4A3]" strokeWidth={1.75} />
            <span className="text-white">{t.nav.collections}</span>
            {activeCollection && (
              <>
                <ChevronRight
                  className="h-3.5 w-3.5 text-[#DFC4A3]"
                  strokeWidth={1.75}
                />
                <span className="text-[#DFC4A3]">
                  {locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn}
                </span>
              </>
            )}
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-editorial text-3xl font-normal text-white sm:text-5xl lg:text-6xl">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn
                  : t.collections.title}
              </h1>
              <p className="mt-4 max-w-[56ch] font-sans text-sm leading-relaxed text-white/80 sm:text-base">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.descriptionVi
                    : activeCollection.descriptionEn
                  : t.collections.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2.5 font-sans text-xs font-medium">
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-white backdrop-blur-sm">
                {config.collections.length}{" "}
                {locale === "vi" ? "Bộ sưu tập" : "Collections"}
              </span>
              <span className="rounded-full bg-[#1F4334] px-4 py-2 text-white">
                {filteredProducts.length} {t.collections.itemsUnit}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Rounded Filter & Control Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white shadow-sm">
          {/* Top Utility Strip */}
          <div className="flex flex-col gap-3 border-b border-[#EFECE5] bg-[#F8F7F3] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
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
                    ? `Hiển thị ${filteredProducts.length} / ${config.products.length} sản phẩm`
                    : `Showing ${filteredProducts.length} of ${config.products.length} products`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[200px] flex-1 sm:w-64 sm:flex-none">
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
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>

              <div className="flex items-center rounded-lg border border-[#D8D4CA] bg-white px-2.5">
                <ArrowUpDown
                  className="h-3.5 w-3.5 text-[#1F4334]"
                  strokeWidth={1.6}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="bg-transparent py-2 pl-2 pr-2 font-sans text-[13px] font-medium text-[#1B2420] focus:outline-none"
                >
                  <option value="featured">
                    {locale === "vi" ? "Ưu tiên Nổi bật" : "Featured First"}
                  </option>
                  <option value="name-asc">
                    {locale === "vi" ? "Tên sản phẩm A–Z" : "Name A–Z"}
                  </option>
                  <option value="collection">
                    {locale === "vi" ? "Nhóm theo Bộ sưu tập" : "By Collection"}
                  </option>
                </select>
              </div>

              <div className="flex rounded-lg border border-[#D8D4CA] bg-white p-0.5">
                {(
                  [
                    { id: "grid", icon: LayoutGrid, label: "Grid" },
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

          {/* Horizontal Filter Tabs */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto px-4 sm:flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedCollectionId("all")}
              className={`relative shrink-0 px-3.5 py-3.5 font-sans text-[14px] font-medium transition-colors active:scale-[0.97] ${
                selectedCollectionId === "all"
                  ? "text-[#1F4334]"
                  : "text-[#53605A] hover:text-[#1F4334]"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span>{t.collections.allCollections}</span>
                <span className="font-mono text-[11px] text-[#808C86] tabular-data">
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
                  className={`relative shrink-0 px-3.5 py-3.5 font-sans text-[14px] font-medium transition-colors active:scale-[0.97] ${
                    active
                      ? "text-[#1F4334]"
                      : "text-[#53605A] hover:text-[#1F4334]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>{locale === "vi" ? col.nameVi : col.nameEn}</span>
                    <span className="font-mono text-[11px] text-[#808C86] tabular-data">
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
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E2DA] border-l-4 border-l-[#1F4334] bg-white p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#9E6E3F]">
                {locale === "vi" ? "Bộ Sưu Tập đang xem" : "Active Collection"}
              </p>
              <p className="mt-1 font-sans text-sm text-[#53605A]">
                {locale === "vi"
                  ? activeCollection.descriptionVi
                  : activeCollection.descriptionEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1F4334] px-5 py-2.5 font-sans text-[13px] font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.97]"
            >
              <FileText className="h-4 w-4" strokeWidth={1.6} />
              <span>
                {locale === "vi"
                  ? "Báo giá dòng hàng này"
                  : "Quote This Collection"}
              </span>
            </button>
          </div>
        )}

        {/* Soft-Rounded Spaced Product Grid / List */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E5E2DA] bg-white p-16 text-center">
            <p className="text-lg font-semibold text-[#1B2420]">
              {t.collections.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[#53605A]">
              {t.collections.emptySub}
            </p>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "mt-8 flex flex-col gap-5"
            }
          >
            {filteredProducts.map((product) => {
              const isAdded = inCartIds.has(product.id);
              const title =
                locale === "en" && product.nameEn
                  ? product.nameEn
                  : product.name;
              const desc =
                locale === "en" && product.descriptionEn
                  ? product.descriptionEn
                  : product.description;
              const photoCount = 1 + (product.gallery?.length ?? 0);

              return (
                <article
                  key={product.id}
                  className={`group overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-[#BFCFC6] hover:shadow-[0_14px_32px_-14px_rgba(27,36,32,0.16)] ${
                    viewMode === "list"
                      ? "flex flex-col sm:flex-row"
                      : "flex flex-col"
                  }`}
                >
                  {/* 4:3 Image + Slow Hover Zoom + Slide-Up Quick Preview Bar */}
                  <Link
                    href={`/products/${product.id}`}
                    className={`relative block overflow-hidden bg-[#EFECE5] ${
                      viewMode === "list"
                        ? "aspect-[4/3] sm:aspect-auto sm:w-64 sm:shrink-0"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={product.imageUrl || "/images/prod-coconut.jpg"}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[#1B2420]/0 transition-colors duration-300 group-hover:bg-[#1B2420]/20" />
                    {photoCount > 1 && (
                      <span className="absolute right-3 top-3 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1B2420] backdrop-blur-sm">
                        {photoCount} {locale === "vi" ? "ảnh" : "photos"}
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#1B2420]/90 px-4 py-3 text-white opacity-0 backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium">
                        <span className="truncate font-mono text-[11px] text-[#E5E2DA]">
                          MOQ {product.moq}
                          {product.specs?.hsCode
                            ? ` • HS ${product.specs.hsCode}`
                            : ""}
                        </span>
                        <span className="shrink-0 text-[#DFC4A3]">
                          {locale === "vi" ? "Xem nhanh →" : "Preview →"}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate font-sans text-[11px] text-white/80">
                        {product.origin} • {product.packagingSpec}
                      </p>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#9E6E3F]">
                        {getColName(product.collectionId)}
                      </span>
                      {product.specs?.hsCode && (
                        <span className="shrink-0 font-mono text-[11px] text-[#808C86]">
                          HS {product.specs.hsCode}
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-2 block font-sans text-base font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334] sm:text-[17px]"
                    >
                      {title}
                    </Link>

                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#53605A]">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#1F4334]"
                        strokeWidth={1.6}
                      />
                      <span>{product.origin}</span>
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#53605A] sm:text-sm">
                      {desc}
                    </p>

                    <div className="mt-4 divide-y divide-[#EFECE5] border-y border-[#EFECE5] text-xs">
                      <div className="flex items-center justify-between gap-2 py-2">
                        <span className="text-[#808C86]">
                          {t.collections.moq}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#1B2420] tabular-data">
                          {product.moq}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 py-2">
                        <span className="inline-flex shrink-0 items-center gap-1 text-[#808C86]">
                          <Package
                            className="h-3.5 w-3.5 text-[#1F4334]"
                            strokeWidth={1.6}
                          />
                          {t.collections.packaging}
                        </span>
                        <span className="truncate text-right text-[#1B2420]">
                          {product.packagingSpec}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto pt-4">
                      <p className="font-sans text-xs font-medium text-[#1F4334]">
                        {product.priceLabel}
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <Link
                          href={`/products/${product.id}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] px-3 py-2.5 font-sans text-[13px] font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334] active:scale-[0.97]"
                        >
                          <span>{t.collections.viewDetails}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => addToCart(product.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 font-sans text-[13px] font-medium text-white transition-colors active:scale-[0.97] ${
                            isAdded
                              ? "bg-[#9E6E3F]"
                              : "bg-[#1F4334] hover:bg-[#163226]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>{t.collections.added}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>{t.collections.addToCart}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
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
    <Suspense fallback={<div className="min-h-screen bg-[#F8F7F3]" />}>
      <CollectionsCatalogContent />
    </Suspense>
  );
}
