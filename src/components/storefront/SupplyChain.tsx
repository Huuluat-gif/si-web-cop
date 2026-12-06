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
const DEFAULT_STEP_IMAGES = [
  "/images/logistics-sourcing.jpg",
  "/images/logistics-qc.jpg",
  "/images/logistics-packaging.jpg",
  "/images/logistics-container.jpg",
  "/images/logistics-delivery.jpg",
];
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

  const stepImages =
    config.logisticsImages && config.logisticsImages.length > 0
      ? config.logisticsImages
      : DEFAULT_STEP_IMAGES;

  const activeStep =
    selectedStepIdx !== null ? t.logistics.steps[selectedStepIdx] : null;
  const activeDetail =
    selectedStepIdx !== null ? STEP_DEEP_DIVE[selectedStepIdx] : null;

  return (
    <section
      id="logistics"
      className="scroll-mt-20 border-y border-[#E5E2DA] bg-[#EFECE5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Sticky Storytelling Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="swiss-label text-[#1F4334]">
              {locale === "vi"
                ? "CHUỖI CUNG ỨNG & LOGISTICS"
                : "SUPPLY CHAIN & LOGISTICS"}
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-normal text-[#1B2420] sm:text-5xl">
              {t.logistics.title}
            </h2>
            <p className="mt-5 max-w-[46ch] font-sans text-sm leading-relaxed text-[#53605A] sm:text-base">
              {t.logistics.subtitle}
            </p>

            <div className="mt-7 border border-[#E5E2DA] bg-[#FFFFFF] p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4334]"
                  strokeWidth={1.5}
                />
                <p className="font-sans text-xs leading-relaxed text-[#53605A] sm:text-sm">
                  {t.logistics.liveTracking}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedStepIdx(0)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#1B2420] bg-[#1B2420] px-5 py-3 font-sans text-[13px] font-medium text-[#FFFFFF] transition-colors hover:border-[#1F4334] hover:bg-[#1F4334] active:scale-[0.97]"
            >
              <span>
                {locale === "vi"
                  ? "Xem quy trình & Bộ chứng từ"
                  : "Inspect Full SOP & Export Docs"}
              </span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Right Column: Clean Vertical Steps separated by 1px #E5E2DA hairlines */}
          <div className="divide-y divide-[#E5E2DA] border-y border-[#E5E2DA] lg:col-span-7">
            {t.logistics.steps.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || Sprout;
              const stepImg =
                stepImages[idx] ||
                DEFAULT_STEP_IMAGES[idx] ||
                "/images/logistics-sourcing.jpg";

              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStepIdx(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group grid w-full items-center gap-6 py-8 text-left transition-colors hover:bg-[#F8F7F3]/60 sm:grid-cols-12 sm:px-4"
                >
                  <div className="sm:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-[#1F4334] tabular-data">
                        {item.step}
                      </span>
                      <span className="h-[1px] w-6 bg-[#E5E2DA]" />
                      <Icon
                        className="h-4 w-4 text-[#1F4334]"
                        strokeWidth={1.5}
                      />
                      <span className="swiss-label text-[#1F4334]">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-2xl font-normal text-[#1B2420] transition-colors group-hover:text-[#1F4334]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#53605A]">
                      {item.desc}
                    </p>

                    <span className="swiss-label mt-4 inline-flex items-center gap-1 text-[#1B2420] transition-colors group-hover:text-[#1F4334]">
                      <span>{locale === "vi" ? "Xem chi tiết SOP" : "View Step SOP"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  {/* aspect-[3/2] Contextual Image */}
                  <div className="aspect-[3/2] overflow-hidden rounded-xl border border-[#E5E2DA] bg-[#FFFFFF] sm:col-span-5">
                    <img
                      src={stepImg}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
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
            <div className="flex flex-wrap gap-1.5 border border-[#E5E2DA] bg-[#F8F7F3] p-2">
              {t.logistics.steps.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setSelectedStepIdx(idx)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    selectedStepIdx === idx
                      ? "bg-[#1F4334] text-[#FFFFFF]"
                      : "text-[#53605A] hover:text-[#1B2420]"
                  }`}
                >
                  {st.step}. {st.title}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="swiss-label inline-flex items-center gap-1.5 border border-[#E5E2DA] bg-[#F8F7F3] px-3.5 py-2 text-[#1B2420]">
                <Clock
                  className="h-3.5 w-3.5 text-[#1F4334]"
                  strokeWidth={1.5}
                />
                {locale === "vi" ? "Thời gian:" : "Lead Time:"}{" "}
                <strong>
                  {locale === "vi"
                    ? activeDetail.leadTimeVi
                    : activeDetail.leadTimeEn}
                </strong>
              </span>
              <span className="swiss-label border border-[#1F4334]/40 bg-[#1F4334]/10 px-3.5 py-2 text-[#1F4334]">
                {activeStep.metric}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#53605A]">
              {activeStep.desc}
            </p>

            <div>
              <h4 className="swiss-label flex items-center gap-2 text-[#1B2420]">
                <FileText
                  className="h-4 w-4 text-[#1F4334]"
                  strokeWidth={1.5}
                />
                <span>
                  {locale === "vi"
                    ? "Tiêu chuẩn vận hành & Kiểm soát chất lượng"
                    : "Operational Standards & Quality Checkpoints"}
                </span>
              </h4>
              <ul className="mt-3 divide-y divide-[#E5E2DA] border border-[#E5E2DA] bg-[#F8F7F3]">
                {(locale === "vi"
                  ? activeDetail.checksVi
                  : activeDetail.checksEn
                ).map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-4 text-sm leading-relaxed text-[#1B2420]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4334]"
                      strokeWidth={1.5}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E5E2DA] pt-5">
              <button
                type="button"
                onClick={() => {
                  setSelectedStepIdx(null);
                  setCartOpen(true);
                }}
                className="w-full rounded-xl bg-[#1F4334] py-3.5 font-sans text-[14px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#163226] active:scale-[0.97]"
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
