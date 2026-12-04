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
  New: "bg-amber-100 text-amber-800 border-amber-200",
  Quoted: "bg-blue-100 text-blue-800 border-blue-200",
  Closed: "bg-emerald-100 text-emerald-800 border-emerald-200",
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
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "New", "Quoted", "Closed"] as const).map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-emerald-900 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <span>{st}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {counts[st]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm mã RFQ, khách hàng, cảng..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* RFQ Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Mã RFQ & Ngày</th>
                <th className="px-4 py-3.5">Khách hàng / Công ty</th>
                <th className="px-4 py-3.5">Sản phẩm yêu cầu</th>
                <th className="px-4 py-3.5">Cảng đích & Incoterms</th>
                <th className="px-4 py-3.5">Trạng thái</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center">
                    <Inbox className="mx-auto h-8 w-8 text-slate-300" />
                    <p className="mt-2 text-sm font-medium text-slate-500">
                      Chưa có yêu cầu báo giá nào trong mục này.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => (
                  <tr
                    key={inq.id}
                    onClick={() => setSelected(inq)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/90"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-mono text-xs font-bold text-emerald-900">
                        {inq.id}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {new Date(inq.createdAt).toLocaleDateString("vi-VN")}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {inq.buyerName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {inq.companyName}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        <Package className="h-3.5 w-3.5 text-emerald-700" />
                        {inq.items.length} mặt hàng
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-semibold text-slate-800">
                        {inq.destinationPort}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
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
                        className={`rounded-full border px-3 py-1 text-xs font-bold focus:outline-none ${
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
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        title="Xóa RFQ"
                      >
                        <Trash2 className="h-4 w-4" />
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
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    {selected.id}
                  </span>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                    {selected.companyName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Gửi lúc{" "}
                    {new Date(selected.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Buyer Info */}
              <div className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2 text-slate-700">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  <span>
                    <strong>Người liên hệ:</strong> {selected.buyerName}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-emerald-700 underline"
                  >
                    {selected.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <span>{selected.phone || "Không cung cấp"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Anchor className="h-4 w-4 text-slate-400" />
                  <span>
                    {selected.destinationPort} ({selected.incoterms})
                  </span>
                </div>
              </div>

              {/* Requested Products */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Danh sách sản phẩm yêu cầu báo giá ({selected.items.length})
                </h4>
                {selected.items.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">
                    Khách hàng gửi yêu cầu báo giá chung (không chọn sẵn sản
                    phẩm cụ thể).
                  </p>
                ) : (
                  <div className="mt-2.5 space-y-2">
                    {selected.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-slate-900">
                            {item.productName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            MOQ chuẩn: {item.moq}
                          </p>
                        </div>
                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono font-semibold text-emerald-800">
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
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Ghi chú từ khách hàng
                  </h4>
                  <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                    {selected.message}
                  </p>
                </div>
              )}

              {/* Quick Status Update */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Cập nhật trạng thái:
                  </span>
                  {(["New", "Quoted", "Closed"] as RfqStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(selected.id, st)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                        selected.status === st
                          ? STATUS_BADGE[st]
                          : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
