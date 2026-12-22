import type { Metadata, Viewport } from "next";
import "./original.css";

export const metadata: Metadata = {
  // Weak on purpose, like the rest of this page.
  title: { absolute: "Welcome to Ferraro's Trattoria!!!" },
  description: undefined,
};

// No responsive viewport: phones shrink the 980px page to fit, as sites from 2009 did.
export const viewport: Viewport = {
  width: 980,
  // null removes the inherited "initial-scale=1" so phones zoom out to fit the 980px page.
  initialScale: null as unknown as number,
};

export default function OriginalLayout({ children }: LayoutProps<"/original">) {
  return children;
}
