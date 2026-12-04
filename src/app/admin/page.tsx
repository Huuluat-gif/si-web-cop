"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Inbox,
  Palette,
  Layers,
  ExternalLink,
  Menu,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { ThemeCustomizer } from "@/components/admin/ThemeCustomizer";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { RfqInbox } from "@/components/admin/RfqInbox";

const AUTH_KEY = "agri_export_admin_auth_v1";

export default function AdminDashboardPage() {
  const { config } = useSiteConfig();
  const [authed, setAuthed] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("theme");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_KEY) === "1") {
        setAuthed(true);
      }
    } catch {
      // ignore
    } finally {
      setCheckedAuth(true);
    }
  }, []);

  const handleLogin = () => {
    setAuthed(true);
    try {
      sessionStorage.setItem(AUTH_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

  if (!checkedAuth) return null;
  if (!authed) return <AdminLogin onSuccess={handleLogin} />;

  const newRfqs = config.inquiries.filter((i) => i.status === "New").length;

  const tabTitles: Record<AdminTab, { title: string; subtitle: string }> = {
    theme: {
      title: "Giao diện, Giới thiệu Công ty & Mạng xã hội",
      subtitle:
        "Tùy chỉnh bảng màu, thông tin SI IMPORT & EXPORT, số liệu chạy số, liên kết WhatsApp/Zalo/MXH và bật tắt từng khối.",
    },
    collections: {
      title: "Quản lý Bộ Sưu Tập (Collections)",
      subtitle:
        "Tự do thêm, sửa, xóa các dòng sản phẩm / bộ sưu tập riêng biệt hiển thị trên trang chủ.",
    },
    products: {
      title: "Quản lý Danh mục Sản phẩm (CRUD)",
      subtitle:
        "Thêm mới, chỉnh sửa, gắn vào Bộ sưu tập và chọn sản phẩm trưng bày ở mục Nổi bật đầu trang.",
    },
    rfq: {
      title: "Hộp thư Yêu cầu Báo giá (RFQ Inbox)",
      subtitle:
        "Theo dõi và xử lý các đơn hỏi giá FOB/CIF được gửi từ khách hàng.",
    },
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((v) => !v)}
          onLogout={handleLogout}
        />
      </div>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="absolute inset-0 bg-slate-950/50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="relative z-10"
            >
              <AdminSidebar
                activeTab={activeTab}
                onSelectTab={(tab) => {
                  setActiveTab(tab);
                  setMobileNavOpen(false);
                }}
                collapsed={false}
                onToggleCollapse={() => setMobileNavOpen(false)}
                onLogout={handleLogout}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-base font-bold text-slate-900 sm:text-lg">
              {tabTitles[activeTab].title}
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-950 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Mở Storefront</span>
          </Link>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Bộ Sưu Tập
                </span>
                <Layers className="h-4 w-4 text-emerald-700" />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {config.collections.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Sản phẩm xuất khẩu
                </span>
                <Package className="h-4 w-4 text-emerald-700" />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {config.products.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Yêu cầu RFQ mới
                </span>
                <Inbox className="h-4 w-4 text-amber-600" />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {newRfqs}
                <span className="ml-1.5 text-xs font-medium text-slate-400">
                  / {config.inquiries.length} tổng
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Theme đang dùng
                </span>
                <Palette className="h-4 w-4 text-indigo-600" />
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className="h-5 w-5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: config.theme.primaryColor }}
                />
                <span
                  className="h-5 w-5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: config.theme.accentColor }}
                />
                <span className="text-sm font-bold capitalize text-slate-800">
                  {config.theme.presetId}
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-500">
            {tabTitles[activeTab].subtitle}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              {activeTab === "theme" && <ThemeCustomizer />}
              {activeTab === "collections" && <CollectionManager />}
              {activeTab === "products" && <ProductManager />}
              {activeTab === "rfq" && <RfqInbox />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
