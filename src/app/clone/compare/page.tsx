import type { Metadata } from "next";
import Link from "next/link";
import CompareViewer from "@/components/clone/CompareViewer";
import { cloneMatch } from "@/lib/clone-match";

export const metadata: Metadata = {
  title: "Design and finished page, compared",
  description:
    "A marketing page design next to the finished website, with a measured match. Built by Kenneth Sabangan.",
};

const steps = [
  {
    title: "Measure the design",
    text: "I take the exact spacing, type sizes and colors from the design before writing any code.",
  },
  {
    title: "Build it by hand",
    text: "A real website with fast photos, working links and keyboard support. No template and no page builder.",
  },
  {
    title: "Check every pixel",
    text: "A script takes a screenshot of both on a desktop and a phone, then counts the pixels that differ.",
  },
];

export default function ComparePage() {
  const fmt = (n: number) => `${n.toFixed(1)}%`;
  const stats = [
    { label: "Match on desktop, 1440px wide", value: fmt(cloneMatch.desktop.match) },
    { label: "Match on phones, 375px wide", value: fmt(cloneMatch.mobile.match) },
    {
      label: "Difference in page height",
      value: `${Math.abs(cloneMatch.desktop.refHeight - cloneMatch.desktop.cloneHeight)} px`,
    },
  ];

  return (
    <div className="bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main">
          <Link href="/" className="flex min-h-11 min-w-0 items-center">
            <span className="truncate font-semibold tracking-tight">Kenneth Sabangan</span>
          </Link>
          <Link
            href="/clone"
            prefetch={false}
            className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:px-5"
          >
            Open the page
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 pt-14 pb-10 text-center sm:px-6 sm:pt-20">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            From design file to finished page
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
            On one side, a design for a made-up coworking brand, like the Figma file or screenshot a client sends. On
            the other, the working website I built to match it.
          </p>
          <dl className="mx-auto mt-10 grid max-w-3xl border-y border-line text-left sm:grid-cols-3 sm:text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex min-w-0 items-center justify-between gap-4 border-b border-line py-3 last:border-b-0 sm:flex-col-reverse sm:justify-end sm:gap-1 sm:border-r sm:border-b-0 sm:px-4 sm:py-5 sm:last:border-r-0">
                <dt className="text-sm leading-snug text-muted">{s.label}</dt>
                <dd className="text-2xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" aria-label="Comparison viewer">
          <CompareViewer shots={cloneMatch} />
        </section>

        <section className="border-t border-line bg-paper py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it was built</h2>
            <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.title} className="min-w-0 border-t-2 border-ink pt-4">
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/clone"
                prefetch={false}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Open the page
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-line bg-white px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
              >
                Back to the case study
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Fieldhouse Workspace is a fictional brand. Photos from Unsplash.</p>
          <p className="font-medium text-ink">Built by Kenneth Sabangan, ScaleSolving LLC</p>
        </div>
      </footer>
    </div>
  );
}
