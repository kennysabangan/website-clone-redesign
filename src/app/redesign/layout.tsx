import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

export default function RedesignLayout({ children }: LayoutProps<"/redesign">) {
  return <div className={cormorant.variable}>{children}</div>;
}
