"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Inbox,
  Layers,
  Images,
  ExternalLink,
  Menu,
  UploadCloud,
  Check,
  AlertCircle,
  Loader2,
  Database,
  LogIn,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar, AdminTab } from "@/components/admin/AdminSidebar";
import { ThemeCustomizer } from "@/components/admin/ThemeCustomizer";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { MediaLibrary } from "@/components/admin/MediaLibrary";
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
    sessionExpired,
    clearSyncError,
  } = useSiteConfig();
  const [adminUser, setAdminUser] = useState<{
    username: string;
    displayName: string;
  } | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);
  // Default to "products" or "theme" — keep "products" super easy to reach!
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [publishBanner, setPublishBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Sync errors surfaced immediately in top banner
  useEffect(() => {
    if (lastSyncError) {
      setPublishBanner({ type: "error", text: lastSyncError });
    }
  }, [lastSyncError]);

  // Warn user gently before closing tab if there are unpublished theme/text edits
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [hasUnsavedChanges]);

  const handlePublish = async () => {
    if (isPublishing) return;
    clearSyncError();
    const res = await publishChanges();
    if (res.ok) {
      setPublishBanner({
        type: "success",
        text: `Đã lưu & xuất bản ra si-impexp.com lúc ${res.publishedAt} — mọi thiết bị đều thấy ngay!`,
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
    clearSyncError();
    setPublishBanner(null);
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
  const customCloudPhotoCount = config.products.filter(
    (p) =>
      p.imageUrl?.startsWith("/api/media/") ||
      (p.gallery ?? []).some((u) => u.startsWith("/api/media/"))
  ).length;

  const tabMeta: Record<
    AdminTab,
    { short: string; breadcrumb: string; title: string; subtitle: string }
  > = {
    theme: {
      short: "Giao diện",
      breadcrumb: "ADMIN / THEME & BRAND",
      title: "Giao diện, Giới thiệu & Mạng xã hội",
      subtitle:
        "Tùy chỉnh bảng màu, logo, ảnh trang chủ, thông tin doanh nghiệp và mạng xã hội.",
    },
    collections: {
      short: "Bộ sưu tập",
      breadcrumb: "ADMIN / COLLECTIONS",
      title: "Quản lý Bộ Sưu Tập",
      subtitle:
        "Chạm trực tiếp nút Đổi ảnh bìa trên từng thẻ hoặc mở Chỉnh sửa để cập nhật ngay lên web.",
    },
    products: {
      short: "Sản phẩm",
      breadcrumb: "ADMIN / PRODUCT CATALOG",
      title: "Quản lý Danh mục Sản phẩm",
      subtitle:
        "Đổi ảnh nhanh 1 chạm ngay trên danh sách, lọc các sản phẩm còn ảnh tạm, kéo thả hoặc dán ảnh (Ctrl+V).",
    },
    media: {
      short: "Kho ảnh",
      breadcrumb: "ADMIN / CLOUD MEDIA & BACKUP",
      title: "Kho ảnh Cloud & Sao lưu tự động",
      subtitle:
        "Tải hàng loạt nhiều ảnh lên Neon Postgres (512 MB miễn phí, Singapore), dọn ảnh thừa và khôi phục bản lưu cũ.",
    },
    rfq: {
      short: "Báo giá RFQ",
      breadcrumb: "ADMIN / RFQ INBOX",
      title: "Hộp thư Yêu cầu Báo giá (RFQ)",
      subtitle:
        "Theo dõi và cập nhật trạng thái xử lý đơn hỏi giá FOB/CIF từ khách hàng toàn cầu.",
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
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
        {/* Clean Responsive Topbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[#D5CFC4] bg-[#FAF9F6] px-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] text-[#141413] lg:hidden"
              aria-label="Mở menu"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span className="truncate text-xs font-semibold text-[#141413] sm:hidden">
              {tabMeta[activeTab].short}
            </span>
            <span className="hidden truncate font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5B54] sm:inline">
              {tabMeta[activeTab].breadcrumb}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden items-center gap-1 rounded-sm border border-[#2C4035]/25 bg-[#2C4035]/8 px-2 py-1 font-mono text-[10px] font-medium text-[#2C4035] xl:inline-flex">
              <Database className="h-3 w-3" strokeWidth={1.5} />
              <span>Cloud DB • Ready</span>
            </span>
            <span className="hidden rounded-sm border border-[#D5CFC4] bg-[#F3F1EC] px-2.5 py-1 font-mono text-[10px] font-medium text-[#141413] lg:inline-flex">
              {adminUser.displayName}
            </span>
            {lastPublishedAt && !publishBanner && !hasUnsavedChanges && (
              <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2C4035] md:inline-flex">
                <Check className="h-3 w-3" strokeWidth={1.8} />
                <span>Đã lưu {lastPublishedAt}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="relative inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[#B8432E] px-3 py-2 font-sans text-[11.5px] font-medium text-[#FAF9F6] transition-colors hover:bg-[#963220] active:scale-[0.97] disabled:opacity-60 sm:px-3.5 sm:text-[12px]"
            >
              {isPublishing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span>
                {isPublishing ? "Đang lưu..." : "Lưu & Xuất bản"}
              </span>
              {hasUnsavedChanges && !isPublishing && (
                <span
                  title="Có thay đổi chưa xuất bản"
                  className="h-2 w-2 rounded-full bg-[#FDE68A]"
                />
              )}
            </button>
            <Link
              href="/"
              title="Mở trang web chính"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#141413] bg-[#FAF9F6] font-sans text-[12px] font-medium text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF9F6] active:scale-[0.97] sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Xem Web chính</span>
            </Link>
          </div>
        </header>

        {/* Publish Feedback & Session Expiry Toast Bar */}
        <AnimatePresence>
          {publishBanner && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs font-medium sm:px-6 lg:px-8 ${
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
              <div className="flex items-center gap-3">
                {sessionExpired && (
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1 rounded-sm bg-[#B8432E] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#963220]"
                  >
                    <LogIn className="h-3 w-3" />
                    <span>Đăng nhập lại</span>
                  </button>
                )}
                {publishBanner.type === "success" && (
                  <Link
                    href="/"
                    className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] underline underline-offset-2"
                  >
                    Mở Web chính →
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Mobile Tab Bar so navigating on iPhone takes 1 tap */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#D5CFC4] bg-[#EAE6DF] px-3 py-2 lg:hidden">
          {(
            [
              { id: "products", label: "Sản phẩm" },
              { id: "collections", label: "Bộ sưu tập" },
              { id: "media", label: "Kho ảnh" },
              { id: "theme", label: "Giao diện" },
              {
                id: "rfq",
                label: newRfqs > 0 ? `Báo giá (${newRfqs})` : "Báo giá",
              },
            ] as { id: AdminTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === t.id
                  ? "bg-[#141413] text-[#FAF9F6]"
                  : "bg-[#FAF9F6] text-[#5E5B54]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 p-3.5 sm:p-6 lg:p-8">
          {/* Exposed 1px Swiss KPI Strip — Clickable quick shortcuts */}
          <div className="grid grid-cols-2 border-l border-t border-[#D5CFC4] bg-[#FAF9F6] lg:grid-cols-4">
            <button
              type="button"
              onClick={() => setActiveTab("collections")}
              className="border-b border-r border-[#D5CFC4] p-3.5 text-left transition-colors hover:bg-[#F3F1EC] sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Bộ Sưu Tập</span>
                <Layers className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              </div>
              <p className="mt-1.5 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {config.collections.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className="border-b border-r border-[#D5CFC4] p-3.5 text-left transition-colors hover:bg-[#F3F1EC] sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Sản phẩm</span>
                <Package className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              </div>
              <p className="mt-1.5 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {config.products.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("media")}
              className="border-b border-r border-[#D5CFC4] p-3.5 text-left transition-colors hover:bg-[#F3F1EC] sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">Kho ảnh Cloud</span>
                <Images className="h-4 w-4 text-[#2C4035]" strokeWidth={1.5} />
              </div>
              <p className="mt-1.5 font-mono text-sm font-medium text-[#141413] sm:text-base">
                512 MB{" "}
                <span className="block text-[10px] font-normal text-[#5E5B54] sm:inline">
                  • {customCloudPhotoCount} SP đã đổi ảnh
                </span>
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("rfq")}
              className="border-b border-r border-[#D5CFC4] p-3.5 text-left transition-colors hover:bg-[#F3F1EC] sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="swiss-label text-[#5E5B54]">RFQ Mới</span>
                <Inbox className="h-4 w-4 text-[#B8432E]" strokeWidth={1.5} />
              </div>
              <p className="mt-1.5 font-mono text-2xl font-medium text-[#141413] tabular-data">
                {newRfqs}
                <span className="ml-1.5 text-xs font-normal text-[#8A857C]">
                  / {config.inquiries.length}
                </span>
              </p>
            </button>
          </div>

          <div className="border-b border-[#D5CFC4] pb-3.5">
            <h1 className="font-editorial text-xl font-normal text-[#141413] sm:text-3xl">
              {tabMeta[activeTab].title}
            </h1>
            <p className="mt-1 font-sans text-xs text-[#5E5B54] sm:text-sm">
              {tabMeta[activeTab].subtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === "theme" && <ThemeCustomizer />}
              {activeTab === "collections" && <CollectionManager />}
              {activeTab === "products" && <ProductManager />}
              {activeTab === "media" && <MediaLibrary />}
              {activeTab === "rfq" && <RfqInbox />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
