"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Compass, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ORIGIN_PILLS = [
  {
    id: "sacha",
    colId: "col-sacha-inchi",
    regionEn: "Central Highlands",
    regionVi: "Tây Nguyên",
    cropEn: "Sacha Inchi Superfood",
    cropVi: "Hạt & Dầu Sacha Inchi",
  },
  {
    id: "coconut",
    colId: "col-coconut",
    regionEn: "Ben Tre Delta",
    regionVi: "Bến Tre",
    cropEn: "Organic Coconut",
    cropVi: "Dừa Xuất Khẩu",
  },
  {
    id: "benzoin",
    colId: "col-benzoin",
    regionEn: "Northwest Forests",
    regionVi: "Tây Bắc",
    cropEn: "Siam Benzoin Resin",
    cropVi: "Nhựa Cánh Kiến Trắng",
  },
  {
    id: "seaweed",
    colId: "col-seaweed",
    regionEn: "Khanh Hoa Coast",
    regionVi: "Khánh Hòa",
    cropEn: "Marine Seaweed",
    cropVi: "Rong Biển & Rong Nho",
  },
];

const POLLEN_DOTS = [
  { left: "14%", top: "68%", size: 4, delay: "0s", dur: "6.4s", mobile: true },
  { left: "26%", top: "42%", size: 3, delay: "1.4s", dur: "7.2s", mobile: false },
  { left: "40%", top: "74%", size: 4, delay: "0.7s", dur: "5.8s", mobile: false },
  { left: "54%", top: "28%", size: 3, delay: "2.1s", dur: "6.9s", mobile: true },
  { left: "68%", top: "66%", size: 4, delay: "0.3s", dur: "7.5s", mobile: false },
  { left: "82%", top: "38%", size: 4, delay: "1.8s", dur: "6.1s", mobile: true },
];

/**
 * Zero-lag GPU-composited 3D Botanical Bridge connecting Featured Products (#F8F7F3)
 * and About Us (#F3F1EB):
 * - Zero heavy CSS filter:blur() layers (uses smooth radial-gradients instead)
 * - Auto-pauses all CSS animations when scrolled off-screen via useInView
 * - Pure compositor transform sheen & 3D tilt (desktop fine pointer only)
 */
