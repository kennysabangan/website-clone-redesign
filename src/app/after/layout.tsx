import { Bodoni_Moda } from "next/font/google";

const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], display: "swap", weight: "500" });

export default function AfterLayout({ children }: LayoutProps<"/after">) {
  return <div className={bodoni.variable}>{children}</div>;
}
