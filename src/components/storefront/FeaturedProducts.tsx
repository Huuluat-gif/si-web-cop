"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Check, MapPin } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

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
    <section id="featured" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {t.featured.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              {t.featured.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {t.featured.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-surface px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Clean Studio B2B 4-Column Product Grid (No dark overlays covering product photography) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredList.map((product, idx) => {
            const isAdded = inCartIds.has(product.id);
            const title =
              locale === "en" && product.nameEn ? product.nameEn : product.name;
            const colName = getCollectionName(product.collectionId);

            return (
              <article
                key={product.id}
                className="group flex flex-col border border-[var(--border-hairline)] bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                {/* Unobstructed Studio Product Photo */}
                <Link
                  href={`/products/${product.id}`}
                  className="relative block aspect-[4/3] overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  <img
                    src={product.imageUrl || "/images/prod-coffee.jpg"}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 border border-[var(--border-hairline)] bg-surface/95 px-2 py-0.5 font-mono text-[10px] font-bold text-ink tabular-data">
                    0{idx + 1}
                  </span>
                </Link>

                {/* Crisp Architectural Spec Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
                    <span className="truncate text-accent">{colName}</span>
                    {product.specs?.hsCode && (
                      <span className="shrink-0 font-mono text-muted tabular-data">
                        HS {product.specs.hsCode}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-accent"
                  >
                    {title}
                  </Link>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="truncate">{product.origin}</span>
                  </p>

                  {/* Structured Hairline Spec Rows */}
                  <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="text-muted">MOQ</span>
                      <span className="truncate font-mono font-semibold text-ink tabular-data">
                        {product.moq}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="shrink-0 text-muted">
                        {locale === "vi" ? "Báo giá" : "Pricing"}
                      </span>
                      <span className="truncate font-semibold text-primary">
                        {product.priceLabel.split("—")[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Clean Action Footer */}
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="inline-flex items-center justify-center gap-1 border border-[var(--border-hairline)] bg-bg py-2.5 text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{t.featured.viewDetails}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className={`inline-flex items-center justify-center gap-1 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-transform active:scale-95 ${
                        isAdded ? "bg-accent" : "bg-primary hover:opacity-95"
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
                          <span>{t.featured.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>{t.featured.addToCart}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
