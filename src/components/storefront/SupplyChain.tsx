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
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      className="scroll-mt-20 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="swiss-label text-[var(--accent-primary)]">
              04 / {t.logistics.eyebrow}
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-normal text-[var(--ink-primary)] sm:text-5xl">
              {t.logistics.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.logistics.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedStepIdx(0)}
            className="group inline-flex items-center gap-2 rounded-none border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[#FAF9F6] active:scale-[0.98]"
          >
            <CheckCircle2
              className="h-4 w-4 text-[var(--accent-primary)]"
              strokeWidth={1.5}
            />
            <span>
              {locale === "vi"
                ? "Xem chi tiết quy trình & chứng từ"
                : "Inspect Full SOP & Export Docs"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </motion.div>

        {/* Flat Exposed 5-Column Swiss Grid */}
        <div className="mt-10 grid border-l border-t border-[var(--border-hairline)] bg-[var(--bg-card)] md:grid-cols-2 lg:grid-cols-5">
          {t.logistics.steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || Sprout;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setSelectedStepIdx(idx)}
                className="group flex flex-col border-b border-r border-[var(--border-hairline)] p-6 text-left transition-colors hover:bg-[var(--bg-canvas)]"
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--status-organic)] transition-colors group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <span className="swiss-label text-[var(--accent-primary)]">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-base font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {item.desc}
                </p>

                <div className="swiss-label mt-6 flex w-full items-center justify-between border-t border-[var(--border-hairline)] pt-3.5">
                  <span className="text-[var(--status-organic)]">
                    {item.metric}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    strokeWidth={1.5}
                  />
                </div>
              </button>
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
            ? `STEP ${activeStep.step} / FARM TO PORT SOP`
            : "SUPPLY CHAIN"
        }
        title={activeStep ? activeStep.title : ""}
      >
        {activeStep && activeDetail && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2">
              {t.logistics.steps.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setSelectedStepIdx(idx)}
                  className={`rounded-none px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    selectedStepIdx === idx
                      ? "bg-[var(--status-organic)] text-[#FAF9F6]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {st.step}. {st.title}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="swiss-label inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[var(--ink-primary)]">
                <Clock
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                {locale === "vi" ? "Thời gian:" : "Lead Time:"}{" "}
                <strong>
                  {locale === "vi"
                    ? activeDetail.leadTimeVi
                    : activeDetail.leadTimeEn}
                </strong>
              </span>
              <span className="swiss-label border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-3.5 py-2 text-[var(--accent-primary)]">
                {activeStep.metric}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeStep.desc}
            </p>

            <div>
              <h4 className="swiss-label flex items-center gap-2 text-[var(--ink-primary)]">
                <FileText
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <span>
                  {locale === "vi"
                    ? "Tiêu chuẩn vận hành & Kiểm soát chất lượng"
                    : "Operational Standards & Quality Checkpoints"}
                </span>
              </h4>
              <ul className="mt-3 divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                {(locale === "vi"
                  ? activeDetail.checksVi
                  : activeDetail.checksEn
                ).map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-4 text-sm leading-relaxed text-[var(--ink-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-organic)]"
                      strokeWidth={1.5}
                    />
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
                className="w-full rounded-none bg-[var(--accent-primary)] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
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
