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

  const getArticleImage = (idx: number, fallback: string) =>
    config.newsImages?.[idx] || fallback;

  const activeIdx = MARKET_NEWS.findIndex((n) => n.id === selectedNewsId);
  const activeArticle = activeIdx >= 0 ? MARKET_NEWS[activeIdx] : null;

  return (
    <section
      id="news"
      className="scroll-mt-20 border-t border-[#E5E2DA] bg-[#F8F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="border-b border-[#E5E2DA] pb-8"
        >
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#9E6E3F]">
            {t.news.eyebrow}
          </span>
          <h2 className="font-editorial mt-2.5 text-3xl font-normal text-[#1B2420] sm:text-5xl">
            {t.news.title}
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MARKET_NEWS.map((item, idx) => {
            const imgSrc = getArticleImage(idx, item.imageUrl);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                onClick={() => setSelectedNewsId(item.id)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E2DA] bg-white transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-[#BFCFC6] hover:shadow-[0_14px_32px_-14px_rgba(27,36,32,0.16)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#EFECE5]">
                  <img
                    src={imgSrc}
                    alt={locale === "vi" ? item.titleVi : item.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 font-sans text-[11px] font-semibold text-[#1F4334] backdrop-blur-sm">
                    {locale === "vi" ? item.tagVi : item.tagEn}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#808C86]">
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="font-sans">{item.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-[17px] font-semibold leading-snug text-[#1B2420] transition-colors group-hover:text-[#1F4334]">
                    {locale === "vi" ? item.titleVi : item.titleEn}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#53605A]">
                    {locale === "vi" ? item.summaryVi : item.summaryEn}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#1F4334] transition-colors group-hover:text-[#9E6E3F]">
                    <span>{t.news.readMore}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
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
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#808C86]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-[#1F4334]"
                  strokeWidth={1.6}
                />
                {activeArticle.date}
              </span>
              <span className="inline-flex items-center gap-1.5 font-sans">
                <Clock
                  className="h-3.5 w-3.5 text-[#1F4334]"
                  strokeWidth={1.6}
                />
                {activeArticle.readTime}
              </span>
            </div>

            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E5E2DA]">
              <img
                src={getArticleImage(activeIdx, activeArticle.imageUrl)}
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
                  className="text-sm leading-[1.85] text-[#1B2420]/90 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[#E5E2DA] pt-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedNewsId(null);
                  setCartOpen(true);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F4334] py-3.5 font-sans text-sm font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.6} />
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
