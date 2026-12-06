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

  const productsByCollection = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const p of config.products) {
      if (!map[p.collectionId]) map[p.collectionId] = [];
      map[p.collectionId].push(
        locale === "en" && p.nameEn ? p.nameEn : p.name
      );
    }
    return map;
  }, [config.products, locale]);

  if (!config.sections.collections) return null;

  return (
    <section
      id="collections"
      className="scroll-mt-20 bg-[#F8F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
              {t.collections.eyebrow}
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-normal text-[#1B2420] sm:text-5xl">
              {t.collections.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#53605A] sm:text-base">
              {t.collections.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#1F4334] px-6 py-3.5 font-sans text-sm font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98]"
          >
            <span>
              {locale === "vi"
                ? `Mở Toàn Bộ Danh Mục (${config.products.length})`
                : `Open Full Catalog (${config.products.length})`}
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </motion.div>

        {/* Soft-Rounded Spaced Collection Cards with Product List Hover Preview */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {config.collections.map((col, idx) => {
            const items = productsByCollection[col.id] || [];
            const count = items.length;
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
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-[#BFCFC6] hover:shadow-[0_14px_32px_-14px_rgba(27,36,32,0.16)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE5]">
                    <img
                      src={col.imageUrl || "/images/prod-coconut.jpg"}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[#1B2420]/0 transition-colors duration-300 group-hover:bg-[#1B2420]/25" />
                    <span className="absolute right-3 top-3 rounded-full bg-white/92 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1B2420] backdrop-blur-sm tabular-data">
                      {count} {t.collections.itemsUnit}
                    </span>

                    {/* Hover Preview Drawer showing products inside this Collection */}
                    {items.length > 0 && (
                      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#1B2420]/90 p-3.5 text-white opacity-0 backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="font-sans text-[11px] font-semibold text-[#DFC4A3]">
                          {locale === "vi"
                            ? "Sản phẩm tiêu biểu:"
                            : "Inside this collection:"}
                        </p>
                        <ul className="mt-1 space-y-0.5 font-sans text-[11px] text-white/90">
                          {items.slice(0, 3).map((itemName, i) => (
                            <li key={i} className="truncate">
                              • {itemName}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334]">
                        {name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#53605A]">
                        {desc}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#EFECE5] pt-3.5 font-sans text-xs font-medium text-[#1F4334] transition-colors group-hover:text-[#9E6E3F]">
                      <span>{t.collections.exploreCollection}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                        strokeWidth={1.75}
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
