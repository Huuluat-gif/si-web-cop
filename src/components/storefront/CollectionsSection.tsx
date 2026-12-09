"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { SafeImage } from "@/components/shared/SafeImage";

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
      className="scroll-mt-20 bg-[#F8F7F3] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-4 border-b border-[#E5E2DA] pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E6E3F] sm:text-xs">
              {t.collections.eyebrow}
            </span>
            <h2 className="font-editorial mt-2 text-2xl font-normal text-[#1B2420] sm:mt-2.5 sm:text-5xl">
              {t.collections.title}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#53605A] sm:mt-3 sm:text-base">
              {t.collections.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex w-fit items-center gap-2 rounded-lg bg-[#1F4334] px-4 py-2.5 font-sans text-xs font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98] sm:px-6 sm:py-3.5 sm:text-sm"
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

        {/* Responsive 2-col Mobile / 3-col Tablet / 4-col Desktop Collection Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {config.collections.map((col, idx) => {
            const items = productsByCollection[col.id] || [];
            const count = items.length;
            const name = locale === "vi" ? col.nameVi : col.nameEn;
            const desc = locale === "vi" ? col.descriptionVi : col.descriptionEn;

            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.38,
                  delay: (idx % 4) * 0.035,
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  href={`/collections?c=${col.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-[#BFCFC6] hover:shadow-[0_14px_30px_-14px_rgba(27,36,32,0.16)] sm:rounded-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EFECE5] bg-[#F6F4EE]">
                    <SafeImage
                      src={col.imageUrl}
                      collectionId={col.id}
                      alt={name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-white/92 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#1B2420] shadow-sm backdrop-blur-sm tabular-data sm:right-2.5 sm:top-2.5 sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {count} {t.collections.itemsUnit}
                    </span>

                    {/* Desktop-only Hover Preview Drawer */}
                    {items.length > 0 && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-[#1B2420]/90 p-3 text-white opacity-0 backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100 sm:block">
                        <p className="font-sans text-[10.5px] font-semibold text-[#DFC4A3]">
                          {locale === "vi"
                            ? "Sản phẩm tiêu biểu:"
                            : "Inside this collection:"}
                        </p>
                        <ul className="mt-1 space-y-0.5 font-sans text-[10.5px] text-white/90">
                          {items.slice(0, 3).map((itemName, i) => (
                            <li key={i} className="truncate">
                              • {itemName}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4 lg:p-5">
                    <div>
                      <h3 className="line-clamp-2 font-sans text-[13px] font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334] sm:text-[15px]">
                        {name}
                      </h3>
                      <p className="mt-1.5 hidden line-clamp-2 text-xs leading-relaxed text-[#53605A] sm:block">
                        {desc}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-[#EFECE5] pt-2 font-sans text-[11px] font-medium text-[#1F4334] transition-colors group-hover:text-[#9E6E3F] sm:mt-4 sm:pt-3 sm:text-xs">
                      <span className="truncate">
                        {locale === "vi" ? "Khám phá" : "Explore"}
                      </span>
                      <ArrowRight
                        className="h-3 w-3 shrink-0 transition-transform duration-300 ease-editorial group-hover:translate-x-1 sm:h-3.5 sm:w-3.5"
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
