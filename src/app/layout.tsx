import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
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
      className={`${beVietnam.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-accent/25 selection:text-ink">
        <SiteConfigProvider>{children}</SiteConfigProvider>
      </body>
    </html>
  );
}