export function BotanicalBridge() {
  const { config, locale } = useSiteConfig();
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { margin: "120px 0px" });
  const logoSrc = config.brand.logoUrl || "/images/logo-si.png";

  // Scroll-linked parallax across botanical depth planes (GPU transform only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftLeafY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const rightLeafY = useTransform(scrollYProgress, [0, 1], [-22, 30]);
  const emblemTilt = useTransform(scrollYProgress, [0, 0.5, 1], [-4.5, 0, 4.5]);

  // Desktop mouse-only smooth 3D pointer tilt & pure-transform specular sheen
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 170,
    damping: 24,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 170,
    damping: 24,
  });
  const sheenShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-120, 120]), {
    stiffness: 150,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const pauseStyle: React.CSSProperties | undefined = isInView
    ? undefined
    : { animationPlayState: "paused" };

  const tickerItems =
    locale === "vi"
      ? [
          "THU MUA TRỰC TIẾP TẠI VÙNG NGUYÊN LIỆU",
          "SACHA INCHI ÉP LẠNH TÂY NGUYÊN",
          "DỪA HỮU CƠ BẾN TRE",
          "NHỰA CÁNH KIẾN TRẮNG TÂY BẮC",
          "RONG BIỂN & TRÁI CÂY SẤY XUẤT KHẨU",
          "CHUẨN ISO 22000 • HACCP • TRUY XUẤT 100%",
        ]
      : [
          "DIRECT FARM-GATE SOURCING",
          "HIGHLAND COLD-PRESSED SACHA INCHI",
          "BEN TRE ORGANIC COCONUT",
          "SIAM BENZOIN BOTANICAL RESIN",
          "MARINE SEAWEED & TROPICAL FRUITS",
          "ISO 22000 • HACCP • 100% TRACEABLE",
        ];

  return (
    <section
      ref={sectionRef}
      aria-label={
        locale === "vi"
          ? "Vùng nguyên liệu nông sản Việt Nam"
          : "Vietnamese Botanical Origins"
      }
      style={{ contain: "layout paint" }}
      className="relative overflow-hidden bg-gradient-to-b from-[#132920] via-[#1B3B2E] to-[#12261E] text-white"
    >
      {/* TOP ORGANIC LAYERED CONTOUR SEAM — blends from #F8F7F3 (Featured Products) */}
      <div className="pointer-events-none relative -mt-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-[74px]"
        >
          <path
            d="M0,0 L1440,0 L1440,48 C1220,84 1020,24 760,52 C500,80 260,18 0,58 Z"
            fill="#F8F7F3"
            fillOpacity="0.22"
          />
          <path
            d="M0,42 C320,8 560,72 860,36 C1120,4 1300,52 1440,32"
            fill="none"
            stroke="#DFC4A3"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <path
            d="M0,0 L1440,0 L1440,30 C1180,74 960,12 680,44 C420,74 180,14 0,44 Z"
            fill="#F8F7F3"
          />
        </svg>
      </div>

      {/* ZERO-BLUR AMBIENT RADIAL SUNLIGHT GLOW (pure gradient, zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_48%,rgba(223,196,163,0.16)_0%,rgba(51,115,87,0.12)_48%,transparent_76%)]"
      />

      {/* FLOATING GOLDEN BOTANICAL POLLEN (auto-pauses off-screen; reduced count on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {POLLEN_DOTS.map((dot, idx) => (
          <span
            key={idx}
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animation: `botanical-pollen ${dot.dur} ease-in-out ${dot.delay} infinite`,
              animationPlayState: isInView ? "running" : "paused",
            }}
            className={`${
              dot.mobile ? "block" : "hidden sm:block"
            } absolute rounded-full bg-[#DFC4A3]/90 will-change-transform`}
          />
        ))}
      </div>

      {/* LEFT 3D-PARALLAX BOTANICAL TROPICAL FRONDS */}
      <motion.div
        style={{ y: leftLeafY }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-6 z-0 w-44 opacity-55 will-change-transform sm:left-0 sm:w-64 lg:w-80 lg:opacity-75"
      >
        <svg
          viewBox="0 0 320 340"
          fill="none"
          style={pauseStyle}
          className="animate-botanical-sway-left h-auto w-full"
        >
          <path
            d="M14 332 C42 248 92 170 198 76"
            stroke="#DFC4A3"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M66 244 C32 204 20 156 34 114 C64 148 82 192 66 244 Z"
            fill="#2E604B"
            fillOpacity="0.72"
            stroke="#88B59F"
            strokeOpacity="0.3"
          />
          <path
            d="M96 202 C68 152 68 96 96 52 C122 98 124 152 96 202 Z"
            fill="#24503E"
            fillOpacity="0.82"
            stroke="#DFC4A3"
            strokeOpacity="0.32"
          />
          <path
            d="M132 154 C118 106 132 58 168 24 C180 72 168 118 132 154 Z"
            fill="#326B54"
            fillOpacity="0.76"
            stroke="#DFC4A3"
            strokeOpacity="0.35"
          />
          <path
            d="M114 218 C160 198 214 198 258 220 C216 244 162 246 114 218 Z"
            fill="#214A39"
            fillOpacity="0.78"
            stroke="#88B59F"
            strokeOpacity="0.28"
          />
          <path
            d="M148 168 C196 144 248 144 290 162 C250 186 196 190 148 168 Z"
            fill="#2C5E49"
            fillOpacity="0.72"
            stroke="#DFC4A3"
            strokeOpacity="0.28"
          />
          <path
            d="M28 326 C84 282 140 250 232 238"
            stroke="#DFC4A3"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
        </svg>
      </motion.div>

      {/* RIGHT 3D-PARALLAX SACHA INCHI & HERBAL CANOPY */}
      <motion.div
        style={{ y: rightLeafY }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 z-0 w-44 opacity-55 will-change-transform sm:right-0 sm:w-64 lg:w-80 lg:opacity-75"
      >
        <svg
          viewBox="0 0 320 340"
          fill="none"
          style={pauseStyle}
          className="animate-botanical-sway-right h-auto w-full"
        >
          <path
            d="M306 320 C270 230 218 158 112 64"
            stroke="#DFC4A3"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M250 236 C284 196 298 148 282 104 C252 138 234 186 250 236 Z"
            fill="#2E604B"
            fillOpacity="0.74"
            stroke="#88B59F"
            strokeOpacity="0.3"
          />
          <path
            d="M214 188 C236 138 232 82 200 38 C178 88 184 142 214 188 Z"
            fill="#24503E"
            fillOpacity="0.82"
            stroke="#DFC4A3"
            strokeOpacity="0.35"
          />
          <path
            d="M178 142 C188 94 170 48 134 18 C126 66 142 110 178 142 Z"
            fill="#326B54"
            fillOpacity="0.76"
            stroke="#DFC4A3"
            strokeOpacity="0.35"
          />
          <path
            d="M196 210 C148 188 96 190 54 214 C96 238 150 238 196 210 Z"
            fill="#214A39"
            fillOpacity="0.76"
            stroke="#88B59F"
            strokeOpacity="0.28"
          />
          <g transform="translate(110 105)" opacity="0.55">
            <path
              d="M0,-26 C7,-12 12,-7 26,0 C12,7 7,12 0,26 C-7,12 -12,7 -26,0 C-12,-7 -7,-12 0,-26 Z"
              fill="#DFC4A3"
              fillOpacity="0.22"
              stroke="#DFC4A3"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="0" r="4" fill="#DFC4A3" />
          </g>
        </svg>
      </motion.div>

      {/* CENTER INTERACTIVE 3D GLASS STAGE */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div
          style={{ perspective: "1150px" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="mx-auto max-w-6xl"
        >
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#23483A]/92 via-[#1A382C]/90 to-[#11251D]/94 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] sm:p-8 sm:backdrop-blur-sm lg:p-10"
          >
            {/* Pure-GPU translateX specular sunlight sheen (zero CSS repaint!) */}
            <motion.div
              aria-hidden="true"
              style={{ x: sheenShiftX }}
              className="pointer-events-none absolute -inset-x-24 -top-24 hidden h-72 bg-[radial-gradient(ellipse_at_center,rgba(223,196,163,0.16)_0%,transparent_65%)] will-change-transform sm:block"
            />

            <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12 lg:gap-8">
              {/* LEFT: 3D Floating Official SI Logo Medallion */}
              <div className="flex items-center justify-center lg:col-span-3">
                <div
                  style={{
                    transform: "translateZ(32px)",
                    ...(pauseStyle ?? {}),
                  }}
                  className="animate-botanical-float relative flex h-36 w-36 items-center justify-center will-change-transform sm:h-44 sm:w-44"
                >
                  <div
                    style={pauseStyle}
                    className="animate-botanical-orbit absolute inset-0 rounded-full border border-dashed border-[#DFC4A3]/45"
                  />
                  <div
                    style={pauseStyle}
                    className="animate-botanical-orbit-reverse absolute inset-3 rounded-full border border-white/20"
                  >
                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#DFC4A3] shadow-[0_0_8px_#DFC4A3]" />
                  </div>

                  {/* Pure radial golden halo (zero blur filter) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(223,196,163,0.34)_0%,rgba(223,196,163,0)_68%)]"
                  />

                  {/* Sculpted 3D Luminous Ivory Medallion Featuring Official Company Logo */}
                  <motion.div
                    style={{ rotate: emblemTilt }}
                    className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#DFC4A3]/85 bg-gradient-to-br from-[#FFFFFF] via-[#F7F5EE] to-[#E6E0D2] p-3.5 shadow-[inset_0_2px_10px_rgba(255,255,255,0.95),0_14px_32px_rgba(0,0,0,0.42)] will-change-transform sm:h-28 sm:w-28 sm:p-4"
                  >
                    <img
                      src={logoSrc}
                      alt={config.brand.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full select-none object-contain"
                    />
                  </motion.div>

                  <span className="absolute -bottom-2.5 rounded-full border border-[#DFC4A3]/35 bg-[#12261E]/95 px-2.5 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.14em] text-[#DFC4A3] shadow-lg">
                    10.82°N • VIETNAM
                  </span>
                </div>
              </div>

              {/* CENTER: Editorial Botanical Narrative + Interactive Harvest Pills */}
              <div
                style={{ transform: "translateZ(20px)" }}
                className="text-center lg:col-span-6 lg:text-left"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DFC4A3]/30 bg-[#DFC4A3]/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#DFC4A3]">
                  <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                  <span>
                    {locale === "vi"
                      ? "TỪ VÙNG NGUYÊN LIỆU ĐẾN CẢNG QUỐC TẾ"
                      : "FROM VIETNAMESE SOIL TO GLOBAL PORTS"}
                  </span>
                </div>

                <h3 className="font-editorial mt-3 text-2xl font-normal leading-[1.18] text-white sm:text-3xl lg:text-[34px]">
                  {locale === "vi"
                    ? "Tinh hoa nông sản bản địa, chuẩn hóa cho chuỗi cung ứng toàn cầu"
                    : "Pure Botanical Origins, Cultivated with Export Discipline"}
                </h3>

                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#D8E2DC]/85 sm:text-sm">
                  {locale === "vi"
                    ? "Mỗi lô hàng được tuyển chọn trực tiếp từ Tây Nguyên, Bến Tre, Tây Bắc đến duyên hải Khánh Hòa — khép kín quy trình chế biến sâu, kiểm định Lab và vận tải container."
                    : "Every export lot is harvested directly across Vietnam's signature terroirs — uniting farm-gate traceability, cold-pressed processing, and turnkey international ocean freight."}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5">
                  {ORIGIN_PILLS.map((pill) => (
                    <Link
                      key={pill.id}
                      href={`/collections?c=${pill.colId}`}
                      className="group flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 text-left transition-colors duration-200 hover:border-[#DFC4A3]/55 hover:bg-white/[0.12]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DFC4A3]/15 text-[#DFC4A3] transition-colors group-hover:bg-[#DFC4A3] group-hover:text-[#142B22]">
                        <Leaf className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#DFC4A3]">
                          {locale === "vi" ? pill.regionVi : pill.regionEn}
                        </p>
                        <p className="truncate font-sans text-[11.5px] font-medium text-white sm:text-xs">
                          {locale === "vi" ? pill.cropVi : pill.cropEn}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* RIGHT: Glass Assurance Card & Smooth Jump to Story */}
              <div
                style={{ transform: "translateZ(26px)" }}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-[#0F221A]/65 p-4 lg:col-span-3 lg:p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#DFC4A3]">
                    <Compass className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {locale === "vi" ? "Tiêu chuẩn SI" : "SI Export Standard"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-1">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                      <p className="font-mono text-lg font-semibold text-white tabular-data sm:text-xl">
                        100%
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#C8D6CE]">
                        {locale === "vi"
                          ? "Truy xuất nguồn gốc"
                          : "Farm-to-Port Traceable"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                      <div className="flex items-center gap-1.5 text-[#DFC4A3]">
                        <ShieldCheck className="h-4 w-4" strokeWidth={1.7} />
                        <span className="font-mono text-xs font-semibold text-white">
                          ISO • HACCP
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#C8D6CE]">
                        {locale === "vi"
                          ? "Kiểm định từng container"
                          : "Lot-by-Lot SGS / COA"}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href="#about"
                  className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#DFC4A3] px-4 py-2.5 font-sans text-xs font-semibold text-[#142B22] transition-colors hover:bg-[#EDD7BC] active:scale-[0.98]"
                >
                  <span>
                    {locale === "vi"
                      ? "Khám phá câu chuyện SI"
                      : "Explore Our Story"}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* SUBTLE HORIZONTAL BOTANICAL TICKER (auto-pauses off-screen) */}
        <div className="botanical-ticker-wrap relative mt-7 overflow-hidden border-y border-white/10 py-2.5 sm:mt-9">
          <div
            style={pauseStyle}
            className="animate-botanical-ticker flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
          >
            {[...tickerItems, ...tickerItems].map((text, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-3 font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#DFC4A3]/85 sm:text-[11px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#DFC4A3]" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM ORGANIC LAYERED CONTOUR SEAM — blends into #F3F1EB (About Section) */}
      <div className="pointer-events-none relative -mb-px w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-[74px]"
        >
          <path
            d="M0,36 C260,8 520,76 820,40 C1080,8 1280,62 1440,28 L1440,84 L0,84 Z"
            fill="#F3F1EB"
            fillOpacity="0.22"
          />
          <path
            d="M0,48 C280,76 540,14 860,50 C1140,80 1300,26 1440,42"
            fill="none"
            stroke="#DFC4A3"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <path
            d="M0,54 C240,14 500,78 780,44 C1060,10 1260,68 1440,36 L1440,84 L0,84 Z"
            fill="#F3F1EB"
          />
        </svg>
      </div>
    </section>
  );
}
