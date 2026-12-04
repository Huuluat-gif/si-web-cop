"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sprout,
  Microscope,
  PackageCheck,
  Ship,
  FileCheck2,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  FileText,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { getText } from "@/data/i18n";
import { DeepDiveDrawer } from "./DeepDiveDrawer";

const STEP_ICONS = [Sprout, Microscope, PackageCheck, Ship, FileCheck2];

const STEP_DEEP_DIVE = [
  {
    leadTimeVi: "3 – 5 ngày",
    leadTimeEn: "3 – 5 days",
    checksVi: [
      "Thu hoạch đúng độ chín sinh học tại vùng trồng liên kết (Đắk Lắk, Bến Tre, Bình Phước, Yên Bái).",
      "Gắn mã lô (Batch ID) và lưu tọa độ GPS Polygon phục vụ truy xuất nguồn gốc EUDR.",
      "Sơ chế làm sạch bước đầu ngay tại trạm thu mua để giữ độ tươi nguyên bản.",
    ],
    checksEn: [
      "Harvested at peak maturity across contracted farm zones (Dak Lak, Ben Tre, Binh Phuoc, Yen Bai).",
      "Assigned unique Batch ID with GPS polygon coordinates for EUDR traceability.",
      "Initial cleaning and grading at origin stations to preserve natural quality.",
    ],
  },
  {
    leadTimeVi: "2 – 3 ngày",
    leadTimeEn: "2 – 3 days",
    checksVi: [
      "Phân loại kích cỡ bằng máy bắn màu quang học (Optical Color Sorter) & sàng tiêu chuẩn.",
      "Kiểm định độ ẩm, tạp chất, vi sinh (E.coli, Salmonella), Aflatoxin & dư lượng thuốc BVTV (EU/FDA MRL).",
      "Phát hành Chứng thư phân tích chất lượng (COA) nội bộ và mời giám định độc lập SGS / Vinacontrol.",
    ],
    checksEn: [
      "Optical color sorting and precision mechanical sizing.",
      "Lab testing for moisture, impurities, microbiology (E.coli, Salmonella), Aflatoxin & EU/FDA MRL limits.",
      "Internal COA issuance plus optional independent SGS / Vinacontrol pre-shipment inspection.",
    ],
  },
  {
    leadTimeVi: "2 – 4 ngày",
    leadTimeEn: "2 – 4 days",
    checksVi: [
      "Đóng gói Bulk: Bao đay 60kg lót GrainPro, Bao Kraft 4 lớp lót PE 25kg, Bao Jumbo 500–1000kg.",
      "Đóng gói Bán lẻ OEM / Private Label: Túi Zip, hộp giấy, lon thiếc, khắc laser logo trên bát dừa/gỗ.",
      "Đóng pallet chuẩn ISPM-15 đã xử lý hun trùng nhiệt và chèn túi hút ẩm container chuyên dụng.",
    ],
    checksEn: [
      "Bulk packing: 60kg GrainPro-lined jute sacks, 4-ply 25kg Kraft bags, 500–1000kg Jumbo bags.",
      "OEM / Private Label: Retail zip pouches, gift cartons, tin cans, laser logo engraving.",
      "ISPM-15 heat-treated pallets paired with container desiccant poles against condensation.",
    ],
  },
  {
    leadTimeVi: "14 – 32 ngày (Tùy tuyến)",
    leadTimeEn: "14 – 32 days (Route dependent)",
    checksVi: [
      "Ký hợp đồng cước trực tiếp với Maersk, MSC, ONE, CMA CGM & các hãng hàng không vận tải hàng mẫu.",
      "Hỗ trợ linh hoạt container khô 20ft/40ft HC, container lạnh (Reefer) và hàng lẻ ghép container (LCL).",
      "Cập nhật số vận đơn (B/L), lịch tàu ETD/ETA và theo dõi hành trình container theo thời gian thực.",
    ],
    checksEn: [
      "Direct carrier allocations with Maersk, MSC, ONE, CMA CGM and express air freight for samples.",
      "Flexible 20ft/40ft HC dry containers, Reefers, and consolidated LCL shipments.",
      "Live B/L tracking, vessel ETD/ETA updates, and port arrival alerts.",
    ],
  },
  {
    leadTimeVi: "24 – 48 giờ sau tàu chạy",
    leadTimeEn: "24 – 48h post-ETD",
    checksVi: [
      "Bộ chứng từ đầy đủ: Commercial Invoice, Packing List, Bill of Lading (Original / Telex Release).",
      "Chứng nhận xuất xứ ưu đãi thuế quan: C/O Form EUR.1 (EVFTA), Form D, Form E, Form AK, Form AJ.",
      "Chứng thư Kiểm dịch thực vật (Phytosanitary), Hun trùng (Fumigation), Health Certificate & COA.",
    ],
    checksEn: [
      "Complete export set: Commercial Invoice, Packing List, Bill of Lading (Original / Telex Release).",
      "Preferential Certificates of Origin: EUR.1 (EVFTA), Form D, Form E, Form AK, Form AJ.",
      "Phytosanitary Certificate, Fumigation Certificate, Health Certificate & SGS COA.",
    ],
  },
];

