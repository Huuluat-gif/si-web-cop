"use client";

import React from "react";
import Link from "next/link";
import {
  Palette,
  Layers,
  Package,
  Inbox,
  Images,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
} from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export type AdminTab = "theme" | "collections" | "products" | "media" | "rfq";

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
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    badge?: number;
  }[] = [
    { id: "theme", label: "Giao diện & Thương hiệu", icon: Palette },
    {
      id: "collections",
      label: "Bộ Sưu Tập",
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
      id: "media",
      label: "Kho ảnh & Sao lưu",
      icon: Images,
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
      className={`sticky top-0 flex h-screen flex-col border-r border-[#D5CFC4] bg-[#EAE6DF] text-[#141413] transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      {/* Top Brand Header (h-14 matching Topbar) */}
      <div className="flex h-14 items-center justify-between border-b border-[#D5CFC4] px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          {config.brand.logoUrl ? (
            <img
              src={config.brand.logoUrl}
              alt={config.brand.name}
              className="h-7 max-w-[120px] shrink-0 object-contain"
            />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] text-[#2C4035]">
              <Layers className="h-4 w-4" strokeWidth={1.5} />
            </div>
          )}
          {!collapsed && !config.brand.logoUrl && (
            <div className="min-w-0">
              <p className="truncate font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#141413]">
                {config.brand.shortName}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E5B54]">
                CMS Console
              </p>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden rounded-sm p-1.5 text-[#5E5B54] transition-colors hover:bg-[#F3F1EC] hover:text-[#141413] lg:block"
          title={collapsed ? "Mở rộng" : "Thu gọn"}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Navigation Items — Inter 13–14px, active #141413 with #B8432E left bar */}
      <nav className="flex-1 space-y-1 p-3">
        {!collapsed && (
          <p className="swiss-label px-2.5 pb-2 pt-2 text-[#8A857C]">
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
              className={`relative flex w-full items-center justify-between rounded-sm px-3 py-2.5 font-sans text-[13.5px] font-medium transition-colors active:scale-[0.98] ${
                isActive
                  ? "bg-[#141413] text-[#FAF9F6]"
                  : "text-[#5E5B54] hover:bg-[#F3F1EC] hover:text-[#141413]"
              }`}
            >
              {isActive && (
                <span className="absolute bottom-1 left-0 top-1 w-[3px] bg-[#B8432E]" />
              )}
              <div className="flex items-center gap-3 overflow-hidden">
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </div>
              {!collapsed && item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-data ${
                    isActive
                      ? "bg-[#B8432E] text-[#FAF9F6]"
                      : item.id === "rfq"
                      ? "bg-[#B8432E]/15 text-[#B8432E]"
                      : "bg-[#F3F1EC] text-[#5E5B54]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-1.5 border-t border-[#D5CFC4] p-3">
        <Link
          href="/"
          className="flex w-full items-center gap-3 rounded-sm border border-[#D5CFC4] bg-[#FAF9F6] px-3 py-2.5 font-sans text-[13px] font-medium text-[#141413] transition-colors hover:border-[#141413]"
        >
          <ExternalLink className="h-4 w-4 shrink-0 text-[#B8432E]" strokeWidth={1.5} />
          {!collapsed && <span className="truncate">View Live Storefront</span>}
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 font-sans text-[13px] font-medium text-[#5E5B54] transition-colors hover:bg-[#B8432E]/10 hover:text-[#B8432E]"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          {!collapsed && <span>Đăng xuất</span>}
        </button>
      </div>
    </aside>
  );
}
