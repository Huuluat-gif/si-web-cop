"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

interface AdminLoginProps {
  onSuccess: (user: { username: string; displayName: string }) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (res.ok && data.ok && data.user) {
        onSuccess(data.user);
      } else {
        setError(data.error || "Tên tài khoản hoặc mật khẩu không chính xác.");
      }
    } catch {
      setError("Không thể kết nối máy chủ xác thực. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F7F3] px-4 py-12 text-[#1B2420]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-2xl border border-[#E5E2DA] bg-white p-7 shadow-sm sm:p-9"
      >
        <div className="flex justify-center">
          <BrandLogo variant="dark" />
        </div>

        <div className="mt-7 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4334]/20 bg-[#1F4334]/8 px-3 py-1 font-sans text-[11px] font-semibold text-[#1F4334]">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Cổng Quản Trị Nội Bộ</span>
          </span>
          <h1 className="font-editorial mt-4 text-3xl font-normal text-[#1B2420]">
            Đăng nhập Quản trị
          </h1>
          <p className="mt-2 font-sans text-sm text-[#53605A]">
            Khu vực dành riêng cho quản trị viên SI IMPORT &amp; EXPORT.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block font-sans text-xs font-medium text-[#53605A]">
              Tên tài khoản
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#808C86]"
                strokeWidth={1.6}
              />
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                placeholder="Nhập tên tài khoản quản trị"
                className="w-full rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] py-3 pl-10 pr-4 font-sans text-sm text-[#1B2420] placeholder:text-[#808C86] transition-colors focus:border-[#1F4334] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-sans text-xs font-medium text-[#53605A]">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#808C86]"
                strokeWidth={1.6}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Nhập mật khẩu"
                className="w-full rounded-lg border border-[#D8D4CA] bg-[#F8F7F3] py-3 pl-10 pr-11 font-sans text-sm text-[#1B2420] placeholder:text-[#808C86] transition-colors focus:border-[#1F4334] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808C86] transition-colors hover:text-[#1B2420]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F4334] py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-[#163226] active:scale-[0.98] disabled:opacity-60"
          >
            <span>{submitting ? "Đang xác thực..." : "Đăng nhập hệ thống"}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center border-t border-[#EFECE5] pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#53605A] transition-colors hover:text-[#1F4334]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Quay lại trang web chính</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
