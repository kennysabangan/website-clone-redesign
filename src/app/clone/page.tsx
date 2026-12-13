import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Fieldhouse Workspace | Flexible Coworking Desks & Private Offices" },
  description:
    "Hot desks, dedicated desks and private offices with no long-term lease. Book a free tour of Fieldhouse Workspace. (Fictional brand: a pixel-faithful Next.js clone demo by Kenneth Sabangan.)",
  openGraph: { images: [{ url: "/images/clone/hero-workspace.jpg", width: 1200, height: 1328 }] },
};

const wrap = "mx-auto max-w-[1248px] px-5 md:px-6";
const eyebrow = "text-[14px] leading-[20px] font-semibold tracking-[0.08em] text-[#1f5c4a] uppercase";
const h2Base =
  "text-[32px] leading-[38px] font-semibold tracking-[-0.03em] text-balance md:text-[44px] md:leading-[50px]";
const h2 = `mt-3 ${h2Base}`;
const lead = "mt-4 text-[17px] leading-[26px] text-[#4b5563] md:text-[18px] md:leading-[28px]";
const btn =
  "inline-flex items-center justify-center rounded-full px-7 text-[16px] leading-[24px] font-semibold transition-colors";
const btnPrimary = `${btn} h-[52px] bg-[#1f5c4a] text-white hover:bg-[#184a3c]`;
const btnSecondary = `${btn} h-[52px] border border-[#d1d5db] bg-white text-[#16181d] hover:border-[#9ca3af]`;

