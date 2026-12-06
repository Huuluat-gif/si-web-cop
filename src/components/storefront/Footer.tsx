"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  UserCheck,
  Building2,
  Send,
  SlidersHorizontal,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const { config, locale, setCartOpen, submitRfq } = useSiteConfig();
  const t = getText(locale);
  const { brand } = config;

  const [quickEmail, setQuickEmail] = useState("");
  const [quickNote, setQuickNote] = useState("");
  const [quickSentId, setQuickSentId] = useState<string | null>(null);

  const socialEntries = [
    { label: "WhatsApp", url: brand.socials.whatsapp },
    { label: "Zalo", url: brand.socials.zalo },
    { label: "Facebook", url: brand.socials.facebook },
    { label: "LinkedIn", url: brand.socials.linkedin },
    { label: "Instagram", url: brand.socials.instagram },
    { label: "YouTube", url: brand.socials.youtube },
    { label: "TikTok", url: brand.socials.tiktok },
    ...(brand.customSocials ?? []).map((c) => ({
      label: c.label,
      url: c.url,
    })),
  ].filter((s) => s.url && s.url.trim().length > 0);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;
    const id = submitRfq({
      buyerName: quickEmail.split("@")[0] || "B2B Buyer",
      companyName: "Quick Footer Inquiry",
      email: quickEmail.trim(),
      phone: "",
      destinationPort: "TBD",
      incoterms: "FOB",
      message:
        quickNote.trim() || "Requested FOB/CIF export catalog & price list.",
    });
    setQuickSentId(id);
    setQuickEmail("");
    setQuickNote("");
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-white/10 bg-[#15251E] text-[#F5F3EE]"
    >
      {/* Top CTA Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#DFC4A3]">
                {brand.name}
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-normal text-white sm:text-4xl">
                {t.footer.quickRfqTitle}
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                {t.footer.quickRfqSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#9E6E3F] px-6 py-3.5 font-sans text-[14px] font-medium text-white transition-colors hover:bg-[#865B31] active:scale-[0.97]"
              >
                <Send className="h-4 w-4" strokeWidth={1.6} />
                <span>{t.footer.openCartBtn}</span>
              </button>

              {brand.socials.whatsapp && (
                <a
                  href={brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 px-6 py-3.5 font-sans text-[14px] font-medium text-white transition-colors hover:border-[#DFC4A3] hover:text-[#DFC4A3] active:scale-[0.97]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#DFC4A3]"
                    strokeWidth={1.6}
                  />
                  <span>{t.footer.whatsappBtn}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#DFC4A3]">
                {brand.mode === "company" ? (
                  <Building2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                ) : (
                  <UserCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
                )}
                {brand.mode === "company"
                  ? t.footer.modeCompany
                  : t.footer.modePersonal}
              </span>
            </div>

            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-white/70">
              {locale === "vi" ? brand.taglineVi : brand.taglineEn}
            </p>

            {brand.taxOrLicense && (
              <p className="mt-4 font-mono text-xs text-white/50">
                {brand.taxOrLicense}
              </p>
            )}

            {socialEntries.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {socialEntries.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-sans text-xs font-medium text-white/80 transition-colors hover:border-[#DFC4A3] hover:text-[#DFC4A3]"
                  >
                    <span>{s.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" strokeWidth={1.6} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#DFC4A3]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[14px] text-white/75">
              {config.sections.featured && (
                <li>
                  <Link href="/#featured" className="hover:text-white">
                    {t.nav.featured}
                  </Link>
                </li>
              )}
              {config.sections.about && (
                <li>
                  <Link href="/#about" className="hover:text-white">
                    {t.nav.about}
                  </Link>
                </li>
              )}
              {config.sections.collections && (
                <li>
                  <Link href="/collections" className="hover:text-white">
                    {t.nav.collections}
                  </Link>
                </li>
              )}
              {config.sections.logistics && (
                <li>
                  <Link href="/#logistics" className="hover:text-white">
                    {t.nav.logistics}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#DFC4A3]">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 font-sans text-sm text-white/75">
              {brand.contactPerson && (
                <li className="flex items-start gap-2.5">
                  <UserCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC4A3]"
                    strokeWidth={1.6}
                  />
                  <span className="font-medium text-white">
                    {brand.contactPerson}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC4A3]"
                  strokeWidth={1.6}
                />
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="hover:text-[#DFC4A3]"
                >
                  {brand.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC4A3]"
                  strokeWidth={1.6}
                />
                <span className="font-mono text-xs tabular-data">
                  {brand.contactPhone}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC4A3]"
                  strokeWidth={1.6}
                />
                <span>
                  {locale === "vi"
                    ? brand.contactAddressVi
                    : brand.contactAddressEn}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Price List Form */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#DFC4A3]">
              {locale === "vi" ? "Nhận Bảng Giá Nhanh" : "Quick FOB Price Desk"}
            </h3>
            {quickSentId ? (
              <div className="mt-5 rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-white">
                  <CheckCircle2
                    className="h-4 w-4 text-[#DFC4A3]"
                    strokeWidth={1.6}
                  />
                  <span className="font-mono">{quickSentId}</span>
                </div>
                <p className="mt-1.5 text-xs text-white/75">
                  {locale === "vi"
                    ? "Đã ghi nhận yêu cầu vào hộp thư RFQ (/admin)."
                    : "Logged to Admin RFQ Inbox. We will respond within 24h."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="mt-5 space-y-2.5">
                <input
                  required
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder={
                    locale === "vi" ? "Email công việc *" : "Business email *"
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 font-sans text-[13px] text-white placeholder:text-white/50 focus:border-[#DFC4A3] focus:outline-none"
                />
                <input
                  type="text"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  placeholder={
                    locale === "vi"
                      ? "Mặt hàng (VD: Benzoin, Dừa, Sacha Inchi...)"
                      : "Target item (e.g. Benzoin, Coconut, Sacha Inchi...)"
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 font-sans text-[13px] text-white placeholder:text-white/50 focus:border-[#DFC4A3] focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#9E6E3F] py-2.5 font-sans text-[13px] font-medium text-white transition-colors hover:bg-[#865B31] active:scale-[0.97]"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>
                    {locale === "vi" ? "Gửi Yêu Cầu" : "Request Price Sheet"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-sans text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}{" "}
            <span className="text-white">{brand.name}</span>.
          </p>
          <p>SI IMPORT &amp; EXPORT — VIETNAM</p>
        </div>
      </div>
    </footer>
  );
}
