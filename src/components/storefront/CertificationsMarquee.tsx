"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { CERTIFICATIONS } from "@/data/defaults";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

export function CertificationsMarquee() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const [selectedCertIdx, setSelectedCertIdx] = useState<number | null>(null);

  if (!config.sections.certifications) return null;

  const doubled = [...CERTIFICATIONS, ...CERTIFICATIONS];
  const activeCert =
    selectedCertIdx !== null ? CERTIFICATIONS[selectedCertIdx] : null;

  return (
    <section
      id="certifications"
      className="scroll-mt-20 overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-7 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {t.certs.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t.certs.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCertIdx(0)}
            className="group inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-surface px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <ShieldCheck className="h-4 w-4 text-accent" />
            <span>
              {locale === "vi"
                ? "Xem hồ sơ 8 chứng nhận"
                : "Inspect All 8 Certificates"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>

      {/* Smooth Infinite Marquee with Official Emblem Images */}
      <div className="marquee-track relative mt-10 flex w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28" />

        <div className="animate-marquee flex w-max gap-5 py-2">
          {doubled.map((cert, idx) => {
            const realIdx = idx % CERTIFICATIONS.length;
            return (
              <button
                key={`${cert.code}-${idx}`}
                type="button"
                onClick={() => setSelectedCertIdx(realIdx)}
                className="group flex w-72 shrink-0 items-center gap-4 border border-[var(--border-hairline)] bg-surface px-5 py-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-bg p-1.5 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={cert.imageUrl}
                    alt={cert.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink transition-colors group-hover:text-accent">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                    {locale === "vi" ? cert.descVi : cert.descEn}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-primary tabular-data">
                      {cert.code}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent opacity-80 group-hover:opacity-100">
                      {locale === "vi" ? "Xem →" : "View →"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Certification Deep-Dive Drawer */}
      <DeepDiveDrawer
        open={selectedCertIdx !== null}
        onClose={() => setSelectedCertIdx(null)}
        eyebrow={
          locale === "vi"
            ? "Hồ sơ Tiêu chuẩn & Chứng nhận Xuất khẩu"
            : "Export Quality Certification Dossier"
        }
        title={activeCert ? activeCert.name : ""}
      >
        {activeCert && (
          <div className="space-y-6">
            {/* All 8 Emblems Selector Grid */}
            <div className="grid grid-cols-4 gap-2 border border-[var(--border-hairline)] bg-bg p-3">
              {CERTIFICATIONS.map((c, idx) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelectedCertIdx(idx)}
                  className={`flex flex-col items-center gap-1.5 border p-2 transition-all ${
                    selectedCertIdx === idx
                      ? "border-accent bg-surface shadow-sm"
                      : "border-transparent opacity-70 hover:border-[var(--border-hairline)] hover:opacity-100"
                  }`}
                >
                  <img
                    src={c.imageUrl}
                    alt={c.name}
                    className="h-10 w-10 object-contain"
                  />
                  <span className="line-clamp-1 text-[10px] font-bold text-ink">
                    {c.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Certificate Showcase */}
            <div className="flex flex-col items-center gap-5 border border-[var(--border-hairline)] bg-bg p-6 sm:flex-row">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-surface p-2">
                <img
                  src={activeCert.imageUrl}
                  alt={activeCert.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-center sm:text-left">
                <span className="font-mono text-xs font-bold text-accent tabular-data">
                  REGISTRATION: {activeCert.code}
                </span>
                <h4 className="mt-1 text-xl font-bold text-ink">
                  {activeCert.name}
                </h4>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-muted sm:justify-start">
                  <Building2 className="h-3.5 w-3.5 text-primary" />
                  <span>{activeCert.issuer}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-[var(--border-hairline)] bg-bg p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {locale === "vi" ? "Phạm vi áp dụng" : "Certified Scope"}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ink">
                  {locale === "vi" ? activeCert.scopeVi : activeCert.scopeEn}
                </p>
              </div>

              <div className="border border-[var(--border-hairline)] bg-bg p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {locale === "vi"
                    ? "Cam kết kiểm định & tuân thủ"
                    : "Compliance & Verification Details"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {locale === "vi" ? activeCert.detailVi : activeCert.detailEn}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>
                  {locale === "vi"
                    ? "Bản sao chứng nhận & COA được đính kèm theo từng lô hàng xuất khẩu."
                    : "Verified certificate copies & lab COAs are provided with every export lot."}
                </span>
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <button
                type="button"
                onClick={() => {
                  setSelectedCertIdx(null);
                  setCartOpen(true);
                }}
                className="btn-shimmer w-full bg-primary py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                style={{ color: "var(--primary-fg)" }}
              >
                {locale === "vi"
                  ? "Yêu cầu gửi bản sao Chứng nhận & Báo giá"
                  : "Request Certificate Copy & Quote"}
              </button>
            </div>
          </div>
        )}
      </DeepDiveDrawer>
    </section>
  );
}
