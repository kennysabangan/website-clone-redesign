import Image from "next/image";
import Link from "next/link";
import Showcase, { type Note } from "@/components/landing/Showcase";
import { audit } from "@/lib/audit";
import { cloneMatch } from "@/lib/clone-match";

const EMAIL = "hello@scalesolving.com";
const MAILTO = `mailto:${EMAIL}?subject=Website%20redesign%20project`;

const wrap = "mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-10";
const h2 = "text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance sm:text-4xl lg:text-5xl";
const btn = "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-semibold transition-colors";
const btnPrimary = `${btn} bg-brand text-white hover:bg-brand-dark`;
const btnSecondary = `${btn} border border-stone-400 bg-white text-ink hover:border-ink`;

const weight = (kb: number) => (kb >= 1000 ? `${(kb / 1000).toFixed(1)} MB` : `${Math.round(kb)} KB`);
const seconds = (n: number) => `${n.toFixed(1)} s`;

const NOTES: Note[] = [
  {
    title: "Visual hierarchy",
    before: "Nine tabs, a ticker and a sidebar all compete. Nothing leads.",
    after: "One photo, one headline, one red button.",
  },
  {
    title: "Phone layout",
    before: "A 980px page shrunk to fit. Body text lands around 4px.",
    after: "Built for 390px first, with 44px buttons and a fixed booking bar.",
  },
  {
    title: "Speed",
    before: `${weight(audit.before.weightKb)} of full-size photos on the first load.`,
    after: `${weight(audit.after.weightKb)}, with each photo sized to the screen.`,
  },
  {
    title: "Path to a booking",
    before: "Phone only, during opening hours.",
    after: "Book a table or price an event at any hour.",
  },
];

const METRICS = [
  {
    label: "Largest Contentful Paint",
    before: seconds(audit.before.lcpSeconds),
    after: seconds(audit.after.lcpSeconds),
    note: "Time until the main content shows",
  },
  {
    label: "Cumulative Layout Shift",
    before: audit.before.cls.toFixed(2),
    after: audit.after.cls.toFixed(2),
    note: "Both hold steady. Under 0.1 is good",
  },
  {
    label: "Mobile score",
    before: String(audit.before.performance),
    after: String(audit.after.performance),
    note: "Lighthouse performance, out of 100",
  },
  {
    label: "Page weight",
    before: weight(audit.before.weightKb),
    after: weight(audit.after.weightKb),
    note: "Data a phone downloads on first visit",
  },
];

const CHANGES = [
  {
    title: "Images",
    before: "Five photos at up to 1 MB each, all loaded at once.",
    after: "AVIF or WebP sized per device. The hero loads first, the rest on scroll.",
  },
  {
    title: "Menu",
    before: "Locked in a 4.2 MB PDF that search engines and phones struggle with.",
    after: "Dishes, photos and prices on the page.",
  },
  {
    title: "Events",
    before: "“Please call the restaurant for pricing.”",
    after: "A quote form with a live estimate, clear error messages and a confirmation.",
  },
  {
    title: "Trust",
    before: "A visitor counter and two guestbook lines at the bottom.",
    after: "Rating beside the main button, six reviews and three recent events.",
  },
  {
    title: "Search",
    before: "Titled “Welcome to Ferraro's!!” with no description.",
    after: "Descriptive title, real text content and Restaurant schema.",
  },
  {
    title: "Accessibility",
    before: `Missing alt text and unlabeled fields. Lighthouse: ${audit.before.accessibility}.`,
    after: `Labels, contrast, focus states and keyboard support. Lighthouse: ${audit.after.accessibility}.`,
  },
];

const STEPS = [
  {
    title: "Rebuild and measure",
    text: "I recreate the current site as it is and run Lighthouse on it. That gives us an honest baseline and shows what costs you customers.",
  },
  {
    title: "Pick the one action",
    text: "Bookings, calls or quote requests. The page order, buttons and forms are all planned around it.",
  },
  {
    title: "Design with real content",
    text: "Your photos, prices and reviews go in from day one, on a phone screen first.",
  },
  {
    title: "Build, test, hand over",
    text: "Next.js on Vercel, re-measured against the baseline. You own the code and get a walkthrough.",
  },
];

