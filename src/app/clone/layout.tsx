import localFont from "next/font/local";

// Same Inter variable file the reference comp uses, so glyphs render identically.
const fieldhouseFont = localFont({
  src: "../../fonts/inter-latin-wght.woff2",
  variable: "--font-fieldhouse",
  weight: "100 900",
  display: "swap",
});

export default function CloneLayout({ children }: LayoutProps<"/clone">) {
  return <div className={fieldhouseFont.variable}>{children}</div>;
}
