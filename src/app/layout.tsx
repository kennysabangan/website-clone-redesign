import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { MotionProvider } from "@/components/Motion";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const SITE_URL = "https://kenneth-website-redesign.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Your dated website, rebuilt to win customers | Kenneth Sabangan",
    template: "%s | Kenneth Sabangan",
  },
  description:
    "One restaurant, two websites. Drag to compare a 2009 restaurant site with its modern redesign, then browse both. By Kenneth Sabangan, ScaleSolving LLC.",
  authors: [{ name: "Kenneth Sabangan", url: "https://github.com/kennysabangan" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Your dated website, rebuilt to win customers",
    description: "One restaurant, two websites. Drag to compare the old 2009 site with the new design.",
    images: [{ url: "/images/compare/new-desktop.jpg", width: 1920, height: 1080 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // suppressHydrationWarning: DemoBar's inline script may add data-embedded before hydration.
  return (
    <html lang="en" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
