import Image from "next/image";
import Link from "next/link";
import CompareSlider from "@/components/landing/CompareSlider";
import { audit, type Scores } from "@/lib/audit";
import { cloneMatch } from "@/lib/clone-match";

const EMAIL = "hello@scalesolving.com";
const MAILTO = `mailto:${EMAIL}?subject=Website%20redesign%20project`;

const SCORE_LABELS: { key: keyof Scores; label: string }[] = [
  { key: "performance", label: "Performance" },
  { key: "accessibility", label: "Accessibility" },
  { key: "bestPractices", label: "Best Practices" },
  { key: "seo", label: "SEO" },
];

function scoreColor(n: number) {
  if (n >= 90) return { stroke: "#0c8a4b", text: "text-emerald-700", bg: "bg-emerald-50" };
  if (n >= 50) return { stroke: "#c2610c", text: "text-orange-700", bg: "bg-orange-50" };
  return { stroke: "#d92d20", text: "text-red-700", bg: "bg-red-50" };
}

function ScoreRing({ value, label }: { value: number; label: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const color = scoreColor(value);
  return (
    <div className="flex min-w-0 flex-col items-center text-center">
      <div className={`relative aspect-square w-full max-w-[4.75rem] rounded-full sm:max-w-24 ${color.bg}`}>
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={r} fill="none" stroke={color.stroke} strokeOpacity="0.15" strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke={color.stroke}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - value / 100)}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center text-xl font-semibold tabular-nums min-[400px]:text-2xl sm:text-[1.7rem] ${color.text}`}>
          {value}
        </span>
      </div>
      <p className="mt-2 text-[11px] leading-tight font-medium text-muted min-[400px]:text-xs sm:text-sm">{label}</p>
    </div>
  );
}

const changes = [
  {
    title: "Speed",
    icon: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
    before: "Five full-size photos (up to 1 MB each) loaded at once, no compression, no lazy loading.",
    after: "Responsive WebP/AVIF images sized per device, hero preloaded, everything below the fold lazy-loaded.",
    why: "Visitors on phones leave when a page takes more than a few seconds. Faster pages keep them and rank better.",
  },
  {
    title: "Mobile-first",
    icon: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zm3 17h2",
    before: "Fixed 960px layout. On a phone the whole page shrinks to unreadable 4px text and needs pinch-zoom.",
    after: "Fluid layout tested at 375 and 390px, 16px+ body text, 44px tap targets and a sticky Reserve / Call bar.",
    why: "Most restaurant searches happen on a phone, often minutes before someone decides where to eat.",
  },
  {
    title: "Trust signals",
    icon: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z",
    before: "A visitor counter, a Flash gallery that no longer works, and two guestbook quotes at the bottom.",
    after: "Star rating and review count in the hero, six recent reviews, years in business, live “open now” status.",
    why: "New customers look for proof that others chose this place. Showing it early removes the doubt.",
  },
  {
    title: "Clear CTAs & booking",
    icon: "M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z",
    before: "“Reservations by phone only during business hours.” Nine nav links, no primary action.",
    after: "One action everywhere: Reserve a table. A 30-second booking widget with real time slots and instant confirmation.",
    why: "Every extra step loses customers. Online booking captures the people browsing after closing time.",
  },
  {
    title: "Local SEO",
    icon: "M21 21l-4.3-4.3M11 18a7 7 0 110-14 7 7 0 010 14z",
    before: "Page title “Welcome to Ferraro's!!”, no meta description, menu locked inside a PDF, no structured data.",
    after: "Keyword-rich title and description, crawlable menu with prices, Restaurant schema with hours, rating and address.",
    why: "Search engines can finally read what the business sells, where it is and when it is open.",
  },
  {
    title: "Accessibility",
    icon: "M12 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM5 9l7 1 7-1M12 10v5m0 0l-3 6m3-6l3 6",
    before: "Images without alt text, gray-on-beige 10px text, blinking text, form fields without labels.",
    after: "Descriptive alt text, WCAG AA contrast, labeled inputs, keyboard-friendly controls, reduced-motion support.",
    why: "Everyone can use the site, including older regulars, and it lowers legal risk for the business.",
  },
];

const USE_CASES: [string, string][] = [
  [
    "Clone my site into custom code",
    "Move an existing site off a page builder or old theme into fast, maintainable Next.js, matching the current look.",
  ],
  [
    "Redesign my outdated website",
    "Modernize a dated small-business site with a mobile-first layout, clear calls to action and trust signals.",
  ],
  [
    "Turn a Figma file or screenshot into a website",
    "Pixel-faithful build from your design, responsive at every screen size and ready to deploy.",
  ],
  [
    "Fix a slow site and Core Web Vitals",
    "Image optimization, lighter code and better loading so pages pass Lighthouse and keep visitors.",
  ],
  [
    "Make my site mobile-friendly",
    "No sideways scrolling, readable text and tap-friendly buttons on every phone.",
  ],
  [
    "Landing page for ads or a launch",
    "One focused page with a booking, quote or lead form, SEO metadata and analytics wired up.",
  ],
];

const steps = [
  {
    n: "01",
    title: "Clone & audit",
    text: "I rebuild your current site as-is, then run Lighthouse and a conversion review to find what is costing you customers.",
  },
  {
    n: "02",
    title: "Redesign for conversions",
    text: "A mobile-first layout built around one goal (bookings, calls or quotes), with your real photos, reviews and offers.",
  },
  {
    n: "03",
    title: "Launch & hand off",
    text: "Deployed on Vercel with SEO, analytics and forms wired up. You get the code, a walkthrough and easy edits.",
  },
];

export default function Home() {
  const avg = (s: Scores) => Math.round((s.performance + s.accessibility + s.bestPractices + s.seo) / 4);

  return (
    <div className="bg-white text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">KS</span>
            <span className="truncate font-semibold tracking-tight">Kenneth Sabangan</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
            <a href="#redesign" className="hover:text-ink">Redesign</a>
            <a href="#clone" className="hover:text-ink">Clone</a>
            <a href="#scores" className="hover:text-ink">Scores</a>
            <a href="#use-cases" className="hover:text-ink">Use cases</a>
            <a href="#about" className="hover:text-ink">About</a>
          </div>
          <a
            href={MAILTO}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-slate-700 sm:px-5"
          >
            Hire Kenneth
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-x-clip">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#eef2ff_0%,rgba(255,255,255,0)_70%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-4xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-muted ring-1 ring-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              Kenneth Sabangan · Next.js developer
            </p>
            <h1 className="mt-6 text-[2.5rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
              Website cloning and redesign in <span className="text-brand">custom code</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
              Fast, responsive, SEO-ready Next.js sites. No page builders. Below are two working showcases: a dated
              restaurant site redesigned to win bookings, and a pixel-faithful clone of a marketing page.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#redesign"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
              >
                See the redesign
              </a>
              <Link
                href="/clone/compare"
                prefetch={false}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-ink ring-1 ring-slate-300 transition hover:ring-slate-400"
              >
                See the pixel-faithful clone
              </Link>
            </div>
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-5 px-4 pb-20 sm:px-6 md:grid-cols-2">
            {[
              {
                href: "#redesign",
                n: "Showcase 1",
                title: "Before/after redesign",
                text: "A 2010 restaurant site rebuilt for speed, mobile and bookings.",
                img: "/images/compare/after-desktop.jpg",
                alt: "Preview of the redesigned Ferraro's Trattoria website",
                h: 900,
              },
              {
                href: "#clone",
                n: "Showcase 2",
                title: "Pixel-faithful clone",
                text: `A marketing page rebuilt in Next.js with a ${cloneMatch.desktop.match.toFixed(1)}% measured pixel match.`,
                img: "/images/clone-compare/clone-desktop.jpg",
                alt: "Preview of the Fieldhouse Workspace clone",
                h: cloneMatch.desktop.cloneHeight,
              },
            ].map((c) => (
              <a
                key={c.n}
                href={c.href}
                className="group min-w-0 overflow-hidden rounded-3xl bg-white text-left ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-50">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    width={1440}
                    height={c.h}
                    sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                    className="absolute inset-x-0 top-0 h-auto w-full"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold tracking-wide text-brand uppercase">{c.n}</p>
                  <h2 className="mt-1 text-xl font-semibold">{c.title}</h2>
                  <p className="mt-1 text-muted">{c.text}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Showcase 1: redesign */}
        <section id="redesign" className="scroll-mt-20 border-t border-slate-200 pt-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Showcase 1 · Redesign</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              From a 2010 website to a site that fills tables.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
              I recreated a dated website for a fictional family restaurant, then rebuilt it as a fast, mobile-first
              site designed to turn visitors into bookings. Both versions are real, working pages.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/after"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
              >
                Open the After site &rarr;
              </Link>
              <Link
                href="/before"
                prefetch={false}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-ink ring-1 ring-slate-300 transition hover:ring-slate-400"
              >
                Open the Before site
              </Link>
            </div>
            <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200 pt-8">
              <div className="min-w-0">
                <dt className="text-xs text-muted sm:text-sm">Performance</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-3xl">
                  {audit.before.performance} <span className="text-slate-400">&rarr;</span>{" "}
                  <span className="text-emerald-700">{audit.after.performance}</span>
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-muted sm:text-sm">Avg. Lighthouse</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-3xl">
                  {avg(audit.before)} <span className="text-slate-400">&rarr;</span>{" "}
                  <span className="text-emerald-700">{avg(audit.after)}</span>
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-muted sm:text-sm">Taps to book</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-3xl">
                  Call <span className="text-slate-400">&rarr;</span> <span className="text-emerald-700">2</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Before/after slider */}
        <section id="compare" className="scroll-mt-20 px-4 pt-12 pb-24 sm:px-6">
          <CompareSlider />
        </section>

        {/* Scores */}
        <section id="scores" className="scroll-mt-20 bg-slate-50 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">Audit results</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Lighthouse scores, before and after.
              </h2>
              <p className="mt-4 text-lg text-muted">
                Mobile audit with simulated slow 4G, run against both live demo pages.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {(["before", "after"] as const).map((k) => (
                <div key={k} className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">{k === "before" ? "Before (2010 site)" : "After (redesign)"}</h3>
                    <Link href={`/${k}`} prefetch={false} className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
                      View page
                    </Link>
                  </div>
                  <div className="mt-6 grid grid-cols-4 gap-1.5 sm:gap-4">
                    {SCORE_LABELS.map((s) => (
                      <ScoreRing key={s.key} value={audit[k][s.key]} label={s.label} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
              <table className="w-full table-fixed text-left text-sm sm:text-base">
                <caption className="sr-only">Key page metrics before and after the redesign</caption>
                <thead className="border-b border-slate-200 bg-slate-50 text-xs text-muted uppercase sm:text-sm">
                  <tr>
                    <th scope="col" className="w-[38%] px-4 py-3 font-semibold sm:px-6">Metric</th>
                    <th scope="col" className="px-2 py-3 font-semibold sm:px-6">Before</th>
                    <th scope="col" className="px-2 py-3 font-semibold sm:px-6">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {audit.metrics.map((m) => (
                    <tr key={m.label}>
                      <th scope="row" className="px-4 py-4 align-top font-medium sm:px-6">
                        {m.label}
                        <span className="mt-0.5 block text-xs font-normal text-muted">{m.note}</span>
                      </th>
                      <td className="px-2 py-4 align-top font-semibold text-red-700 tabular-nums sm:px-6">{m.before}</td>
                      <td className="px-2 py-4 align-top font-semibold text-emerald-700 tabular-nums sm:px-6">{m.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* What changed */}
        <section id="changes" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">What changed and why</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Six fixes that turn visitors into customers.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {changes.map((c) => (
                <article key={c.title} className="flex min-w-0 flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={c.icon} />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
                  <dl className="mt-4 space-y-3 text-[15px] leading-relaxed">
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-red-700 uppercase">Before</dt>
                      <dd className="mt-1 text-muted">{c.before}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">After</dt>
                      <dd className="mt-1 text-ink">{c.after}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-muted">
                    <strong className="text-ink">Why it matters: </strong>
                    {c.why}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase 2: clone */}
        <section id="clone" className="scroll-mt-20 bg-slate-50 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">Showcase 2 · Pixel-faithful clone</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Your design, rebuilt in clean Next.js.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                I took a marketing page design for a fictional coworking brand and rebuilt it from scratch as a
                responsive Next.js page: no page builder, no template. A script screenshots both at 1440px and 375px and
                measures the difference pixel by pixel.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-3">
                {[
                  [`${cloneMatch.desktop.match.toFixed(1)}%`, "match at 1440px"],
                  [`${cloneMatch.mobile.match.toFixed(1)}%`, "match at 375px"],
                  [`${Math.abs(cloneMatch.desktop.refHeight - cloneMatch.desktop.cloneHeight)} px`, "height drift"],
                ].map(([v, l]) => (
                  <div key={l} className="flex min-w-0 flex-col-reverse justify-end rounded-2xl bg-white px-3 py-4 ring-1 ring-slate-200">
                    <dt className="mt-1 text-xs leading-snug text-muted">{l}</dt>
                    <dd className="text-xl font-semibold text-emerald-700 tabular-nums sm:text-2xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/clone/compare"
                  prefetch={false}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold whitespace-nowrap text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
                >
                  Compare reference vs clone &rarr;
                </Link>
                <Link
                  href="/clone"
                  prefetch={false}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold whitespace-nowrap text-ink ring-1 ring-slate-300 transition hover:ring-slate-400"
                >
                  Open the live clone
                </Link>
              </div>
            </div>
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
              {(["reference", "clone"] as const).map((k) => (
                <figure key={k} className="min-w-0">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-200">
                    <Image
                      src={`/images/clone-compare/${k}-desktop.jpg`}
                      alt={k === "reference" ? "Reference design comp, top of page" : "Next.js clone, top of page"}
                      width={1440}
                      height={cloneMatch.desktop.refHeight}
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="absolute inset-x-0 top-0 h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2 text-center text-sm font-semibold">
                    {k === "reference" ? "Reference design" : "Next.js clone"}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">Use cases</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Projects I can take on for you.
              </h2>
            </div>
            <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {USE_CASES.map(([title, text]) => (
                <li key={title} className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-slate-200">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="bg-slate-50 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">How I work</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                The same process, for your business.
              </h2>
            </div>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n} className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-slate-200">
                  <span className="text-sm font-semibold text-brand tabular-nums">{s.n}</span>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">About</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Hi, I&apos;m Kenneth Sabangan.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                I&apos;m the founder of <strong className="text-ink">ScaleSolving LLC</strong>, an AI automation agency.
                I&apos;ve been writing code since 2020, and for 6+ years I&apos;ve built websites, web apps and automations
                for small businesses that need more customers and fewer manual tasks.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                If your website looks like the Before version, I can rebuild it into something you&apos;re proud to
                share, and that actually brings in bookings, calls and quote requests.
              </p>
            </div>
            <ul className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                ["Next.js, React, TypeScript", "Fast, modern sites that are easy to maintain"],
                ["Conversion-focused design", "Every section points to one clear action"],
                ["SEO & performance", "90+ Lighthouse targets, local SEO and schema"],
                ["AI automation", "Booking, lead follow-up and CRM workflows"],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-white sm:px-12">
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Is your website still living in 2010?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Send me your URL. I&apos;ll reply with a free mini-audit and a plan to modernize it.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={MAILTO}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:bg-slate-100"
              >
                Get my free mini-audit
              </a>
              <a href={`mailto:${EMAIL}`} className="text-sm font-medium break-all text-slate-300 underline underline-offset-4 hover:text-white">
                {EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Ferraro&apos;s and Fieldhouse are fictional brands. All data is sample data. Photos via Unsplash.</p>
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
