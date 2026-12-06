"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Check, MapPin } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FeaturedProducts() {
  const { config, locale, cart, addToCart } = useSiteConfig();
  const t = getText(locale);

  const featuredList = useMemo(() => {
    const marked = config.products.filter((p) => p.featured);
    return (marked.length > 0 ? marked : config.products).slice(0, 4);
  }, [config.products]);

  const inCartIds = useMemo(
    () => new Set(cart.map((item) => item.productId)),
    [cart]
  );

  if (!config.sections.featured || featuredList.length === 0) return null;

  const getCollectionName = (collectionId: string) => {
    const col = config.collections.find((c) => c.id === collectionId);
    if (!col) return "";
    return locale === "vi" ? col.nameVi : col.nameEn;
  };

  return (
    <section
      id="featured"
      className="scroll-mt-20 bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="swiss-label text-[var(--accent-primary)]">
              01 / {t.featured.eyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-5xl">
              {t.featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.featured.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[#FAF9F6] active:scale-[0.98]"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </motion.div>

        {/* Flat Exposed 1px Swiss Grid — Zero Shadows */}
        <div className="mt-10 grid border-l border-t border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {featuredList.map((product, idx) => {
            const isAdded = inCartIds.has(product.id);
            const title =
              locale === "en" && product.nameEn ? product.nameEn : product.name;
            const colName = getCollectionName(product.collectionId);

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group flex flex-col border-b border-r border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors duration-300 hover:bg-[var(--bg-surface)]/45"
              >
                {/* Uniform 4:3 Studio Photo + Slow Zoom & Spec Reveal Bar */}
                <Link
                  href={`/products/${product.id}`}
                  className="relative block aspect-[4/3] overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  <img
                    src={product.imageUrl || "/images/prod-coffee.jpg"}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="swiss-label absolute left-3 top-3 border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 text-[var(--ink-primary)]">
                    0{idx + 1}
                  </span>
                  <div className="swiss-label absolute inset-x-0 bottom-0 translate-y-full border-t border-white/15 bg-[#141413]/85 px-3 py-2 text-[#FAF9F6] transition-transform duration-300 ease-editorial group-hover:translate-y-0">
                    {product.specs?.hsCode
                      ? `HS ${product.specs.hsCode} • ${product.moq}`
                      : `MOQ ${product.moq}`}
                  </div>
                </Link>

                {/* Crisp Spec Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="swiss-label flex items-center justify-between gap-2">
                    <span className="truncate text-[var(--accent-primary)]">
                      {colName}
                    </span>
                    {product.specs?.hsCode && (
                      <span className="shrink-0 text-[var(--ink-muted)]">
                        {product.specs.hsCode}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-2.5 line-clamp-2 text-base font-medium leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]"
                  >
                    {title}
                  </Link>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--ink-secondary)]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[var(--status-organic)]"
                      strokeWidth={1.5}
                    />
                    <span className="truncate">{product.origin}</span>
                  </p>

                  {/* Hairline Spec Table */}
                  <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                        MOQ
                      </span>
                      <span className="truncate font-mono text-[11px] font-medium text-[var(--ink-primary)] tabular-data">
                        {product.moq}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="shrink-0 font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                        {locale === "vi" ? "Giá" : "Term"}
                      </span>
                      <span className="truncate font-mono text-[11px] font-medium text-[var(--status-organic)]">
                        {product.priceLabel.split("—")[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Flat Tactile Actions */}
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="inline-flex items-center justify-center gap-1 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] active:scale-[0.98]"
                    >
                      <span>{t.featured.viewDetails}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className={`inline-flex items-center justify-center gap-1 rounded-none py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FAF9F6] transition-colors active:scale-[0.98] ${
                        isAdded
                          ? "bg-[var(--status-organic)]"
                          : "bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{t.featured.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{t.featured.addToCart}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
