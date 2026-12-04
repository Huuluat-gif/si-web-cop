"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, ArrowLeft, Sparkles, Sprout, KeyRound } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const { config } = useSiteConfig();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === "admin123" || password.trim() === "demo") {
      onSuccess();
    } else {
      setError("Mật khẩu không đúng. Dùng mật khẩu demo: admin123");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-950/50">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-white">
                {config.brand.name}
              </h1>
              <p className="text-xs text-slate-400">Admin CMS Dashboard</p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Storefront</span>
          </Link>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-white">
            Đăng nhập Quản trị viên
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Tùy biến màu sắc thương hiệu, nội dung Hero, danh mục nông sản và
            quản lý báo giá RFQ theo thời gian thực.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Mật khẩu quản trị
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Nhập mật khẩu (demo: admin123)"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            {error && (
              <p className="mt-2 text-xs font-medium text-rose-400">{error}</p>
            )}
          </div>

          <motion.button
            type="submit"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 transition-colors hover:bg-emerald-500"
          >
            <KeyRound className="h-4 w-4" />
            <span>Đăng nhập CMS</span>
          </motion.button>
        </form>

        <div className="mt-5 border-t border-slate-800 pt-5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={onSuccess}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 py-2.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>1-Click Demo Login (Vào thẳng không cần nhập mật khẩu)</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
