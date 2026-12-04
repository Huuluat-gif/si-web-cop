"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Package,
  Scale,
  Droplets,
  CalendarClock,
  Hash,
  Anchor,
  ShoppingBag,
  Check,
} from "lucide-react";
import { Product } from "@/types/site";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const { config, locale, addToCart, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const [qty, setQty] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setQty(product.moq);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleAdd = () => {
    if (!product) return;
    addToCart(product.id, qty.trim() || product.moq);
    setJustAdded(true);
    setTimeout(() => {
      onClose();
      setCartOpen(true);
    }, 280);
  };

  const collectionName = product
    ? (() => {
        const col = config.collections.find(
          (c) => c.id === product.collectionId
        );
        if (!col) return "";
        return locale === "vi" ? col.nameVi : col.nameEn;
      })()
    : "";

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-ink/15 bg-surface shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center border border-ink/15 bg-surface/95 text-ink transition-colors hover:bg-primary hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual */}
            <div className="relative min-h-[260px] bg-ink/5 md:col-span-5">
              <img
                src={product.imageUrl || "/images/prod-coffee.jpg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {collectionName && (
                <div className="absolute left-4 top-4 border border-white/25 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {collectionName}
                </div>
              )}
            </div>

            {/* Right Specs & RFQ Action */}
            <div className="flex flex-col p-6 sm:p-8 md:col-span-7">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                <MapPin className="h-3.5 w-3.5" />
                <span>{product.origin}</span>
              </div>

              <h3 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                {locale === "en" && product.nameEn
                  ? product.nameEn
                  : product.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-primary">
                {product.priceLabel}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {locale === "en" && product.descriptionEn
                  ? product.descriptionEn
                  : product.description}
              </p>

              {/* Spec Grid */}
              <div className="mt-6">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                  {t.collections.modalSpecs}
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                    <Scale className="h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-[11px] text-muted">
                        {t.collections.moq}
                      </p>
                      <p className="font-semibold text-ink">{product.moq}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                    <Package className="h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-[11px] text-muted">
                        {t.collections.packaging}
                      </p>
                      <p className="line-clamp-1 font-semibold text-ink">
                        {product.packagingSpec}
                      </p>
                    </div>
                  </div>
                  {product.specs?.moisture && (
                    <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                      <Droplets className="h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <p className="text-[11px] text-muted">
                          {t.collections.modalMoisture}
                        </p>
                        <p className="font-semibold text-ink">
                          {product.specs.moisture}
                        </p>
                      </div>
                    </div>
                  )}
                  {product.specs?.shelfLife && (
                    <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                      <CalendarClock className="h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <p className="text-[11px] text-muted">
                          {t.collections.modalShelfLife}
                        </p>
                        <p className="font-semibold text-ink">
                          {product.specs.shelfLife}
                        </p>
                      </div>
                    </div>
                  )}
                  {product.specs?.hsCode && (
                    <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                      <Hash className="h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-[11px] text-muted">
                          {t.collections.modalHsCode}
                        </p>
                        <p className="font-mono font-semibold text-ink">
                          {product.specs.hsCode}
                        </p>
                      </div>
                    </div>
                  )}
                  {product.specs?.portOfLoading && (
                    <div className="flex items-center gap-2.5 border border-ink/10 bg-bg p-3">
                      <Anchor className="h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-[11px] text-muted">
                          {t.collections.modalPort}
                        </p>
                        <p className="font-semibold text-ink">
                          {product.specs.portOfLoading}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity & Add to RFQ */}
              <div className="mt-6 border-t border-ink/10 pt-5">
                <label className="block text-xs font-semibold text-ink">
                  {t.collections.modalQtyLabel}
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    placeholder={t.cart.qtyPlaceholder}
                    className="flex-1 border border-ink/20 bg-bg px-4 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                  />
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={handleAdd}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-wider shadow-md"
                    style={{ color: "var(--primary-fg)" }}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{t.collections.added}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>{t.collections.modalAddBtn}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
