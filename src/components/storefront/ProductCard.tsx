"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Images,
  MapPin,
  Package,
  Plus,
} from "lucide-react";
import { Locale, Product } from "@/types/site";
import { SafeImage } from "@/components/shared/SafeImage";

interface ProductCardProps {
  product: Product;
  collectionName?: string;
  locale: Locale;
  isAdded: boolean;
  onAdd: (productId: string) => void;
  viewMode?: "grid" | "list";
  /** Compact variant hides extra spec lines for denser related-products strip */
  compact?: boolean;
}

export function ProductCard({
  product,
  collectionName,
  locale,
  isAdded,
  onAdd,
  viewMode = "grid",
  compact = false,
}: ProductCardProps) {
  const title =
    locale === "en" && product.nameEn ? product.nameEn : product.name;
  const desc =
    locale === "en" && product.descriptionEn
      ? product.descriptionEn
      : product.description;
  const photoCount = 1 + (product.gallery?.length ?? 0);
  const shortTerm = product.priceLabel.split("—")[0].trim();

  if (viewMode === "list") {
    return (
      <article className="group flex flex-row overflow-hidden rounded-xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:border-[#BFCFC6] hover:shadow-[0_10px_28px_-14px_rgba(27,36,32,0.16)] sm:rounded-2xl">
        <Link
          href={`/products/${product.id}`}
          className="relative w-32 shrink-0 overflow-hidden bg-[#F6F4EE] sm:w-56 md:w-64"
        >
          <SafeImage
            src={product.imageUrl}
            collectionId={product.collectionId}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {photoCount > 1 && (
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#1B2420] shadow-sm backdrop-blur-sm sm:text-[10px]">
              <Images className="h-2.5 w-2.5 text-[#1F4334]" strokeWidth={1.8} />
              {photoCount}
            </span>
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs">
              {collectionName && (
                <span className="truncate font-semibold uppercase tracking-[0.06em] text-[#9E6E3F]">
                  {collectionName}
                </span>
              )}
              {product.specs?.hsCode && (
                <span className="hidden shrink-0 font-mono text-[11px] text-[#808C86] sm:inline">
                  HS {product.specs.hsCode}
                </span>
              )}
            </div>

            <Link
              href={`/products/${product.id}`}
              className="mt-1 line-clamp-2 block font-sans text-[13.5px] font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334] sm:text-[17px]"
            >
              {title}
            </Link>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[#53605A] sm:text-xs">
              <span className="inline-flex items-center gap-1 truncate">
                <MapPin
                  className="h-3 w-3 shrink-0 text-[#1F4334]"
                  strokeWidth={1.7}
                />
                <span className="truncate">{product.origin}</span>
              </span>
              <span className="hidden items-center gap-1 truncate sm:inline-flex">
                <Package
                  className="h-3 w-3 shrink-0 text-[#1F4334]"
                  strokeWidth={1.7}
                />
                <span className="truncate">{product.packagingSpec}</span>
              </span>
            </div>

            <p className="mt-2 hidden line-clamp-2 text-xs leading-relaxed text-[#53605A] sm:block sm:text-[13px]">
              {desc}
            </p>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE5] pt-2.5 sm:mt-4 sm:pt-3">
            <div className="min-w-0">
              <p className="truncate font-mono text-[10.5px] font-medium text-[#1B2420] tabular-data sm:text-xs">
                MOQ: {product.moq}
              </p>
              <p className="hidden truncate text-[11px] font-medium text-[#1F4334] sm:block">
                {product.priceLabel}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <Link
                href={`/products/${product.id}`}
                className="hidden items-center gap-1 rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] px-3 py-2 text-xs font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334] sm:inline-flex"
              >
                <span>{locale === "vi" ? "Chi tiết" : "Details"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <button
                type="button"
                onClick={() => onAdd(product.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors active:scale-[0.97] sm:px-3.5 sm:py-2 sm:text-xs ${
                  isAdded
                    ? "bg-[#9E6E3F]"
                    : "bg-[#1F4334] hover:bg-[#163226]"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                    <span>{locale === "vi" ? "Đã thêm" : "Added"}</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                    <span>{locale === "vi" ? "Báo giá" : "Add RFQ"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-[#BFCFC6] hover:shadow-[0_14px_30px_-14px_rgba(27,36,32,0.16)] sm:rounded-2xl">
      {/* Studio 4:3 Photo Frame on Warm Ivory (crisp for both real photos & PNG cutouts) */}
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#EFECE5] bg-[#F6F4EE]"
      >
        <SafeImage
          src={product.imageUrl}
          collectionId={product.collectionId}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {/* Subtle Top Badges */}
        {product.featured && !compact && (
          <span className="absolute left-2 top-2 rounded-full bg-[#1F4334]/90 px-2 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:text-[10px]">
            {locale === "vi" ? "Nổi bật" : "Featured"}
          </span>
        )}
        {photoCount > 1 && (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/92 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[#1B2420] shadow-sm backdrop-blur-sm sm:right-2.5 sm:top-2.5 sm:px-2 sm:text-[10px]">
            <Images className="h-2.5 w-2.5 text-[#1F4334]" strokeWidth={1.8} />
            {photoCount}
          </span>
        )}

        {/* Desktop-only Hover Quick Spec Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-[#1B2420]/90 px-3.5 py-2.5 text-white opacity-0 backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
            <span className="truncate font-mono text-[#E5E2DA]">
              MOQ {product.moq}
            </span>
            <span className="shrink-0 text-[#DFC4A3]">
              {locale === "vi" ? "Chi tiết →" : "Details →"}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[10.5px] text-white/75">
            {product.packagingSpec}
          </p>
        </div>
      </Link>

      {/* Responsive Card Body — airy on desktop, super readable & tight on 2-col mobile */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px]">
          <span className="truncate font-semibold uppercase tracking-[0.05em] text-[#9E6E3F]">
            {collectionName || product.origin}
          </span>
          {product.specs?.hsCode && !compact && (
            <span className="hidden shrink-0 font-mono text-[10px] text-[#808C86] sm:inline">
              HS {product.specs.hsCode}
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.id}`}
          className="mt-1 line-clamp-2 min-h-[2.6em] font-sans text-[12.5px] font-semibold leading-[1.3] text-[#1B2420] transition-colors group-hover:text-[#1F4334] sm:mt-1.5 sm:text-[14.5px]"
        >
          {title}
        </Link>

        <p className="mt-1 flex items-center gap-1 text-[10.5px] text-[#53605A] sm:mt-1.5 sm:text-xs">
          <MapPin
            className="h-3 w-3 shrink-0 text-[#1F4334]"
            strokeWidth={1.65}
          />
          <span className="truncate">{product.origin}</span>
        </p>

        {/* Compact Mobile MOQ line */}
        <div className="mt-2 flex items-center justify-between gap-1 border-t border-[#EFECE5] pt-1.5 sm:hidden">
          <span className="text-[9.5px] uppercase tracking-[0.04em] text-[#808C86]">
            MOQ
          </span>
          <span className="truncate font-mono text-[10px] font-medium text-[#1B2420] tabular-data">
            {product.moq}
          </span>
        </div>

        {/* Desktop Spec Rows */}
        {!compact && (
          <div className="mt-3 hidden divide-y divide-[#EFECE5] border-y border-[#EFECE5] text-[11.5px] sm:block">
            <div className="flex items-center justify-between gap-2 py-1.5">
              <span className="text-[#808C86]">MOQ</span>
              <span className="truncate font-mono text-[11px] font-medium text-[#1B2420] tabular-data">
                {product.moq}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 py-1.5">
              <span className="shrink-0 text-[#808C86]">
                {locale === "vi" ? "Điều kiện" : "Term"}
              </span>
              <span className="truncate font-medium text-[#1F4334]">
                {shortTerm}
              </span>
            </div>
          </div>
        )}

        {/* Tactile Actions: single clean button on 2-col mobile, dual buttons on sm:+ */}
        <div className="mt-auto pt-2 sm:pt-3.5">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
            <Link
              href={`/products/${product.id}`}
              className="hidden items-center justify-center gap-1 rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] py-2 font-sans text-xs font-medium text-[#1B2420] transition-colors hover:border-[#1F4334] hover:text-[#1F4334] active:scale-[0.97] sm:inline-flex"
            >
              <span>{locale === "vi" ? "Chi tiết" : "Details"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              onClick={() => onAdd(product.id)}
              className={`inline-flex w-full items-center justify-center gap-1 rounded-lg py-1.5 font-sans text-[11px] font-medium text-white transition-colors active:scale-[0.97] sm:py-2 sm:text-xs ${
                isAdded
                  ? "bg-[#9E6E3F]"
                  : "bg-[#1F4334] hover:bg-[#163226]"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                  <span>{locale === "vi" ? "Đã thêm" : "Added"}</span>
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                  <span>
                    {locale === "vi" ? "Báo giá" : "Add RFQ"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
