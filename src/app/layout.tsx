import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["600"],
});

const SITE_URL = "https://kenneth-website-redesign.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website Cloning & Redesign in Custom Code | Kenneth Sabangan",
    template: "%s | Kenneth Sabangan",
  },
  description:
    "Website cloning and redesign in custom code (Next.js) by Kenneth Sabangan: fast, responsive, SEO-ready, no page builders. See a before/after restaurant redesign and a pixel-faithful marketing page clone.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Website Cloning & Redesign in Custom Code | Kenneth Sabangan",
    description:
      "Fast, responsive, SEO-ready Next.js sites with no page builders. Before/after redesign and a pixel-faithful clone with a measured pixel match.",
    images: [{ url: "/images/compare/after-desktop.jpg", width: 1440, height: 900 }],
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
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
