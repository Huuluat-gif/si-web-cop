"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
    <section id="collections" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {t.collections.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[42px]">
              {t.collections.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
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
        </motion.div>

        {/* Clean 8-Collection Showcase Grid ONLY (Zero Homepage Clutter) */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {config.collections.map((col, idx) => {
            const count = productCountByCollection[col.id] || 0;
            const name = locale === "vi" ? col.nameVi : col.nameEn;
            const desc = locale === "vi" ? col.descriptionVi : col.descriptionEn;

            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <Link
                  href={`/collections?c=${col.id}`}
                  className="group flex h-full flex-col overflow-hidden border border-[var(--border-hairline)] bg-surface transition-all duration-300 hover:border-accent hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/10">
                    <img
                      src={col.imageUrl || "/images/prod-coffee.jpg"}
                      alt={name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-accent tabular-data">
                        0{idx + 1}
                      </span>
                      <span className="bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm tabular-data">
                        {count} {t.collections.itemsUnit}
                      </span>
                    </div>
                    <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                      <h3 className="text-base font-bold leading-snug">
                        {name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                      {desc}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[11px] font-bold uppercase tracking-wider text-primary transition-colors group-hover:text-accent">
                      <span>{t.collections.exploreCollection}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-1" />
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
