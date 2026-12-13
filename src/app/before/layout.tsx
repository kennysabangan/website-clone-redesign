import type { Metadata, Viewport } from "next";
import "./before.css";

export const metadata: Metadata = {
  // Deliberately weak, 2010-style metadata (one of the SEO problems the redesign fixes).
  title: { absolute: "Welcome to Ferraro's!!" },
  description: undefined,
};

// No responsive viewport: phones render the page as a zoomed-out 980px desktop layout,
// exactly like most small-business sites built around 2010 (pinch-to-zoom, no horizontal scroll).
export const viewport: Viewport = {
  width: 980,
  // null removes the inherited "initial-scale=1" so phones zoom out to fit the 980px page.
  initialScale: null as unknown as number,
};

export default function BeforeLayout({ children }: LayoutProps<"/before">) {
  return children;
}
