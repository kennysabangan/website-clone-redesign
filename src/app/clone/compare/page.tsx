import type { Metadata } from "next";
import Link from "next/link";
import CompareViewer from "@/components/clone/CompareViewer";
import { cloneMatch } from "@/lib/clone-match";

export const metadata: Metadata = {
  title: "Reference vs Clone: Pixel-Faithful Next.js Clone",
  description:
    "Side-by-side comparison of a marketing page design and its pixel-faithful Next.js clone, with a measured pixel match. Built by Kenneth Sabangan.",
};

const steps = [
  {
    title: "Measure the reference",
    text: "Spacing, type scale, colors and breakpoints are pulled from the design (or a live page) into tokens before any code is written.",
  },
  {
    title: "Rebuild in custom code",
    text: "Semantic Next.js + Tailwind components, optimized images, metadata and accessible markup. No page builder, no template.",
  },
  {
    title: "Verify pixel by pixel",
    text: "An automated script screenshots both at 1440px and 375px and runs a pixel diff, so the match is measured, not eyeballed.",
  },
];

export default function ComparePage() {
  const fmt = (n: number) => `${n.toFixed(1)}%`;
  const stats = [
    { label: "Pixel match at 1440px", value: fmt(cloneMatch.desktop.match) },
    { label: "Pixel match at 375px", value: fmt(cloneMatch.mobile.match) },
    {
      label: "Page height drift",
      value: `${Math.abs(cloneMatch.desktop.refHeight - cloneMatch.desktop.cloneHeight)} px`,
    },
    { label: "Page builders used", value: "0" },
  ];

  return (
    <div className="bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">KS</span>
            <span className="truncate font-semibold tracking-tight">Kenneth Sabangan</span>
          </Link>
          <Link
            href="/clone"
            prefetch={false}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-slate-700 sm:px-5"
          >
            Open live clone
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 pt-14 pb-10 text-center sm:px-6 sm:pt-20">
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">Showcase 2 · Pixel-faithful clone</p>
          <h1 className="mt-4 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            Reference vs clone
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
            The reference is a static design comp for a fictional coworking brand, standing in for the screenshot or
            Figma file a client sends. The clone is a production Next.js page built from scratch to match it.
          </p>
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex min-w-0 flex-col-reverse justify-end rounded-2xl bg-slate-50 px-3 py-4 ring-1 ring-slate-200">
                <dt className="mt-1 text-xs leading-snug text-muted">{s.label}</dt>
                <dd className="text-2xl font-semibold text-emerald-700 tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" aria-label="Comparison viewer">
          <CompareViewer shots={cloneMatch} />
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How the clone was built</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-slate-200">
                  <span className="text-sm font-semibold text-brand tabular-nums">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/clone"
                prefetch={false}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
              >
                Open the live clone &rarr;
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-ink ring-1 ring-slate-300 hover:ring-slate-400"
              >
                Back to the case study
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Fieldhouse Workspace is a fictional brand. Photos via Unsplash.</p>
          <p>
            Built by{" "}
            <a href="https://github.com/kennysabangan" className="font-semibold text-ink underline underline-offset-4">
              Kenneth Sabangan
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