function Check({ className = "", size = "h-[14px] w-[14px]" }: { className?: string; size?: string }) {
  return (
    <span className={`flex flex-none items-center justify-center rounded-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={size}>
        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const spaces = [
  {
    title: "Lounge & hot desks",
    text: "Grab any open seat, plug in and get going. Coffee and fast Wi-Fi included.",
    price: "From $25 / day",
    img: "/images/clone/space-lounge.jpg",
    alt: "Bright lounge with armchairs, a sofa and floor lamps",
  },
  {
    title: "Meeting rooms",
    text: "Rooms for 4 to 16 people with screens and whiteboards. Book by the hour.",
    price: "From $30 / hour",
    img: "/images/clone/space-meeting.jpg",
    alt: "Team meeting around a long table with laptops",
  },
  {
    title: "Dedicated desks",
    text: "Your own desk, lockable storage and a spot that is waiting for you every day.",
    price: "From $349 / month",
    img: "/images/clone/space-desks.jpg",
    alt: "Open-plan coworking floor with rows of desks and string lights",
  },
];

const amenities = [
  ["Gigabit Wi-Fi", "Wired backup at every desk."],
  ["Phone booths", "Soundproof booths for calls and interviews."],
  ["Local coffee & snacks", "Roasted two blocks away, refilled all day."],
  ["Member events", "Monthly workshops, lunches and demo nights."],
];

const plans = [
  {
    name: "Flex",
    price: "$199",
    desc: "10 days a month at any location.",
    features: ["Any open desk", "2 hours of meeting rooms", "Weekday access 8am to 8pm"],
    cta: "Choose Flex",
  },
  {
    name: "Dedicated",
    price: "$349",
    desc: "Your own desk, every day.",
    features: ["Reserved desk & locker", "6 hours of meeting rooms", "24/7 keycard access"],
    cta: "Choose Dedicated",
    popular: true,
  },
  {
    name: "Private office",
    price: "$890",
    desc: "Lockable office for teams of 2 to 8.",
    features: ["Furnished, ready on day one", "15 hours of meeting rooms", "Business address & mail"],
    cta: "Talk to us",
  },
];

const footerCols = [
  ["Spaces", ["Hot desks", "Dedicated desks", "Private offices"]],
  ["Company", ["About", "Locations", "Careers"]],
  ["Support", ["Help center", "Contact", "Member login"]],
] as const;

function Logo() {
  return (
    <a href="#top" className="text-[22px] leading-[28px] font-bold tracking-[-0.03em]">
      fieldhouse<span className="text-[#1f5c4a]">.</span>
    </a>
  );
}

export default function FieldhouseClone() {
  return (
    <div className="bg-white font-[family-name:var(--font-fieldhouse)] leading-[1.5] text-[#16181d]">
      {/* Demo chrome (hidden in comparison screenshots) */}
      <div className="demo-bar bg-slate-900 font-sans text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[13px] leading-5">
          <Link href="/" prefetch={false} className="font-medium underline-offset-4 hover:underline">
            &larr; Back to case study
          </Link>
          <p className="text-slate-300">
            Next.js <strong className="text-white">clone</strong>
            <span className="hidden sm:inline"> &middot; fictional brand</span>
          </p>
          <Link
            href="/clone/compare"
            prefetch={false}
            className="rounded-full bg-white/10 px-3 py-0.5 font-medium ring-1 ring-white/20 hover:bg-white/20"
          >
            Reference vs clone &rarr;
          </Link>
        </div>
      </div>

      <div id="top" className={wrap}>
        <header className="flex h-16 items-center justify-between md:h-20">
          <Logo />
          <nav aria-label="Main" className="hidden gap-9 text-[15px] leading-[22px] font-medium text-[#4b5563] md:flex">
            <a href="#spaces" className="hover:text-[#16181d]">Spaces</a>
            <a href="#pricing" className="hover:text-[#16181d]">Memberships</a>
            <a href="#footer" className="hover:text-[#16181d]">Locations</a>
            <a href="#stories" className="hover:text-[#16181d]">Stories</a>
          </nav>
          <a
            href="#tour"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#1f5c4a] px-4 text-[14px] leading-[20px] font-semibold text-white hover:bg-[#184a3c] md:h-11 md:px-5 md:text-[15px] md:leading-[22px]"
          >
            Book a tour
          </a>
        </header>

        <main>
          {/* Hero */}
          <section className="grid grid-cols-1 items-center gap-10 pt-6 pb-14 md:grid-cols-2 md:gap-16 md:pt-14 md:pb-24">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e8f0ec] px-[14px] py-1.5 text-[14px] leading-[20px] font-medium text-[#1f5c4a]">
                <i className="h-2 w-2 rounded-full bg-[#1f5c4a]" aria-hidden="true" />
                Now open in the Riverside District
              </span>
              <h1 className="mt-6 text-[40px] leading-[44px] font-semibold tracking-[-0.035em] text-balance md:text-[64px] md:leading-[68px]">
                Work somewhere that works for you.
              </h1>
              <p className="mt-6 max-w-[520px] text-[17px] leading-[27px] text-[#4b5563] md:text-[19px] md:leading-[30px]">
                Bright desks, quiet focus rooms and a community of local founders. Flexible memberships with no
                long-term lease.
              </p>
              <div className="mt-7 flex flex-col gap-3 md:mt-9 md:flex-row">
                <a href="#tour" className={btnPrimary}>Book a free tour</a>
                <a href="#pricing" className={btnSecondary}>See memberships</a>
              </div>
              <div className="mt-7 flex items-center gap-[14px] text-[14px] leading-[20px] text-[#4b5563] md:mt-9">
                <div className="flex">
                  {["portrait-a", "portrait-b", "portrait-c"].map((p, i) => (
                    <Image
                      key={p}
                      src={`/images/clone/${p}.jpg`}
                      alt=""
                      width={36}
                      height={36}
                      className={`h-9 w-9 rounded-full border-2 border-white object-cover ${i ? "-ml-2.5" : ""}`}
                    />
                  ))}
                </div>
                <span>
                  <b className="font-semibold text-[#16181d]">Rated 4.9/5</b> by 380+ members
                </span>
              </div>
            </div>
            <div className="relative h-[400px] min-w-0 overflow-hidden rounded-[20px] md:h-[620px] md:rounded-[24px]">
              <Image
                src="/images/clone/hero-workspace.jpg"
                alt="Sunlit coworking space with plants, bookshelves and people working at a table"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-2xl bg-white px-5 py-4 shadow-[0_10px_30px_rgba(22,24,29,0.15)] md:bottom-6 md:left-6">
                <small className="block text-[13px] leading-[18px] text-[#6b7280]">Day pass</small>
                <strong className="mt-0.5 block text-[18px] leading-[26px] font-semibold">$25 · walk in today</strong>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Stats */}
      <section aria-label="Fieldhouse in numbers" className="bg-[#f6f5f1] py-10 md:py-12">
        <dl className={`${wrap} grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-6`}>
          {[
            ["3", "locations downtown"],
            ["1,200+", "active members"],
            ["24/7", "keycard access"],
            ["98%", "renew every month"],
          ].map(([n, l]) => (
            <div key={l} className="flex min-w-0 flex-col-reverse">
              <dt className="mt-1 block text-[15px] leading-[22px] text-[#4b5563]">{l}</dt>
              <dd className="block text-[32px] leading-[40px] font-semibold tracking-[-0.03em] md:text-[40px] md:leading-[48px]">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Spaces */}
      <section id="spaces" className="scroll-mt-4 py-[72px] md:py-28">
        <div className={wrap}>
          <div className="max-w-[680px]">
            <p className={eyebrow}>Spaces</p>
            <h2 className={h2}>A space for every way you work.</h2>
            <p className={lead}>Drop in for a day, claim a desk of your own, or give your team a private office.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {spaces.map((s) => (
              <article key={s.title} className="min-w-0 overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white">
                <div className="relative h-[220px] md:h-[240px]">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-[24px] text-[#4b5563]">{s.text}</p>
                  <p className="mt-5 text-[15px] leading-[22px] font-semibold text-[#1f5c4a]">{s.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-[#f6f5f1] py-[72px] md:py-28">
        <div className={`${wrap} grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-[72px]`}>
          <div className="relative h-[300px] min-w-0 overflow-hidden rounded-[20px] md:h-[520px] md:rounded-[24px]">
            <Image
              src="/images/clone/team-session.jpg"
              alt="Open workspace with pendant lights, a long table and a lounge corner"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className={eyebrow}>Everything included</p>
            <h2 className={h2}>Show up and do your best work.</h2>
            <ul className="mt-8">
              {amenities.map(([t, d]) => (
                <li key={t} className="flex gap-[14px] border-t border-[#e2e0d8] py-4 last:border-b">
                  <Check className="h-6 w-6 bg-[#1f5c4a] text-white" />
                  <div>
                    <b className="block text-[17px] leading-[24px] font-semibold">{t}</b>
                    <span className="mt-0.5 block text-[15px] leading-[22px] text-[#4b5563]">{d}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-4 py-[72px] md:py-28">
        <div className={wrap}>
          <div className="mx-auto max-w-[680px] text-center">
            <p className={eyebrow}>Memberships</p>
            <h2 className={h2}>Simple pricing, cancel anytime.</h2>
            <p className={lead}>Every plan includes Wi-Fi, coffee, printing and member events.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 items-start gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative min-w-0 rounded-[20px] border p-7 md:p-8 ${
                  p.popular ? "border-[#1f5c4a] bg-[#1f5c4a] text-white" : "border-[#e5e7eb] bg-white"
                }`}
              >
                {p.popular && (
                  <span className="absolute top-7 right-7 rounded-full bg-[#d9f99d] px-3 py-1 text-[13px] leading-[18px] font-semibold text-[#1a2e05] md:top-8 md:right-8">
                    Most popular
                  </span>
                )}
                <h3 className="text-[18px] leading-[26px] font-semibold">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <b className="text-[48px] leading-[52px] font-semibold tracking-[-0.03em]">{p.price}</b>
                  <span className={`text-[16px] leading-[24px] ${p.popular ? "text-[#cfe2d9]" : "text-[#6b7280]"}`}>/ month</span>
                </div>
                <p className={`mt-3 text-[15px] leading-[24px] ${p.popular ? "text-[#cfe2d9]" : "text-[#4b5563]"}`}>{p.desc}</p>
                <ul className={`mt-6 grid gap-[14px] border-t pt-6 ${p.popular ? "border-white/20" : "border-[#e5e7eb]"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] leading-[24px]">
                      <Check
                        size="h-3 w-3"
                        className={`mt-px h-[22px] w-[22px] ${p.popular ? "bg-white/15 text-white" : "bg-[#e8f0ec] text-[#1f5c4a]"}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#tour"
                  className={`${btn} mt-8 h-12 w-full ${
                    p.popular ? "bg-white text-[#1f5c4a] hover:bg-[#f0f5f2]" : "border border-[#d1d5db] bg-white text-[#16181d] hover:border-[#9ca3af]"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <div id="stories" className={`${wrap} pb-[72px] md:pb-28`}>
        <figure className="grid grid-cols-1 items-center gap-6 rounded-[24px] bg-[#f6f5f1] p-7 md:grid-cols-[240px_1fr] md:gap-14 md:rounded-[28px] md:p-[72px]">
          <Image
            src="/images/clone/portrait-maya.jpg"
            alt="Portrait of Maya Okafor"
            width={240}
            height={240}
            className="h-24 w-24 rounded-full object-cover md:h-60 md:w-60 md:rounded-[20px]"
          />
          <div className="min-w-0">
            <blockquote className="text-[22px] leading-[32px] font-medium tracking-[-0.015em] md:text-[30px] md:leading-[42px]">
              “We moved our six-person team in on a Monday and were fully set up by lunch. It feels like an office we
              designed ourselves.”
            </blockquote>
            <figcaption>
              <p className="mt-5 text-[17px] leading-[24px] font-semibold md:mt-7">Maya Okafor</p>
              <p className="mt-0.5 text-[15px] leading-[22px] text-[#4b5563]">Co-founder, a local design studio</p>
            </figcaption>
          </div>
        </figure>
      </div>

      {/* CTA */}
      <div id="tour" className={`${wrap} pb-[72px] md:pb-28`}>
        <div className="rounded-[24px] bg-[#1f5c4a] px-6 py-12 text-center text-white md:rounded-[28px] md:p-20">
          <h2 className={`${h2Base} mx-auto max-w-[640px]`}>Come see it in person.</h2>
          <p className="mx-auto mt-4 max-w-[520px] text-[18px] leading-[28px] text-[#cfe2d9]">
            Book a 20-minute tour and your first day is on us.
          </p>
          <a href="mailto:hello@scalesolving.com?subject=Fieldhouse%20demo" className={`${btn} mt-9 h-[52px] bg-white text-[#16181d] hover:bg-[#f0f5f2]`}>
            Book a free tour
          </a>
        </div>
      </div>

      <footer id="footer" className="border-t border-[#e5e7eb] pt-14 pb-10">
        <div className={wrap}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-8">
            <div className="col-span-2 md:col-span-1">
              <Logo />
              <p className="mt-3 max-w-[300px] text-[15px] leading-[24px] text-[#4b5563]">
                Flexible workspace for founders, freelancers and small teams.
              </p>
            </div>
            {footerCols.map(([title, items]) => (
              <div key={title}>
                <h3 className="text-[14px] leading-[20px] font-semibold">{title}</h3>
                <ul className="mt-[14px] grid gap-2.5 text-[15px] leading-[22px] text-[#4b5563]">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#e5e7eb] pt-6 text-[14px] leading-[20px] text-[#6b7280] md:flex-row md:gap-4">
            <span>© 2026 Fieldhouse Workspace. Fictional brand.</span>
            <span>Privacy · Terms</span>
          </div>
        </div>
      </footer>

      {/* Demo credit (hidden in comparison screenshots) */}
      <div className="demo-bar border-t border-slate-200 bg-slate-50 font-sans">
        <p className="mx-auto max-w-6xl px-4 py-4 text-center text-sm text-slate-600">
          Pixel-faithful Next.js clone. Built by{" "}
          <a href="https://github.com/kennysabangan" className="font-semibold text-slate-900 underline underline-offset-4">
            Kenneth Sabangan
          </a>
        </p>
      </div>
    </div>
  );
}
