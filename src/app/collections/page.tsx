"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Package,
  Plus,
  Check,
  Scale,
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
    <div className="min-h-screen bg-bg text-ink">
      <SmoothScroll />
      <Header onFocusSearch={() => searchInputRef.current?.focus()} />

      {/* Dark Architectural Page Banner */}
      <section className="relative overflow-hidden bg-[#141413] pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <img
            src={
              activeCollection?.imageUrl ||
              config.brand.heroImageUrl ||
              "/images/hero-agri.jpg"
            }
            alt="Collections Banner"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/70 to-black/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
            <Link href="/" className="hover:text-accent">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-accent" />
            <span className="text-white">{t.nav.collections}</span>
            {activeCollection && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-accent" />
                <span className="text-accent">
                  {locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn}
                </span>
              </>
            )}
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.nameVi
                    : activeCollection.nameEn
                  : t.collections.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                {activeCollection
                  ? locale === "vi"
                    ? activeCollection.descriptionVi
                    : activeCollection.descriptionEn
                  : t.collections.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs tabular-data">
              <span className="border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-sm">
                {config.collections.length}{" "}
                {locale === "vi" ? "Bộ sưu tập" : "Collections"}
              </span>
              <span className="border border-accent bg-accent/20 px-4 py-2 text-white">
                {filteredProducts.length} {t.collections.itemsUnit}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Framed Product & Filter Toolbar */}
        <div className="border border-[var(--border-hairline)] bg-surface shadow-sm">
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-surface text-accent">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                  {locale === "vi"
                    ? "Bộ Lọc & Công Cụ Sản Phẩm"
                    : "Product Filter & Control Bar"}
                </p>
                <p className="text-[11px] text-muted tabular-data">
                  {locale === "vi"
                    ? `Đang hiển thị ${filteredProducts.length} / ${config.products.length} sản phẩm`
                    : `Showing ${filteredProducts.length} of ${config.products.length} products`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.collections.searchPlaceholder}
                  className="w-full border border-[var(--border-hairline)] bg-surface py-2 pl-10 pr-8 text-xs text-ink placeholder:text-muted/70 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-accent"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center border border-[var(--border-hairline)] bg-surface px-2.5">
                <ArrowUpDown className="h-3.5 w-3.5 text-accent" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="bg-transparent py-2 pl-2 pr-2 text-xs font-semibold text-ink focus:outline-none"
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

              <div className="flex border border-[var(--border-hairline)] bg-surface p-0.5">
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
                      className={`relative flex h-8 w-8 items-center justify-center transition-colors ${
                        active ? "text-white" : "text-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="catalogViewModeBox"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-primary"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Framed Collection Filter Tabs — horizontal swipe on mobile, wrapped on desktop */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto p-3.5 sm:flex-wrap sm:p-4">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCollectionId("all")}
              className={`relative shrink-0 border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                selectedCollectionId === "all"
                  ? "border-accent text-white"
                  : "border-[var(--border-hairline)] bg-bg text-ink/80 hover:border-accent/60 hover:text-ink"
              }`}
            >
              {selectedCollectionId === "all" && (
                <motion.span
                  layoutId="catalogCollectionPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-accent"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                {t.collections.allCollections} ({config.products.length})
              </span>
            </motion.button>

            {config.collections.map((col) => {
              const active = selectedCollectionId === col.id;
              const count = productCountByCollection[col.id] || 0;
              return (
                <motion.button
                  key={col.id}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCollectionId(col.id)}
                  className={`relative shrink-0 border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-primary text-white"
                      : "border-[var(--border-hairline)] bg-bg text-ink/80 hover:border-primary/60 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogCollectionPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 bg-primary"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{locale === "vi" ? col.nameVi : col.nameEn}</span>
                    <span className="font-mono text-[10px] opacity-75 tabular-data">
                      ({count})
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Collection CTA Strip */}
        {activeCollection && (
          <div className="mt-6 flex flex-col justify-between gap-4 border border-accent/40 bg-surface p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                {locale === "vi" ? "Bộ Sưu Tập đang xem" : "Active Collection"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {locale === "vi"
                  ? activeCollection.descriptionVi
                  : activeCollection.descriptionEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: "var(--accent-fg)" }}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                {locale === "vi"
                  ? "Báo giá dòng hàng này"
                  : "Quote This Collection"}
              </span>
            </button>
          </div>
        )}

        {/* Product List / Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 border border-dashed border-[var(--border-hairline)] bg-surface p-16 text-center">
            <p className="text-lg font-semibold text-ink">
              {t.collections.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-muted">{t.collections.emptySub}</p>
          </div>
        ) : (
          <motion.div
            layout
            className={
              viewMode === "grid"
                ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "mt-8 flex flex-col gap-4"
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => {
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
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.03, 0.2),
                    }}
                    className={`group overflow-hidden border border-[var(--border-hairline)] bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-xl ${
                      viewMode === "list"
                        ? "flex flex-col sm:flex-row"
                        : "flex flex-col"
                    }`}
                  >
                    <Link
                      href={`/products/${product.id}`}
                      className={`relative block overflow-hidden bg-ink/5 ${
                        viewMode === "list"
                          ? "aspect-[16/10] sm:aspect-auto sm:w-64 sm:shrink-0"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={product.imageUrl || "/images/prod-coffee.jpg"}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="border border-white/25 bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                          {getColName(product.collectionId)}
                        </span>
                        {photoCount > 1 && (
                          <span className="bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white">
                            {photoCount} ảnh
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-3.5">
                        <span className="inline-flex items-center gap-1.5 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm tabular-data">
                          <Scale className="h-3 w-3 text-accent" />
                          {t.collections.moq}: {product.moq}
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{product.origin}</span>
                        </span>
                        {product.specs?.hsCode && (
                          <span className="font-mono text-[11px] text-muted tabular-data">
                            HS: {product.specs.hsCode}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/products/${product.id}`}
                        className="mt-2 block text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent"
                      >
                        {title}
                      </Link>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {desc}
                      </p>

                      <div className="mt-4 flex items-start gap-2 border-l-2 border-accent/60 bg-bg px-3 py-2.5 text-xs text-ink/85">
                        <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="line-clamp-2">
                          <strong>{t.collections.packaging}:</strong>{" "}
                          {product.packagingSpec}
                        </span>
                      </div>

                      <div className="mt-auto pt-4">
                        <div className="border-t border-[var(--border-hairline)] pt-3 text-xs font-semibold text-primary">
                          {product.priceLabel}
                        </div>

                        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                          <Link
                            href={`/products/${product.id}`}
                            className="inline-flex items-center justify-center gap-1.5 border border-[var(--border-hairline)] bg-bg px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
                          >
                            <span>{t.collections.viewDetails}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>

                          <motion.button
                            type="button"
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => addToCart(product.id)}
                            className={`btn-shimmer inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-all ${
                              isAdded ? "bg-accent" : "bg-primary"
                            }`}
                            style={{
                              color: isAdded
                                ? "var(--accent-fg)"
                                : "var(--primary-fg)",
                            }}
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>{t.collections.added}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span>{t.collections.addToCart}</span>
                              </>
                            )}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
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
    <Suspense fallback={<div className="min-h-screen bg-bg" />}>
      <CollectionsCatalogContent />
    </Suspense>
  );
}
