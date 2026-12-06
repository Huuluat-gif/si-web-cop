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
      className="scroll-mt-20 bg-[#F8F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Refined Natural Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
              {t.featured.eyebrow}
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-normal text-[#1B2420] sm:text-5xl">
              {t.featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#53605A] sm:text-base">
              {t.featured.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-5 py-3 font-sans text-sm font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:bg-[#1F4334] hover:text-white active:scale-[0.98]"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </motion.div>

        {/* Soft-Rounded Spaced Product Cards with Smooth Hover Preview */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-[#BFCFC6] hover:shadow-[0_14px_32px_-14px_rgba(27,36,32,0.16)]"
              >
                {/* 4:3 Studio Photo + Smooth Zoom & Slide-Up Quick Preview */}
                <Link
                  href={`/products/${product.id}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-[#EFECE5]"
                >
                  <img
                    src={product.imageUrl || "/images/prod-coconut.jpg"}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#1B2420]/0 transition-colors duration-300 group-hover:bg-[#1B2420]/20" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#1B2420]/90 px-4 py-3 text-white opacity-0 backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium">
                      <span className="truncate font-mono text-[11px] text-[#E5E2DA]">
                        MOQ {product.moq}
                      </span>
                      <span className="shrink-0 text-[#DFC4A3]">
                        {locale === "vi" ? "Xem nhanh →" : "Preview →"}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-sans text-[11px] text-white/80">
                      {product.packagingSpec}
                    </p>
                  </div>
                </Link>

                {/* Clean Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-[#9E6E3F]">
                      {colName}
                    </span>
                    {product.specs?.hsCode && (
                      <span className="shrink-0 font-mono text-[11px] text-[#808C86]">
                        HS {product.specs.hsCode}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334]"
                  >
                    {title}
                  </Link>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#53605A]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#1F4334]"
                      strokeWidth={1.6}
                    />
                    <span className="truncate">{product.origin}</span>
                  </p>

                  {/* Clean Spec Rows */}
                  <div className="mt-4 divide-y divide-[#EFECE5] border-y border-[#EFECE5] text-xs">
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="text-[#808C86]">MOQ</span>
                      <span className="truncate font-mono text-[11px] font-medium text-[#1B2420] tabular-data">
                        {product.moq}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="shrink-0 text-[#808C86]">
                        {locale === "vi" ? "Điều kiện" : "Term"}
                      </span>
                      <span className="truncate font-medium text-[#1F4334]">
                        {product.priceLabel.split("—")[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Tactile Rounded Actions */}
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] py-2.5 font-sans text-xs font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334] active:scale-[0.97]"
                    >
                      <span>{t.featured.viewDetails}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg py-2.5 font-sans text-xs font-medium text-white transition-colors active:scale-[0.97] ${
                        isAdded
                          ? "bg-[#9E6E3F]"
                          : "bg-[#1F4334] hover:bg-[#163226]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>{t.featured.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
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