const FITS = [
  ["Redesign my outdated website", "New layout, same business, clearer path to a sale."],
  ["Clone my site into custom code", "Leave Wix, Squarespace or an old theme without changing the look."],
  ["Turn a Figma file into a site", "Matched to the design and checked with a pixel diff."],
  ["Fix slow pages", "Images, scripts and Core Web Vitals."],
];

export default function Home() {
  return (
    <div className="bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <nav className={`${wrap} flex h-16 items-center justify-between gap-3`} aria-label="Main">
          <Link href="/" className="inline-flex min-h-11 items-center text-lg font-semibold tracking-[-0.02em] whitespace-nowrap">
            Kenneth Sabangan
          </Link>
          <div className="hidden items-center gap-8 text-[15px] font-medium text-muted md:flex">
            <a href="#audit" className="hover:text-ink">Results</a>
            <a href="#changes" className="hover:text-ink">What changed</a>
            <a href="#clone" className="hover:text-ink">Cloning</a>
            <a href="#method" className="hover:text-ink">Method</a>
          </div>
          <a
            href={MAILTO}
            className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-brand px-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Hire Kenneth
          </a>
        </nav>
      </header>

      <main>
        {/* The comparison is the hero */}
        <section className={`${wrap} pt-7 pb-16 md:pt-10 lg:pb-20`} aria-labelledby="title">
          <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-14">
            <h1 id="title" className="text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.6rem]">
              Your dated website, rebuilt to win customers
            </h1>
            <p className="max-w-xl leading-relaxed text-pretty text-muted sm:text-lg">
              One restaurant, two websites.
              <span className="hidden sm:inline">
                {" "}The first is stuck in 2010. The second is my Next.js rebuild, and both are live below.
              </span>
              <span className="sm:hidden"> Drag to see the rebuild.</span>
            </p>
          </div>
          <div className="mt-5 md:mt-8">
            <Showcase notes={NOTES} />
          </div>
        </section>

        {/* Audit strip */}
        <section id="audit" className="scroll-mt-16 border-y border-line bg-paper" aria-labelledby="audit-title">
          <div className={`${wrap} py-14 lg:py-16`}>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2 id="audit-title" className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                Measured on a simulated mid-range phone
              </h2>
              <p className="text-[15px] text-muted">Lighthouse, slow 4G, median of 3 runs</p>
            </div>
            <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-4">
              {METRICS.map((m) => (
                <div key={m.label} className="min-w-0">
                  <dt className="font-semibold">{m.label}</dt>
                  <dd className="mt-3 text-[15px] text-muted">
                    Original <span className="font-semibold text-legacy">{m.before}</span>
                  </dd>
                  <dd className="mt-0.5 text-4xl font-semibold tracking-[-0.035em] whitespace-nowrap text-brand sm:text-5xl">
                    <span className="sr-only">Redesigned </span>
                    {m.after}
                  </dd>
                  <dd className="mt-2 text-sm leading-snug text-muted">{m.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* What changed */}
        <section id="changes" className={`${wrap} scroll-mt-16 py-20 lg:py-28`}>
          <h2 className={`${h2} max-w-3xl`}>Six fixes, and what each one replaced</h2>
          <div className="mt-10 border-t border-ink lg:mt-14">
            <div className="hidden grid-cols-[1fr_2fr_2fr] gap-10 border-b border-line py-3 text-[15px] font-semibold md:grid" aria-hidden="true">
              <span />
              <span className="text-legacy">Original</span>
              <span className="text-brand">Redesigned</span>
            </div>
            {CHANGES.map((c) => (
              <div key={c.title} className="grid gap-3 border-b border-line py-6 md:grid-cols-[1fr_2fr_2fr] md:gap-10">
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{c.title}</h3>
                <p className="leading-relaxed text-muted">
                  <span className="font-semibold text-legacy md:sr-only">Original: </span>
                  {c.before}
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-brand md:sr-only">Redesigned: </span>
                  {c.after}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* The complete site */}
        <section className="bg-paper py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16`}>
            <div className="min-w-0">
              <h2 className={h2}>A complete site you can use, not a mockup</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Every button works. Leave the quote form half empty to see how it handles mistakes, then finish it and
                read the confirmation.
              </p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {[
                  ["/after#menu", "Menu with photos and prices"],
                  ["/after#reserve", "Table booking"],
                  ["/after#services", "Private dinners, catering and classes, with quotes"],
                  ["/after#gallery", "Gallery and recent events"],
                  ["/after#reviews", "Reviews and common questions"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} prefetch={false} className="flex min-h-13 items-center justify-between gap-4 py-2 font-semibold hover:text-brand">
                      {label}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/after" className={`${btnPrimary} mt-8 w-full sm:w-auto`}>
                Open the redesigned site
              </Link>
            </div>
            <Image
              src="/images/compare/quote-drawer.jpg"
              alt="The redesigned site with the event quote form open, showing a live price estimate"
              width={2160}
              height={1440}
              sizes="(min-width: 1024px) 690px, 100vw"
              className="h-auto w-full rounded-lg border border-stone-300"
            />
          </div>
        </section>

        {/* Clone */}
        <section id="clone" className={`${wrap} grid scroll-mt-16 items-center gap-10 py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-28`}>
          <div className="order-last grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:order-none">
            {(["reference", "clone"] as const).map((k) => (
              <figure key={k} className="min-w-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-stone-300">
                  <Image
                    src={`/images/clone-compare/${k}-desktop.jpg`}
                    alt={k === "reference" ? "Design file for the Fieldhouse coworking page" : "The same page rebuilt in Next.js"}
                    width={1440}
                    height={cloneMatch.desktop.refHeight}
                    sizes="(min-width: 1024px) 340px, 50vw"
                    className="absolute inset-x-0 top-0 h-auto w-full"
                  />
                </div>
                <figcaption className="mt-2.5 text-[15px] font-semibold">{k === "reference" ? "Design file" : "Next.js build"}</figcaption>
              </figure>
            ))}
          </div>
          <div className="min-w-0">
            <h2 className={h2}>Happy with your design? I can match it in code</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              This coworking page was rebuilt from a design file without a page builder. A script compares the two
              pixel by pixel: {cloneMatch.desktop.match.toFixed(1)}% match on desktop and{" "}
              {cloneMatch.mobile.match.toFixed(1)}% on phones.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/clone/compare" prefetch={false} className={btnPrimary}>
                Inspect the match
              </Link>
              <Link href="/clone" prefetch={false} className={btnSecondary}>
                Open the clone
              </Link>
            </div>
          </div>
        </section>

        {/* Method */}
        <section id="method" className="scroll-mt-16 border-t border-line py-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} max-w-3xl`}>How a rebuild runs</h2>
            <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="min-w-0 border-t border-ink pt-4">
                  <h3 className="text-xl font-semibold tracking-[-0.01em]">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About + contact */}
        <section id="contact" className="scroll-mt-16 bg-brand-soft py-20 lg:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16`}>
            <div className="min-w-0">
              <h2 className={h2}>Send me your URL. I&apos;ll send back a free mini-audit</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
                I&apos;m Kenneth Sabangan, founder of ScaleSolving LLC. I&apos;ve been writing code since 2020, building
                websites, web apps and automations for small businesses that need more customers and less manual work.
              </p>
              <a href={MAILTO} className={`${btnPrimary} mt-8 w-full sm:w-auto`}>
                Get a free mini-audit
              </a>
              <p className="mt-3">
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                  {EMAIL}
                </a>
              </p>
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold">Projects I take on</h3>
              <ul className="mt-4 divide-y divide-brand/20 border-y border-brand/20">
                {FITS.map(([t, d]) => (
                  <li key={t} className="py-4">
                    <p className="font-semibold">{t}</p>
                    <p className="mt-0.5 text-stone-700">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-col gap-3 py-8 text-sm leading-relaxed text-muted md:flex-row md:justify-between`}>
        <p className="max-w-2xl">
          Ferraro&apos;s and Fieldhouse are fictional businesses. I built both the original and the redesign, and all
          reviews, prices and names are sample data. Photos from Unsplash.
        </p>
        <p>
          Built by{" "}
          <a href="https://github.com/kennysabangan" className="font-semibold text-ink underline underline-offset-4">
            Kenneth Sabangan
          </a>
        </p>
      </footer>
    </div>
  );
}
