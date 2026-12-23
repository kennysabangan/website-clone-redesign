import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  const link = "inline-flex h-12 items-center justify-center rounded border border-ink px-7 font-semibold transition-colors";
  return (
    <main className="mx-auto flex min-h-dvh max-w-[80rem] flex-col justify-center px-4 py-16 sm:px-6 lg:px-10">
      <h1 className="text-4xl leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
        We can&apos;t find that page
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted">
        The address may be mistyped, or the page may have moved. The case study is a good place to start.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={`${link} bg-ink text-white hover:border-brand hover:bg-brand`}>
          Go to the case study
        </Link>
        <Link href="/redesign" prefetch={false} className={`${link} hover:bg-ink hover:text-white`}>
          View the restaurant site
        </Link>
      </div>
    </main>
  );
}
