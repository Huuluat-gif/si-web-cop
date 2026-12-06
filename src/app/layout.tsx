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
  title: "SI IMPORT & EXPORT COMPANY LIMITED — Global B2B Agricultural Export",
  description:
    "SI IMPORT & EXPORT COMPANY LIMITED — Direct-origin Vietnamese agricultural export catalog, collections, and Farm-to-Port B2B logistics.",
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
