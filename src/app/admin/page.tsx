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
  UploadCloud,
  Check,
  AlertCircle,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { ThemeCustomizer } from "@/components/admin/ThemeCustomizer";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { RfqInbox } from "@/components/admin/RfqInbox";

export default function AdminDashboardPage() {
  const {
    config,
    publishChanges,
    refreshFromCloud,
    lastPublishedAt,
    isPublishing,
    hasUnsavedChanges,
    lastSyncError,
    clearSyncError,
  } = useSiteConfig();
  const [adminUser, setAdminUser] = useState<{
    username: string;
    displayName: string;
  } | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("theme");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [publishBanner, setPublishBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (lastSyncError) {
      setPublishBanner({ type: "error", text: lastSyncError });
    }
  }, [lastSyncError]);

  const handlePublish = async () => {
    if (isPublishing) return;
    clearSyncError();
    const res = await publishChanges();
    if (res.ok) {
      setPublishBanner({
        type: "success",
        text: `Đã lưu lên máy chủ & xuất bản ra Web chính lúc ${res.publishedAt} (mọi thiết bị đều thấy ngay)`,
      });
      setTimeout(() => setPublishBanner(null), 5000);
    } else {
      setPublishBanner({
        type: "error",
        text: res.error || "Xuất bản thất bại.",
      });
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.authenticated && data?.user) {
          setAdminUser(data.user);
        } else {
          setAdminUser(null);
        }
      })
      .catch(() => {
        if (active) setAdminUser(null);
      })
      .finally(() => {
        if (active) setCheckedAuth(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = (user: { username: string; displayName: string }) => {
    setAdminUser(user);
    void refreshFromCloud();
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch {
      // ignore
    } finally {
      setAdminUser(null);
    }
  };

  if (!checkedAuth) return null;
  if (!adminUser) return <AdminLogin onSuccess={handleLogin} />;

  const newRfqs = config.inquiries.filter((i) => i.status === "New").length;

  const tabMeta: Record<
    AdminTab,
    { breadcrumb: string; title: string; subtitle: string }
  > = {
    theme: {
      breadcrumb: "ADMIN / THEME & BRAND CUSTOMIZER",
      title: "Giao diện, Giới thiệu & Mạng xã hội",
      subtitle:
        "Tùy chỉnh bảng màu, logo, thông tin doanh nghiệp, số liệu chạy số và liên kết mạng xã hội.",
    },
    collections: {
      breadcrumb: "ADMIN / COLLECTIONS MANAGER",
      title: "Quản lý Bộ Sưu Tập",
      subtitle:
        "Thêm, sửa, xóa các dòng sản phẩm xuất khẩu hiển thị trên Storefront.",
    },
    products: {
      breadcrumb: "ADMIN / PRODUCT CATALOG CRUD",
      title: "Quản lý Danh mục Sản phẩm",
      subtitle:
        "Thêm mới, chỉnh sửa thông số, tải nhiều ảnh và chọn sản phẩm trưng bày nổi bật.",
    },
    rfq: {
      breadcrumb: "ADMIN / RFQ INQUIRY INBOX",
      title: "Hộp thư Yêu cầu Báo giá (RFQ)",
      subtitle:
        "Theo dõi và cập nhật trạng thái xử lý đơn hỏi giá FOB/CIF từ khách hàng.",
    },
  };

  return (
    <div className="flex min-h-screen overflow-x-clip bg-[#F3F1EC] text-[#141413]">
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
              className="absolute inset-0 bg-[#141413]/50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
        {/* Flat h-14 Topbar on #FAF9F6 with 1px #D5CFC4 bottom hairline */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#D5CFC4] bg-[#FAF9F6] px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] text-[#141413] lg:hidden"
              aria-label="Open Sidebar"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5B54]">
              {tabMeta[activeTab].breadcrumb}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 font-mono text-[10px] font-medium text-[#141413] lg:inline-flex">
              {adminUser.displayName} ({adminUser.username})
            </span>
            {lastPublishedAt && !publishBanner && !hasUnsavedChanges && (
              <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#2C4035] md:inline-flex">
                <Check className="h-3 w-3" strokeWidth={1.5} />
                <span>Cloud • {lastPublishedAt}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="relative inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[#B8432E] px-3.5 py-2 font-sans text-[12px] font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97] disabled:opacity-60"
            >
              <UploadCloud className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{isPublishing ? "Đang đẩy lên web..." : "Lưu & Xuất bản"}</span>
              {hasUnsavedChanges && !isPublishing && (
                <span
                  title="Có thay đổi chưa xuất bản"
                  className="ml-0.5 h-2 w-2 rounded-full bg-[#FDE68A]"
                />
              )}
            </button>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#141413] bg-[#FAF9F6] px-3 py-2 font-sans text-[12px] font-medium text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF9F6] active:scale-[0.97]"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Xem Web chính</span>
            </Link>
          </div>
        </header>

        {/* Publish Feedback Toast Bar */}
        <AnimatePresence>
          {publishBanner && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 text-xs font-medium sm:px-6 lg:px-8 ${
                publishBanner.type === "success"
                  ? "border-[#2C4035]/25 bg-[#2C4035]/10 text-[#2C4035]"
                  : "border-[#B8432E]/30 bg-[#B8432E]/10 text-[#B8432E]"
              }`}
            >
              <div className="flex items-center gap-2">
                {publishBanner.type === "success" ? (
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                )}
                <span>{publishBanner.text}</span>
              </div>
              {publishBanner.type === "success" && (
                <Link
                  href="/"
                  className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] underline underline-offset-2"
                >
                  Mở Web chính →
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {/* Exposed 1px Swiss KPI Strip */}
          <div className="grid grid-cols-2 border-l border-t border-[#D5CFC4] bg-[#FAF9F6] lg:grid-cols-4">
            <div className="border-b border-r border-[#D5CFC4] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Bộ Sưu Tập</span>
                <Layers className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              </div>
              <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {config.collections.length}
              </p>
            </div>

            <div className="border-b border-r border-[#D5CFC4] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Sản phẩm</span>
                <Package className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              </div>
              <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {config.products.length}
              </p>
            </div>

            <div className="border-b border-r border-[#D5CFC4] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">RFQ Mới</span>
                <Inbox className="h-4 w-4 text-[#B8432E]" strokeWidth={1.5} />
              </div>
              <p className="mt-2 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {newRfqs}
                <span className="ml-1.5 text-xs font-normal text-[#8A857C]">
                  / {config.inquiries.length}
                </span>
              </p>
            </div>

            <div className="border-b border-r border-[#D5CFC4] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Active Theme</span>
                <Palette className="h-4 w-4 text-[#B8432E]" strokeWidth={1.5} />
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <span
                  className="h-4 w-4 rounded-sm border border-[#D5CFC4]"
                  style={{ backgroundColor: config.theme.primaryColor }}
                />
                <span
                  className="h-4 w-4 rounded-sm border border-[#D5CFC4]"
                  style={{ backgroundColor: config.theme.accentColor }}
                />
                <span className="font-mono text-xs font-medium uppercase text-[#141413]">
                  {config.theme.presetId}
                </span>
              </div>
            </div>
          </div>

          <div className="border-b border-[#D5CFC4] pb-4">
            <h1 className="font-editorial text-2xl font-normal text-[#141413] sm:text-3xl">
              {tabMeta[activeTab].title}
            </h1>
            <p className="mt-1 font-sans text-sm text-[#5E5B54]">
              {tabMeta[activeTab].subtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
