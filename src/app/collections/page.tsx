"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  Package,
  Plus,
  Check,
  Layers,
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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SmoothScroll />
      <Header onFocusSearch={() => searchInputRef.current?.focus()} />

      {/* Restrained Editorial Page Banner */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[#141413] pt-28 pb-14 text-[#FAF9F6] sm:pt-36 sm:pb-20">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/85 via-[#141413]/55 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="swiss-label flex flex-wrap items-center gap-2 text-[#FAF9F6]/70">
            <Link href="/" className="hover:text-[var(--accent-primary)]">
              {t.nav.home}
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              strokeWidth={1.5}
            />
            <span className="text-[#FAF9F6]">{t.nav.collections}</span>
            {activeCollection && (
              <>
                <ChevronRight
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <span className="text-[var(--accent-primary)]">
                  {locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn}
                </span>
              </>
            )}
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-editorial text-4xl font-normal text-[#FAF9F6] sm:text-5xl lg:text-6xl">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn
                  : t.collections.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/80 sm:text-base">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.descriptionVi
                    : activeCollection.descriptionEn
                  : t.collections.subtitle}
              </p>
            </div>

            <div className="swiss-label flex items-center gap-3">
              <span className="border border-white/25 bg-[#141413]/60 px-4 py-2 text-[#FAF9F6]">
                {config.collections.length}{" "}
                {locale === "vi" ? "Bộ sưu tập" : "Collections"}
              </span>
              <span className="border border-[var(--accent-primary)] bg-[var(--accent-primary)]/20 px-4 py-2 text-[#FAF9F6]">
                {filteredProducts.length} {t.collections.itemsUnit}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        {/* Flat 1px Hairline Control Bar */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)]">
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--accent-primary)]">
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <p className="swiss-label text-[var(--ink-primary)]">
                  {locale === "vi"
                    ? "Bộ Lọc & Công Cụ Sản Phẩm"
                    : "Product Filter & Control Bar"}
                </p>
                <p className="font-mono text-[11px] text-[var(--ink-secondary)] tabular-data">
                  {locale === "vi"
                    ? `Hiển thị ${filteredProducts.length} / ${config.products.length} sản phẩm`
                    : `Showing ${filteredProducts.length} of ${config.products.length} products`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[200px] flex-1 sm:w-64 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                  strokeWidth={1.5}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.collections.searchPlaceholder}
                  className="w-full rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] py-2 pl-10 pr-8 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--accent-primary)]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex items-center border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5">
                <ArrowUpDown
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="bg-transparent py-2 pl-2 pr-2 font-mono text-[11px] font-medium text-[var(--ink-primary)] focus:outline-none"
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

              <div className="flex border border-[var(--border-hairline)] bg-[var(--bg-card)] p-0.5">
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
                      className={`flex h-8 w-8 items-center justify-center rounded-none transition-colors ${
                        active
                          ? "bg-[var(--status-organic)] text-[#FAF9F6]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Horizontal swipe on mobile, wrapped on desktop */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto p-3.5 sm:flex-wrap sm:p-4">
            <button
              type="button"
              onClick={() => setSelectedCollectionId("all")}
              className={`shrink-0 rounded-none border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors active:scale-[0.98] ${
                selectedCollectionId === "all"
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[#FAF9F6]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                {t.collections.allCollections} ({config.products.length})
              </span>
            </button>

            {config.collections.map((col) => {
              const active = selectedCollectionId === col.id;
              const count = productCountByCollection[col.id] || 0;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedCollectionId(col.id)}
                  className={`shrink-0 rounded-none border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors active:scale-[0.98] ${
                    active
                      ? "border-[var(--status-organic)] bg-[var(--status-organic)] text-[#FAF9F6]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>{locale === "vi" ? col.nameVi : col.nameEn}</span>
                    <span className="tabular-data opacity-75">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Collection CTA Strip */}
        {activeCollection && (
          <div className="mt-6 flex flex-col justify-between gap-4 border border-[var(--border-hairline)] border-l-2 border-l-[var(--accent-primary)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="swiss-label text-[var(--accent-primary)]">
                {locale === "vi" ? "Bộ Sưu Tập đang xem" : "Active Collection"}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {locale === "vi"
                  ? activeCollection.descriptionVi
                  : activeCollection.descriptionEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-none bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                {locale === "vi"
                  ? "Báo giá dòng hàng này"
                  : "Quote This Collection"}
              </span>
            </button>
          </div>
        )}

        {/* Flat Swiss Product Grid / List */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-16 text-center">
            <p className="text-lg font-medium text-[var(--ink-primary)]">
              {t.collections.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              {t.collections.emptySub}
            </p>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "mt-8 grid border-l border-t border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-3"
                : "mt-8 flex flex-col divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)]"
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
                  className={`group bg-[var(--bg-card)] transition-colors hover:bg-[var(--bg-surface)]/45 ${
                    viewMode === "list"
                      ? "flex flex-col sm:flex-row"
                      : "flex flex-col border-b border-r border-[var(--border-hairline)]"
                  }`}
                >
                  <Link
                    href={`/products/${product.id}`}
                    className={`relative block overflow-hidden border-[var(--border-hairline)] bg-[var(--bg-surface)] ${
                      viewMode === "list"
                        ? "aspect-[4/3] border-b sm:aspect-auto sm:w-64 sm:shrink-0 sm:border-b-0 sm:border-r"
                        : "aspect-[4/3] border-b"
                    }`}
                  >
                    <img
                      src={product.imageUrl || "/images/prod-coffee.jpg"}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {photoCount > 1 && (
                      <span className="swiss-label absolute right-3 top-3 border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 text-[var(--ink-primary)]">
                        {photoCount} IMG
                      </span>
                    )}
                    <div className="swiss-label absolute inset-x-0 bottom-0 translate-y-full border-t border-white/15 bg-[#141413]/85 px-3 py-2 text-[#FAF9F6] transition-transform duration-300 ease-editorial group-hover:translate-y-0">
                      {product.specs?.hsCode
                        ? `HS ${product.specs.hsCode} • ${product.moq}`
                        : `MOQ ${product.moq}`}
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="swiss-label flex items-center justify-between gap-2">
                      <span className="truncate text-[var(--accent-primary)]">
                        {getColName(product.collectionId)}
                      </span>
                      {product.specs?.hsCode && (
                        <span className="shrink-0 text-[var(--ink-muted)]">
                          HS {product.specs.hsCode}
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-2.5 block text-lg font-medium leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]"
                    >
                      {title}
                    </Link>

                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--ink-secondary)]">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[var(--status-organic)]"
                        strokeWidth={1.5}
                      />
                      <span>{product.origin}</span>
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {desc}
                    </p>

                    <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
                      <div className="flex items-center justify-between gap-2 py-2">
                        <span className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                          {t.collections.moq}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[var(--ink-primary)] tabular-data">
                          {product.moq}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 py-2">
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                          <Package
                            className="h-3 w-3 text-[var(--status-organic)]"
                            strokeWidth={1.5}
                          />
                          {t.collections.packaging}
                        </span>
                        <span className="truncate text-right text-[var(--ink-primary)]">
                          {product.packagingSpec}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto pt-4">
                      <p className="font-mono text-[11px] font-medium text-[var(--status-organic)]">
                        {product.priceLabel}
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <Link
                          href={`/products/${product.id}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] active:scale-[0.98]"
                        >
                          <span>{t.collections.viewDetails}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => addToCart(product.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-none px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FAF9F6] transition-colors active:scale-[0.98] ${
                            isAdded
                              ? "bg-[var(--status-organic)]"
                              : "bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>{t.collections.added}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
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
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-canvas)]" />}>
      <CollectionsCatalogContent />
    </Suspense>
  );
}
