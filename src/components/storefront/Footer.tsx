"use client";

import React from "react";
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
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const { brand } = config;

  const socialEntries = [
    { label: "WhatsApp", url: brand.socials.whatsapp },
    { label: "Zalo", url: brand.socials.zalo },
    { label: "Facebook", url: brand.socials.facebook },
    { label: "LinkedIn", url: brand.socials.linkedin },
    { label: "Instagram", url: brand.socials.instagram },
    { label: "YouTube", url: brand.socials.youtube },
    { label: "TikTok", url: brand.socials.tiktok },
  ].filter((s) => s.url && s.url.trim().length > 0);

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[#141413] text-[#FAF9F6]"
    >
      {/* Swiss Editorial CTA Band */}
      <div className="border-b border-white/15">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="swiss-label text-[var(--accent-primary)]">
                07 / {brand.name}
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-normal text-[#FAF9F6] sm:text-4xl">
                {t.footer.quickRfqTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/70 sm:text-base">
                {t.footer.quickRfqSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-none bg-[var(--accent-primary)] px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.footer.openCartBtn}</span>
              </button>

              {brand.socials.whatsapp && (
                <a
                  href={brand.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-none border border-white/25 px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] active:scale-[0.98]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                  <span>{t.footer.whatsappBtn}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Corporate Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <div className="mt-2.5">
              <span className="swiss-label inline-flex items-center gap-1.5 text-[var(--accent-primary)]">
                {brand.mode === "company" ? (
                  <Building2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                ) : (
                  <UserCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                )}
                {brand.mode === "company"
                  ? t.footer.modeCompany
                  : t.footer.modePersonal}
              </span>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF9F6]/70">
              {locale === "vi" ? brand.taglineVi : brand.taglineEn}
            </p>

            {brand.taxOrLicense && (
              <p className="swiss-label mt-4 text-[#FAF9F6]/50">
                {brand.taxOrLicense}
              </p>
            )}

            {socialEntries.length > 0 && (
              <div className="mt-7">
                <p className="swiss-label text-[#FAF9F6]/55">
                  {t.footer.socialHeading}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialEntries.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-none border border-white/15 px-3 py-1.5 font-mono text-[11px] font-medium text-[#FAF9F6]/85 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <span>{s.label}</span>
                      <ExternalLink
                        className="h-3 w-3 opacity-60"
                        strokeWidth={1.5}
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-4">
            <h3 className="swiss-label text-[var(--accent-primary)]">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#FAF9F6]/75">
              {brand.contactPerson && (
                <li className="flex items-start gap-3">
                  <UserCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                  <span className="font-medium text-[#FAF9F6]">
                    {brand.contactPerson}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="hover:text-[var(--accent-primary)]"
                >
                  {brand.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <span className="font-mono text-xs tabular-data">
                  {brand.contactPhone}
                </span>
              </li>
              {brand.whatsappOrZalo && (
                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                  <span className="font-mono text-xs tabular-data">
                    WhatsApp / Zalo: {brand.whatsappOrZalo}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <span>
                  {locale === "vi"
                    ? brand.contactAddressVi
                    : brand.contactAddressEn}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="swiss-label text-[var(--accent-primary)]">
              {t.footer.quickLinks}
            </h3>
            <ul className="swiss-label mt-5 space-y-3 text-[#FAF9F6]/75">
              {config.sections.featured && (
                <li>
                  <Link
                    href="/#featured"
                    className="hover:text-[var(--accent-primary)]"
                  >
                    {t.nav.featured}
                  </Link>
                </li>
              )}
              {config.sections.about && (
                <li>
                  <Link
                    href="/#about"
                    className="hover:text-[var(--accent-primary)]"
                  >
                    {t.nav.about}
                  </Link>
                </li>
              )}
              {config.sections.collections && (
                <li>
                  <Link
                    href="/collections"
                    className="hover:text-[var(--accent-primary)]"
                  >
                    {t.nav.collections}
                  </Link>
                </li>
              )}
              {config.sections.logistics && (
                <li>
                  <Link
                    href="/#logistics"
                    className="hover:text-[var(--accent-primary)]"
                  >
                    {t.nav.logistics}
                  </Link>
                </li>
              )}
              <li className="pt-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-none border border-white/20 px-4 py-2 text-[#FAF9F6] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t.nav.admin} (/admin)</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="swiss-label mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-[#FAF9F6]/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}{" "}
            <span className="text-[#FAF9F6]/85">{brand.name}</span>.
          </p>
          <p>INTERNATIONAL B2B AGRICULTURAL EXPORT</p>
        </div>
      </div>
    </footer>
  );
}
