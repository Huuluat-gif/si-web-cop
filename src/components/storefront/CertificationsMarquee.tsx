"use client";

import React, { useState } from "react";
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
      className="scroll-mt-20 overflow-hidden bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 border-b border-[var(--border-hairline)] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="swiss-label text-[var(--accent-primary)]">
              05 / {t.certs.eyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-4xl">
              {t.certs.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCertIdx(0)}
            className="group inline-flex items-center gap-2 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[#FAF9F6] active:scale-[0.98]"
          >
            <ShieldCheck
              className="h-4 w-4 text-[var(--accent-primary)]"
              strokeWidth={1.5}
            />
            <span>
              {locale === "vi"
                ? "Xem hồ sơ 8 chứng nhận"
                : "Inspect All 8 Certificates"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Flat Hairline Infinite Marquee with Official Emblem Images */}
      <div className="marquee-track relative mt-10 flex w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent sm:w-28" />

        <div className="animate-marquee flex w-max gap-4 py-1 will-change-transform">
          {doubled.map((cert, idx) => {
            const realIdx = idx % CERTIFICATIONS.length;
            return (
              <button
                key={`${cert.code}-${idx}`}
                type="button"
                onClick={() => setSelectedCertIdx(realIdx)}
                className="group flex w-72 shrink-0 items-center gap-4 border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-4 text-left transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)]/55"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1.5">
                  <img
                    src={cert.imageUrl}
                    alt={cert.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                    {locale === "vi" ? cert.descVi : cert.descEn}
                  </p>
                  <div className="swiss-label mt-2 flex items-center justify-between">
                    <span className="text-[var(--status-organic)]">
                      {cert.code}
                    </span>
                    <span className="text-[var(--accent-primary)]">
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
            <div className="grid grid-cols-4 gap-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
              {CERTIFICATIONS.map((c, idx) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelectedCertIdx(idx)}
                  className={`flex flex-col items-center gap-1.5 border p-2 transition-colors ${
                    selectedCertIdx === idx
                      ? "border-[var(--accent-primary)] bg-[var(--bg-card)]"
                      : "border-transparent opacity-70 hover:border-[var(--border-hairline)] hover:opacity-100"
                  }`}
                >
                  <img
                    src={c.imageUrl}
                    alt={c.name}
                    className="h-10 w-10 object-contain"
                  />
                  <span className="line-clamp-1 font-mono text-[10px] font-medium text-[var(--ink-primary)]">
                    {c.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col items-center gap-5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:flex-row">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-card)] p-2">
                <img
                  src={activeCert.imageUrl}
                  alt={activeCert.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-center sm:text-left">
                <span className="swiss-label text-[var(--accent-primary)]">
                  REGISTRATION / {activeCert.code}
                </span>
                <h4 className="font-editorial mt-1 text-2xl font-normal text-[var(--ink-primary)]">
                  {activeCert.name}
                </h4>
                <p className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-[var(--ink-secondary)] sm:justify-start">
                  <Building2
                    className="h-3.5 w-3.5 text-[var(--status-organic)]"
                    strokeWidth={1.5}
                  />
                  <span>{activeCert.issuer}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <p className="swiss-label text-[var(--accent-primary)]">
                  {locale === "vi" ? "Phạm vi áp dụng" : "Certified Scope"}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink-primary)]">
                  {locale === "vi" ? activeCert.scopeVi : activeCert.scopeEn}
                </p>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <p className="swiss-label text-[var(--status-organic)]">
                  {locale === "vi"
                    ? "Cam kết kiểm định & tuân thủ"
                    : "Compliance & Verification Details"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {locale === "vi" ? activeCert.detailVi : activeCert.detailEn}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[var(--status-organic)]">
                <CheckCircle2
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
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
                className="w-full rounded-none bg-[var(--status-organic)] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--ink-primary)] active:scale-[0.98]"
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
