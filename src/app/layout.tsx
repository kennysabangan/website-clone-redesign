import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], display: "swap" });

const SITE_URL = "https://kenneth-website-redesign.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website Redesign & Cloning in Next.js | Kenneth Sabangan",
    template: "%s | Kenneth Sabangan",
  },
  description:
    "Kenneth Sabangan rebuilds dated business websites as fast, mobile-first Next.js sites. Compare a legacy restaurant site with its redesign, live, with measured Lighthouse results.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Website Redesign & Cloning in Next.js | Kenneth Sabangan",
    description:
      "Drag between a dated business website and its Next.js rebuild, then open both and use them.",
    images: [{ url: "/images/compare/after-desktop.jpg", width: 2160, height: 1215 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
