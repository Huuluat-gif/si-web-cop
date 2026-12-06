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

  const inputClass =
    "w-full rounded-none border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none";

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#141413]/55"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-card)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--status-organic)] text-[#FAF9F6]">
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-editorial text-xl font-normal text-[var(--ink-primary)]">
                    {t.cart.title}
                  </h2>
                  <p className="swiss-label text-[var(--ink-secondary)]">
                    {cart.length} {t.cart.itemsCount}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#FAF9F6]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {submittedId ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center border border-[var(--status-organic)] bg-[var(--status-organic)]/10 text-[var(--status-organic)]">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <p className="swiss-label mt-4 text-[var(--accent-primary)]">
                    {submittedId}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
                    {t.cart.successTitle}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.cart.successDesc}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-7 rounded-none bg-[var(--status-organic)] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[var(--ink-primary)] active:scale-[0.98]"
                  >
                    {t.cart.continueBtn}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.length === 0 ? (
                    <div className="border border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center">
                      <Package
                        className="mx-auto h-7 w-7 text-[var(--ink-muted)]"
                        strokeWidth={1.5}
                      />
                      <p className="mt-2.5 text-sm font-medium text-[var(--ink-primary)]">
                        {t.cart.empty}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        {t.cart.emptyHint}
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)]">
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
                            className="flex gap-3 bg-[var(--bg-canvas)] p-3.5"
                          >
                            <img
                              src={prod.imageUrl || "/images/prod-coffee.jpg"}
                              alt={prodName}
                              className="h-16 w-16 shrink-0 border border-[var(--border-hairline)] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className="truncate text-sm font-medium text-[var(--ink-primary)]">
                                  {prodName}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.productId)}
                                  className="text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-primary)]"
                                  aria-label="Remove"
                                >
                                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                                </button>
                              </div>
                              <p className="swiss-label text-[var(--ink-muted)]">
                                MOQ: {prod.moq}
                              </p>
                              <input
                                type="text"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateCartItem(item.productId, e.target.value)
                                }
                                placeholder={t.cart.qtyPlaceholder}
                                className="mt-2 w-full rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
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
                    className="space-y-3.5 border-t border-[var(--border-hairline)] pt-5"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.buyerName}
                        </label>
                        <input
                          required
                          type="text"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="John Smith / Nguyễn Văn A"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.companyName}
                        </label>
                        <input
                          required
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Global Foods Trading Ltd."
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.email}
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="buyer@company.com"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.phone}
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+84 / +1 / +44 ..."
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.destinationPort}
                        </label>
                        <input
                          type="text"
                          value={destinationPort}
                          onChange={(e) => setDestinationPort(e.target.value)}
                          placeholder="Rotterdam / Los Angeles / Tokyo"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                          {t.cart.incoterms}
                        </label>
                        <select
                          value={incoterms}
                          onChange={(e) => setIncoterms(e.target.value)}
                          className={inputClass}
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
                      <label className="swiss-label mb-1 block text-[var(--ink-secondary)]">
                        {t.cart.message}
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Submit Button */}
            {!submittedId && (
              <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-4">
                <button
                  type="submit"
                  form="rfq-form"
                  className="flex w-full items-center justify-center gap-2 rounded-none bg-[var(--accent-primary)] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.cart.submitBtn}</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
