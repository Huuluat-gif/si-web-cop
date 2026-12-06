"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Inbox,
  Mail,
  Phone,
  Anchor,
  Package,
  Trash2,
  X,
  Building2,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { RfqInquiry, RfqStatus } from "@/types/site";

const STATUS_BADGE: Record<RfqStatus, string> = {
  New: "bg-[#B8432E]/12 text-[#B8432E] border-[#B8432E]/30",
  Quoted: "bg-[#141413]/8 text-[#141413] border-[#141413]/25",
  Closed: "bg-[#2C4035]/12 text-[#2C4035] border-[#2C4035]/30",
};

export function RfqInbox() {
  const { config, updateInquiryStatus, deleteInquiry } = useSiteConfig();
  const [statusFilter, setStatusFilter] = useState<RfqStatus | "All">("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<RfqInquiry | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return config.inquiries.filter((inq) => {
      if (statusFilter !== "All" && inq.status !== statusFilter) return false;
      if (!q) return true;
      return (
        inq.id.toLowerCase().includes(q) ||
        inq.buyerName.toLowerCase().includes(q) ||
        inq.companyName.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.destinationPort.toLowerCase().includes(q)
      );
    });
  }, [config.inquiries, statusFilter, search]);

  const counts = useMemo(
    () => ({
      All: config.inquiries.length,
      New: config.inquiries.filter((i) => i.status === "New").length,
      Quoted: config.inquiries.filter((i) => i.status === "Quoted").length,
      Closed: config.inquiries.filter((i) => i.status === "Closed").length,
    }),
    [config.inquiries]
  );

  const handleStatusChange = (id: string, status: RfqStatus) => {
    updateInquiryStatus(id, status);
    if (selected?.id === id) {
      setSelected({ ...selected, status });
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "New", "Quoted", "Closed"] as const).map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#141413] bg-[#141413] text-[#FAF9F6]"
                    : "border-[#D5CFC4] bg-[#F3F1EC] text-[#5E5B54] hover:border-[#141413]/40 hover:text-[#141413]"
                }`}
              >
                <span>{st}</span>
                <span
                  className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                    active
                      ? "bg-[#FAF9F6]/15 text-[#FAF9F6]"
                      : "bg-[#EAE6DF] text-[#141413]"
                  }`}
                >
                  {counts[st]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A857C]"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm mã RFQ, khách hàng, cảng..."
            className="w-full rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] py-2 pl-10 pr-3 text-sm text-[#141413] placeholder:text-[#8A857C] transition-colors focus:border-[#B8432E] focus:bg-[#FAF9F6] focus:outline-none"
          />
        </div>
      </div>

      {/* RFQ Table */}
      <div className="overflow-hidden rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D5CFC4] bg-[#EAE6DF] font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5E5B54]">
              <tr>
                <th className="px-5 py-3.5">Mã RFQ & Ngày</th>
                <th className="px-4 py-3.5">Khách hàng / Công ty</th>
                <th className="px-4 py-3.5">Sản phẩm yêu cầu</th>
                <th className="px-4 py-3.5">Cảng đích & Incoterms</th>
                <th className="px-4 py-3.5">Trạng thái</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5CFC4]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center">
                    <Inbox
                      className="mx-auto h-8 w-8 text-[#8A857C]"
                      strokeWidth={1.5}
                    />
                    <p className="mt-2 text-sm font-medium text-[#5E5B54]">
                      Chưa có yêu cầu báo giá nào trong mục này.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => (
                  <tr
                    key={inq.id}
                    onClick={() => setSelected(inq)}
                    className="cursor-pointer transition-colors hover:bg-[#F3F1EC]"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-mono text-xs font-medium text-[#141413] tabular-nums">
                        {inq.id}
                      </p>
                      <p className="font-mono text-[11px] text-[#8A857C] tabular-nums">
                        {new Date(inq.createdAt).toLocaleDateString("vi-VN")}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#141413]">
                        {inq.buyerName}
                      </p>
                      <p className="text-xs text-[#5E5B54]">
                        {inq.companyName}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#141413] tabular-nums">
                        <Package
                          className="h-3.5 w-3.5 text-[#2C4035]"
                          strokeWidth={1.5}
                        />
                        {inq.items.length} mặt hàng
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-medium text-[#141413]">
                        {inq.destinationPort}
                      </p>
                      <p className="font-mono text-[11px] text-[#5E5B54]">
                        {inq.incoterms}
                      </p>
                    </td>
                    <td
                      className="px-4 py-3.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleStatusChange(
                            inq.id,
                            e.target.value as RfqStatus
                          )
                        }
                        className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] focus:outline-none ${
                          STATUS_BADGE[inq.status]
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Quoted">Quoted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td
                      className="px-5 py-3.5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Xóa yêu cầu ${inq.id}?`)) {
                            deleteInquiry(inq.id);
                            if (selected?.id === inq.id) setSelected(null);
                          }
                        }}
                        className="rounded-sm p-2 text-[#5E5B54] transition-colors hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
                        title="Xóa RFQ"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RFQ Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-[#141413]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]"
            >
              <div className="flex items-start justify-between border-b border-[#D5CFC4] bg-[#EAE6DF] px-6 py-4">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8432E] tabular-nums">
                    {selected.id}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-medium tracking-[-0.02em] text-[#141413]">
                    {selected.companyName}
                  </h3>
                  <p className="font-mono text-[11px] text-[#5E5B54] tabular-nums">
                    Gửi lúc{" "}
                    {new Date(selected.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#D5CFC4]/50 hover:text-[#141413]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-6">
                {/* Buyer Info */}
                <div className="grid gap-3 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-4 text-xs sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-[#141413]">
                    <Building2
                      className="h-4 w-4 text-[#5E5B54]"
                      strokeWidth={1.5}
                    />
                    <span>
                      <strong className="font-medium text-[#5E5B54]">
                        Người liên hệ:
                      </strong>{" "}
                      {selected.buyerName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#141413]">
                    <Mail
                      className="h-4 w-4 text-[#5E5B54]"
                      strokeWidth={1.5}
                    />
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-[#B8432E] underline underline-offset-2 hover:text-[#963220]"
                    >
                      {selected.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-[#141413]">
                    <Phone
                      className="h-4 w-4 text-[#5E5B54]"
                      strokeWidth={1.5}
                    />
                    <span className="font-mono tabular-nums">
                      {selected.phone || "Không cung cấp"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#141413]">
                    <Anchor
                      className="h-4 w-4 text-[#5E5B54]"
                      strokeWidth={1.5}
                    />
                    <span>
                      {selected.destinationPort}{" "}
                      <span className="font-mono text-[#5E5B54]">
                        ({selected.incoterms})
                      </span>
                    </span>
                  </div>
                </div>

                {/* Requested Products */}
                <div className="mt-5">
                  <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                    Danh sách sản phẩm yêu cầu báo giá ({selected.items.length})
                  </h4>
                  {selected.items.length === 0 ? (
                    <p className="mt-2 text-xs text-[#5E5B54]">
                      Khách hàng gửi yêu cầu báo giá chung (không chọn sẵn sản
                      phẩm cụ thể).
                    </p>
                  ) : (
                    <div className="mt-2.5 divide-y divide-[#D5CFC4] rounded-sm border border-[#D5CFC4] bg-[#FAF9F6]">
                      {selected.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-3 text-xs"
                        >
                          <div>
                            <p className="font-medium text-[#141413]">
                              {item.productName}
                            </p>
                            <p className="font-mono text-[11px] text-[#5E5B54] tabular-nums">
                              MOQ chuẩn: {item.moq}
                            </p>
                          </div>
                          <span className="rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#2C4035] tabular-nums">
                            {item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Buyer Message */}
                {selected.message && (
                  <div className="mt-5">
                    <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
                      Ghi chú từ khách hàng
                    </h4>
                    <p className="mt-2 rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] p-3.5 text-sm leading-relaxed text-[#141413]">
                      {selected.message}
                    </p>
                  </div>
                )}

                {/* Quick Status Update */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5CFC4] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#5E5B54]">
                      Cập nhật trạng thái:
                    </span>
                    {(["New", "Quoted", "Closed"] as RfqStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStatusChange(selected.id, st)}
                        className={`rounded-sm border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors ${
                          selected.status === st
                            ? STATUS_BADGE[st]
                            : "border-[#D5CFC4] bg-[#FAF9F6] text-[#5E5B54] hover:border-[#141413] hover:text-[#141413]"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
