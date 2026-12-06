"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

export function CollectionsSection() {
  const { config, locale } = useSiteConfig();
  const t = getText(locale);

  const productCountByCollection = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of config.products) {
      map[p.collectionId] = (map[p.collectionId] || 0) + 1;
    }
    return map;
  }, [config.products]);

  if (!config.sections.collections) return null;

  return (
    <section id="collections" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {t.collections.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              {t.collections.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {t.collections.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="btn-shimmer group inline-flex items-center gap-2.5 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
            style={{ color: "var(--primary-fg)" }}
          >
            <span>
              {locale === "vi"
                ? `Mở Toàn Bộ Danh Mục (${config.products.length} SP)`
                : `Open Full Catalog (${config.products.length} Items)`}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Clean 8-Collection Studio Grid (Zero Framer scroll overhead) */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {config.collections.map((col, idx) => {
            const count = productCountByCollection[col.id] || 0;
            const name = locale === "vi" ? col.nameVi : col.nameEn;
            const desc = locale === "vi" ? col.descriptionVi : col.descriptionEn;

            return (
              <Link
                key={col.id}
                href={`/collections?c=${col.id}`}
                className="group flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <img
                    src={col.imageUrl || "/images/prod-coffee.jpg"}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 border border-[var(--border-hairline)] bg-surface/95 px-2 py-0.5 font-mono text-[10px] font-bold text-ink tabular-data">
                    0{idx + 1}
                  </span>
                  <span className="absolute right-3 top-3 bg-[#141413]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-white tabular-data">
                    {count} {t.collections.itemsUnit}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-ink transition-colors group-hover:text-accent">
                      {name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[11px] font-bold uppercase tracking-wider text-primary transition-colors group-hover:text-accent">
                    <span>{t.collections.exploreCollection}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
