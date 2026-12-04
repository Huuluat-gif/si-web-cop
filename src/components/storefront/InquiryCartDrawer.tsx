"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  ShoppingBag,
  Send,
  CheckCircle2,
  Package,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";

export function InquiryCartDrawer() {
  const {
    config,
    locale,
    cart,
    isCartOpen,
    setCartOpen,
    updateCartItem,
    removeFromCart,
    submitRfq,
  } = useSiteConfig();
  const t = getText(locale);

  const [buyerName, setBuyerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationPort, setDestinationPort] = useState("");
  const [incoterms, setIncoterms] = useState("FOB");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !companyName.trim() || !email.trim()) return;
    const id = submitRfq({
      buyerName: buyerName.trim(),
      companyName: companyName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destinationPort: destinationPort.trim() || "TBD",
      incoterms,
      message: message.trim(),
    });
    setSubmittedId(id);
    setBuyerName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setDestinationPort("");
    setMessage("");
  };

  const handleClose = () => {
    setCartOpen(false);
    setTimeout(() => setSubmittedId(null), 300);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Spring Slide-in Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-ink/10 bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary"
                  style={{ color: "var(--primary-fg)" }}
                >
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-ink">
                    {t.cart.title}
                  </h2>
                  <p className="text-xs text-muted">
                    {cart.length} {t.cart.itemsCount}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-bg text-ink transition-colors hover:bg-primary hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {submittedId ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-mono text-xs font-bold text-accent">
                    {submittedId}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                    {t.cart.successTitle}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    {t.cart.successDesc}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-7 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold"
                    style={{ color: "var(--primary-fg)" }}
                  >
                    {t.cart.continueBtn}
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {/* Selected Products List */}
                  {cart.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-ink/15 bg-bg p-6 text-center">
                      <Package className="mx-auto h-8 w-8 text-muted/60" />
                      <p className="mt-2 text-sm font-semibold text-ink">
                        {t.cart.empty}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {t.cart.emptyHint}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((item) => {
                        const prod = config.products.find(
                          (p) => p.id === item.productId
                        );
                        if (!prod) return null;
                        const prodName =
                          locale === "en" && prod.nameEn
                            ? prod.nameEn
                            : prod.name;
                        return (
                          <div
                            key={item.productId}
                            className="flex gap-3 rounded-2xl border border-ink/10 bg-bg p-3.5"
                          >
                            <img
                              src={prod.imageUrl || "/images/prod-coffee.jpg"}
                              alt={prodName}
                              className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className="truncate text-sm font-semibold text-ink">
                                  {prodName}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.productId)}
                                  className="text-muted transition-colors hover:text-red-500"
                                  aria-label="Remove"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <p className="text-[11px] text-muted">
                                MOQ: {prod.moq}
                              </p>
                              <input
                                type="text"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateCartItem(item.productId, e.target.value)
                                }
                                placeholder={t.cart.qtyPlaceholder}
                                className="mt-2 w-full rounded-lg border border-ink/15 bg-surface px-2.5 py-1.5 text-xs text-ink focus:border-primary focus:outline-none"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* RFQ Submission Form */}
                  <form
                    id="rfq-form"
                    onSubmit={handleSubmit}
                    className="space-y-3.5 border-t border-ink/10 pt-5"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.buyerName}
                        </label>
                        <input
                          required
                          type="text"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="John Smith / Nguyễn Văn A"
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.companyName}
                        </label>
                        <input
                          required
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Global Foods Trading Ltd."
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.email}
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="buyer@company.com"
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.phone}
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+84 / +1 / +44 ..."
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.destinationPort}
                        </label>
                        <input
                          type="text"
                          value={destinationPort}
                          onChange={(e) => setDestinationPort(e.target.value)}
                          placeholder="Rotterdam / Los Angeles / Tokyo"
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-ink">
                          {t.cart.incoterms}
                        </label>
                        <select
                          value={incoterms}
                          onChange={(e) => setIncoterms(e.target.value)}
                          className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                        >
                          <option value="FOB">FOB (Free On Board)</option>
                          <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                          <option value="CFR">CFR (Cost & Freight)</option>
                          <option value="DDP">DDP (Delivered Duty Paid)</option>
                          <option value="EXW">EXW (Ex Works)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-ink">
                        {t.cart.message}
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-xl border border-ink/15 bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Submit Button */}
            {!submittedId && (
              <div className="border-t border-ink/10 bg-surface px-6 py-4">
                <motion.button
                  type="submit"
                  form="rfq-form"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold shadow-md"
                  style={{ color: "var(--primary-fg)" }}
                >
                  <Send className="h-4 w-4" />
                  <span>{t.cart.submitBtn}</span>
                </motion.button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
