import Link from "next/link";

/**
 * Slim bar above the two restaurant sites so visitors can get back to the case study.
 * The inline script hides it before first paint when the page runs in a preview frame.
 */
export default function DemoBar({ current }: { current: "original" | "redesign" }) {
  const other = current === "original" ? "redesign" : "original";
  const link = "inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline";
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: "if(self!==top)document.documentElement.setAttribute('data-embedded','')",
        }}
      />
      <aside aria-label="About this demo" className="demo-bar border-b border-line bg-white font-sans text-ink">
        <div className="flex items-center justify-between gap-x-4 px-4 text-[13px] leading-5 font-medium sm:px-6 lg:px-10">
          <Link href="/" prefetch={false} className={link}>
            Back to case study
          </Link>
          <p className="hidden text-muted sm:block">Demo by Kenneth Sabangan. The restaurant is fictional.</p>
          <Link href={`/${other}`} prefetch={false} className={link}>
            {other === "original" ? "See the old site" : "See the new site"}
          </Link>
        </div>
      </aside>
    </>
  );
}
