"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock, FileText } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { MARKET_NEWS } from "@/data/defaults";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MarketNews() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  if (!config.sections.news) return null;

  const activeArticle =
    MARKET_NEWS.find((n) => n.id === selectedNewsId) || null;

  return (
    <section
      id="news"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="border-b border-[var(--border-hairline)] pb-8"
        >
          <span className="swiss-label text-[var(--accent-primary)]">
            06 / {t.news.eyebrow}
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-5xl">
            {t.news.title}
          </h2>
        </motion.div>

        <div className="mt-10 grid border-l border-t border-[var(--border-hairline)] bg-[var(--bg-card)] md:grid-cols-3">
          {MARKET_NEWS.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedNewsId(item.id)}
              className="group flex cursor-pointer flex-col border-b border-r border-[var(--border-hairline)] transition-colors hover:bg-[var(--bg-canvas)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <img
                  src={item.imageUrl}
                  alt={locale === "vi" ? item.titleVi : item.titleEn}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="swiss-label absolute left-3 top-3 border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 text-[var(--ink-primary)]">
                  {locale === "vi" ? item.tagVi : item.tagEn}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="swiss-label flex items-center gap-3 text-[var(--ink-muted)]">
                  <span>{item.date}</span>
                  <span>/</span>
                  <span>{item.readTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-medium leading-snug text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                  {locale === "vi" ? item.titleVi : item.titleEn}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {locale === "vi" ? item.summaryVi : item.summaryEn}
                </p>
                <div className="swiss-label mt-5 inline-flex items-center gap-1.5 text-[var(--status-organic)] transition-colors group-hover:text-[var(--accent-primary)]">
                  <span>{t.news.readMore}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Market Report Deep-Dive Reader Drawer */}
      <DeepDiveDrawer
        open={activeArticle !== null}
        onClose={() => setSelectedNewsId(null)}
        eyebrow={
          activeArticle
            ? locale === "vi"
              ? activeArticle.tagVi
              : activeArticle.tagEn
            : ""
        }
        title={
          activeArticle
            ? locale === "vi"
              ? activeArticle.titleVi
              : activeArticle.titleEn
            : ""
        }
      >
        {activeArticle && (
          <div className="space-y-6">
            <div className="swiss-label flex flex-wrap items-center gap-4 text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                {activeArticle.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                {activeArticle.readTime}
              </span>
            </div>

            <div className="aspect-[16/9] overflow-hidden border border-[var(--border-hairline)]">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.titleVi}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {(locale === "vi"
                ? activeArticle.bodyVi
                : activeArticle.bodyEn
              ).map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-[1.85] text-[var(--ink-primary)]/90 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedNewsId(null);
                  setCartOpen(true);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--accent-primary)] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {locale === "vi"
                    ? "Nhận báo giá cập nhật theo thị trường hiện tại"
                    : "Request Live Market Quote"}
                </span>
              </button>
            </div>
          </div>
        )}
      </DeepDiveDrawer>
    </section>
  );
}