export function SupplyChain() {
  const { config, locale, setCartOpen } = useSiteConfig();
  const t = getText(locale);
  const [selectedStepIdx, setSelectedStepIdx] = useState<number | null>(null);

  if (!config.sections.logistics) return null;

  const activeStep =
    selectedStepIdx !== null ? t.logistics.steps[selectedStepIdx] : null;
  const activeDetail =
    selectedStepIdx !== null ? STEP_DEEP_DIVE[selectedStepIdx] : null;

  return (
    <section
      id="logistics"
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {t.logistics.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              {t.logistics.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {t.logistics.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedStepIdx(0)}
            className="group inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-bg px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span>
              {locale === "vi"
                ? "Xem chi tiết quy trình & chứng từ"
                : "Inspect Full SOP & Export Docs"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>

        {/* Architectural 5-Column Hairline Grid — Click any step to Deep-Dive */}
        <div className="mt-12 grid border border-[var(--border-hairline)] bg-bg md:grid-cols-2 lg:grid-cols-5">
          {t.logistics.steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || Sprout;
            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setSelectedStepIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ backgroundColor: "rgb(var(--card-rgb))" }}
                className="group relative flex flex-col border-b border-r border-[var(--border-hairline)] p-6 text-left transition-colors lg:border-b-0 lg:last:border-r-0"
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center bg-primary transition-transform duration-300 group-hover:scale-105"
                    style={{ color: "var(--primary-fg)" }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-accent tabular-data">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-base font-bold text-ink transition-colors group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.desc}
                </p>

                <div className="mt-6 flex w-full items-center justify-between border-t border-[var(--border-hairline)] pt-3.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {item.metric}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary opacity-75 transition-opacity group-hover:opacity-100">
                    {locale === "vi" ? "Xem thêm" : "Details"}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Supply Chain SOP Deep-Dive Drawer */}
      <DeepDiveDrawer
        open={selectedStepIdx !== null}
        onClose={() => setSelectedStepIdx(null)}
        eyebrow={
          activeStep
            ? `STEP ${activeStep.step} — FARM TO PORT SOP`
            : "SUPPLY CHAIN"
        }
        title={activeStep ? activeStep.title : ""}
      >
        {activeStep && activeDetail && (
          <div className="space-y-6">
            {/* Step Switcher Tabs inside Drawer */}
            <div className="flex flex-wrap gap-1.5 border border-[var(--border-hairline)] bg-bg p-2">
              {t.logistics.steps.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setSelectedStepIdx(idx)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                    selectedStepIdx === idx
                      ? "bg-primary text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {st.step}. {st.title}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-bg px-3.5 py-2 text-xs font-semibold text-ink">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {locale === "vi" ? "Thời gian chuẩn:" : "Standard Lead Time:"}{" "}
                <strong>
                  {locale === "vi"
                    ? activeDetail.leadTimeVi
                    : activeDetail.leadTimeEn}
                </strong>
              </span>
              <span className="border border-accent/30 bg-accent/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-accent">
                {activeStep.metric}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              {activeStep.desc}
            </p>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-ink">
                <FileText className="h-4 w-4 text-accent" />
                <span>
                  {locale === "vi"
                    ? "Tiêu chuẩn vận hành & Kiểm soát chất lượng"
                    : "Operational Standards & Quality Checkpoints"}
                </span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {(locale === "vi"
                  ? activeDetail.checksVi
                  : activeDetail.checksEn
                ).map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 border border-[var(--border-hairline)] bg-bg p-4 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-5">
              <button
                type="button"
                onClick={() => {
                  setSelectedStepIdx(null);
                  setCartOpen(true);
                }}
                className="btn-shimmer w-full bg-accent py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                style={{ color: "var(--accent-fg)" }}
              >
                {locale === "vi"
                  ? "Nhận lịch tàu & Báo giá FOB / CIF chi tiết"
                  : "Request Vessel Schedule & FOB / CIF Quote"}
              </button>
            </div>
          </div>
        )}
      </DeepDiveDrawer>
    </section>
  );
}
