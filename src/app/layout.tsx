import type { Metadata } from "next";
import { Inter, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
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
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://si-impexp.com"),
  title: "SI IMPORT & EXPORT COMPANY LIMITED — Global Vietnamese Agricultural Export",
  description:
    "Direct-origin Vietnamese agricultural, botanical, eco-friendly, frozen & dried produce export catalog with factory-level QC and global B2B logistics.",
  openGraph: {
    title: "SI IMPORT & EXPORT COMPANY LIMITED — Global Vietnamese Agricultural Export",
    description:
      "Connecting Vietnam's finest farms, artisan workshops, and certified processors directly to global B2B importers.",
    url: "https://si-impexp.com",
    siteName: "SI IMPORT & EXPORT COMPANY LIMITED",
    images: [{ url: "/images/hero-agri.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SI IMPORT & EXPORT COMPANY LIMITED",
    description:
      "Direct-origin Vietnamese natural & agricultural B2B export partner.",
    images: ["/images/hero-agri.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-[var(--accent-primary)]/20 selection:text-[var(--ink-primary)]">
        <SiteConfigProvider>{children}</SiteConfigProvider>
      </body>
    </html>
  );
}
