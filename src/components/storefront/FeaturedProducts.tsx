"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { ProductCard } from "@/components/storefront/ProductCard";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FeaturedProducts() {
  const { config, locale, cart, addToCart } = useSiteConfig();
  const t = getText(locale);

  const featuredList = useMemo(() => {
    const marked = config.products.filter((p) => p.featured);
    const pool = marked.length > 0 ? marked : config.products;
    // Keep even count (4 or 8) so 2-col mobile & 4-col desktop grids stay symmetrical
    const limit = pool.length >= 8 ? 8 : 4;
    return pool.slice(0, limit);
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
      className="scroll-mt-20 bg-[#F8F7F3] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Refined Natural Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-4 border-b border-[#E5E2DA] pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E6E3F] sm:text-xs">
              {t.featured.eyebrow}
            </span>
            <h2 className="font-editorial mt-2 text-2xl font-normal text-[#1B2420] sm:mt-2.5 sm:text-5xl">
              {t.featured.title}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#53605A] sm:mt-3 sm:text-base">
              {t.featured.subtitle}
            </p>
          </div>

          <Link
            href="/collections"
            className="group inline-flex w-fit items-center gap-2 rounded-lg border border-[#D8D4CA] bg-white px-4 py-2.5 font-sans text-xs font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:bg-[#1F4334] hover:text-white active:scale-[0.98] sm:px-5 sm:py-3 sm:text-sm"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </motion.div>

        {/* Responsive 2-col Mobile / 4-col Desktop Product Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {featuredList.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: (idx % 4) * 0.04,
                ease: EDITORIAL_EASE,
              }}
              className="h-full"
            >
              <ProductCard
                product={product}
                collectionName={getCollectionName(product.collectionId)}
                locale={locale}
                isAdded={inCartIds.has(product.id)}
                onAdd={addToCart}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
