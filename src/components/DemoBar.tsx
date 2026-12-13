import Link from "next/link";

type Props = { current: "before" | "after" };

/** Slim bar shown on top of the demo sites so visitors can always get back to the case study. */
export default function DemoBar({ current }: Props) {
  const other = current === "before" ? "after" : "before";
  return (
    <div className="demo-bar relative z-50 bg-slate-900 font-sans text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[13px] leading-5">
        <Link href="/" prefetch={false} className="font-medium text-white underline-offset-4 hover:underline">
          &larr; Back to case study
        </Link>
        <p className="text-slate-300">
          Viewing the <strong className="text-white">{current === "before" ? "Before" : "After"}</strong> site
          <span className="hidden sm:inline"> &middot; fictional business, sample data</span>
        </p>
        <Link
          href={`/${other}`}
          prefetch={false}
          className="rounded-full bg-white/10 px-3 py-0.5 font-medium text-white ring-1 ring-white/20 hover:bg-white/20"
        >
          View {other === "before" ? "Before" : "After"} &rarr;
        </Link>
      </div>
    </div>
  );
}
