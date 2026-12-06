import type { Metadata } from "next";
import { Be_Vietnam_Pro, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  weight: ["400", "500", "600"],
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-ibm-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SI IMPORT & EXPORT COMPANY LIMITED — Xuất Nhập Khẩu Nông Sản B2B",
  description:
    "SI IMPORT & EXPORT COMPANY LIMITED — Xuất nhập khẩu nông sản Việt Nam chuẩn quốc tế, bộ sưu tập nông sản chọn lọc và chuỗi cung ứng Farm-to-Port.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-[var(--accent-primary)]/20 selection:text-[var(--ink-primary)]">
        <SiteConfigProvider>{children}</SiteConfigProvider>
      </body>
    </html>
  );
}
