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
    default: "Website Clone & Redesign Demo | Kenneth Sabangan",
    template: "%s | Kenneth Sabangan",
  },
  description:
    "A before-and-after website redesign case study by Kenneth Sabangan: a dated 2010 restaurant site rebuilt as a fast, mobile-first, conversion-focused Next.js site.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Website Clone & Redesign Demo | Kenneth Sabangan",
    description:
      "See a dated 2010 small-business website transformed into a modern, conversion-focused site. Interactive before/after slider and audit scores.",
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
