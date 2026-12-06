"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    <section
      id="collections"
      className="scroll-mt-20 bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="swiss-label text-[var(--accent-primary)]">
              03 / {t.collections.eyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-5xl">
              {t.collections.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.collections.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2.5 rounded-none bg-[var(--accent-primary)] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <span>
              {locale === "vi"
                ? `Mở Toàn Bộ Danh Mục (${config.products.length})`
                : `Open Full Catalog (${config.products.length})`}
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </motion.div>

        {/* Flat Swiss 4-Column Hairline Grid */}
        <div className="mt-10 grid border-l border-t border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {config.collections.map((col, idx) => {
            const count = productCountByCollection[col.id] || 0;
            const name = locale === "vi" ? col.nameVi : col.nameEn;
            const desc = locale === "vi" ? col.descriptionVi : col.descriptionEn;

            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.05,
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  href={`/collections?c=${col.id}`}
                  className="group flex h-full flex-col border-b border-r border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors duration-300 hover:bg-[var(--bg-surface)]/55"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <img
                      src={col.imageUrl || "/images/prod-coffee.jpg"}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="swiss-label absolute left-3 top-3 border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 text-[var(--ink-primary)]">
                      0{idx + 1}
                    </span>
                    <span className="swiss-label absolute right-3 top-3 bg-[#141413]/80 px-2 py-0.5 text-[#FAF9F6]">
                      {count} {t.collections.itemsUnit}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-base font-medium leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                        {name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {desc}
                      </p>
                    </div>
                    <div className="swiss-label mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[var(--status-organic)] transition-colors group-hover:text-[var(--accent-primary)]">
                      <span>{t.collections.exploreCollection}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
