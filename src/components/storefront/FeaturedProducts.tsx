"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Check, MapPin, Scale } from "lucide-react";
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
    <section id="featured" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                {t.featured.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[42px]">
              {t.featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {t.featured.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary transition-colors hover:text-accent"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Asymmetric Editorial Gallery Grid — Links directly to /products/[id] */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {featuredList.map((product, idx) => {
            const isHeroCard = idx === 0;
            const isAdded = inCartIds.has(product.id);
            const title =
              locale === "en" && product.nameEn ? product.nameEn : product.name;
            const colName = getCollectionName(product.collectionId);

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-surface transition-all duration-500 hover:border-accent hover:shadow-xl ${
                  isHeroCard
                    ? "lg:col-span-7 lg:row-span-2"
                    : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                    ? "lg:col-span-5"
                    : "lg:col-span-12"
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-ink/5 ${
                    isHeroCard
                      ? "aspect-[4/3] lg:h-full lg:min-h-[520px]"
                      : idx === 3
                      ? "aspect-[21/9]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <Link
                    href={`/products/${product.id}`}
                    className="block h-full w-full"
                  >
                    <img
                      src={product.imageUrl || "/images/prod-coffee.jpg"}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
                  </Link>

                  <div className="pointer-events-none absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="border border-white/25 bg-black/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                      {colName}
                    </span>
                    <span className="font-mono text-xs font-bold text-accent tabular-data">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                    <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-white/75">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-accent" />
                        {product.origin}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-data">
                        <Scale className="h-3.5 w-3.5 text-accent" />
                        MOQ: {product.moq}
                      </span>
                    </div>

                    <Link href={`/products/${product.id}`}>
                      <h3
                        className={`mt-2.5 font-semibold leading-snug text-white transition-colors group-hover:text-accent ${
                          isHeroCard
                            ? "text-2xl sm:text-3xl"
                            : "text-lg sm:text-xl"
                        }`}
                      >
                        {title}
                      </h3>
                    </Link>

                    <div className="mt-4 flex items-center gap-3 pt-2">
                      <Link
                        href={`/products/${product.id}`}
                        className="inline-flex items-center gap-1.5 border border-white/35 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent"
                      >
                        <span>{t.featured.viewDetails}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                          isAdded
                            ? "bg-emerald-700 text-white"
                            : "bg-accent text-white hover:opacity-90"
                        }`}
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
                      </motion.button>
                    </div>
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
