"use client";

import React from "react";
import Link from "next/link";
import {
  Palette,
  Layers,
  Package,
  Inbox,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export type AdminTab = "theme" | "collections" | "products" | "rfq";

interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
}

export function AdminSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  onLogout,
}: AdminSidebarProps) {
  const { config } = useSiteConfig();
  const newRfqCount = config.inquiries.filter((i) => i.status === "New").length;

  const items: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "theme", label: "Giao diện, Giới thiệu & MXH", icon: Palette },
    {
      id: "collections",
      label: "Quản lý Bộ Sưu Tập",
      icon: Layers,
      badge: config.collections.length,
    },
    {
      id: "products",
      label: "Quản lý Sản phẩm",
      icon: Package,
      badge: config.products.length,
    },
    {
      id: "rfq",
      label: "Hộp thư Báo giá RFQ",
      icon: Inbox,
      badge: newRfqCount,
    },
  ];

  return (
    <aside
      className={`sticky top-0 flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-64"
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          {config.brand.logoUrl ? (
            <img
              src={config.brand.logoUrl}
              alt={config.brand.name}
              className="h-8 max-w-[120px] shrink-0 object-contain"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-800/20 bg-emerald-950/5 text-emerald-900">
              <Layers className="h-4 w-4" />
            </div>
          )}
          {!collapsed && !config.brand.logoUrl && (
            <div className="min-w-0">
              <p className="truncate text-xs font-bold uppercase tracking-wider text-slate-900">
                {config.brand.shortName}
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Admin CMS
              </p>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 lg:block"
          title={collapsed ? "Mở rộng" : "Thu gọn"}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 p-3">
        {!collapsed && (
          <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            CMS Modules
          </p>
        )}
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              title={collapsed ? item.label : undefined}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-emerald-950 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </div>
              {!collapsed && item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : item.id === "rfq"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-1.5 border-t border-slate-200 p-3">
        <Link
          href="/"
          className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-600 hover:text-emerald-800"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="truncate">Xem Trang chủ (Live)</span>}
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Đăng xuất</span>}
        </button>
      </div>
    </aside>
  );
}
