import type { Metadata } from "next";
import Image from "next/image";
import DemoBar from "@/components/DemoBar";
import OpenStatus from "@/components/after/OpenStatus";
import QuoteButton from "@/components/after/QuoteButton";
import QuoteDrawer from "@/components/after/QuoteDrawer";
import ReservationWidget from "@/components/after/ReservationWidget";
import { dishes, events, faqs, formatHour, hours, restaurant, reviews, services } from "@/lib/ferraros";

export const metadata: Metadata = {
  title: { absolute: "Ferraro's Trattoria | Handmade Pasta & Wood-Fired Pizza in Maplewood Heights" },
  description:
    "Family-owned Italian trattoria in Maplewood Heights since 1987. Handmade pasta, wood-fired pizza and Sunday Family Supper. Reserve a table online in 30 seconds. (Fictional demo business.)",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  servesCuisine: "Italian",
  priceRange: "$$",
  telephone: "+1-555-014-2290",
  address: {
    "@type": "PostalAddress",
    streetAddress: restaurant.street,
    addressLocality: restaurant.city,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: restaurant.rating,
    reviewCount: restaurant.reviewCount,
  },
  acceptsReservations: true,
  openingHours: ["Mo-Th 11:00-21:00", "Fr-Sa 11:00-22:00", "Su 12:00-20:00"],
};

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex text-tomato" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

const btn = "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-semibold transition-colors";
const btnPrimary = `${btn} bg-tomato text-white hover:bg-tomato-dark`;
const btnSecondary = `${btn} border border-stone-400 bg-white text-espresso hover:border-espresso`;
const h2 = "font-display text-4xl leading-[1.08] tracking-[-0.015em] text-balance sm:text-5xl lg:text-6xl";
const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";
const link = "font-semibold text-tomato underline underline-offset-4 hover:text-tomato-dark";

const NAV = [
  ["#menu", "Menu"],
  ["#services", "Events & catering"],
  ["#gallery", "Gallery"],
  ["#reviews", "Reviews"],
  ["#visit", "Visit"],
];

const GALLERY = [
  { src: "/images/after/fresh-pasta.jpg", alt: "Fresh egg pasta nests with vine tomatoes and basil", cls: "col-span-2 aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:h-[26rem]", caption: "Rolled at seven every morning" },
  { src: "/images/after/bruschetta.jpg", alt: "Tomato and olive bruschetta on a wooden board", cls: "aspect-square lg:col-span-5 lg:aspect-auto lg:h-[26rem]", caption: "Bruschetta, on the house loaf" },
  { src: "/images/after/carbonara.jpg", alt: "Carbonara with crisp guanciale in a white bowl", cls: "aspect-square lg:col-span-5 lg:aspect-auto lg:h-[26rem]", caption: "Carbonara, no cream" },
  { src: "/images/after/chef.jpg", alt: "Chef working a flaming pan on the range", cls: "col-span-2 aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:h-[26rem]", caption: "Luca on the range, Friday service" },
];

export default function AfterPage() {
  return (
    <div className="bg-white pb-20 text-espresso md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DemoBar current="after" />

      <p className="bg-tomato-soft px-4 py-2.5 text-center text-sm text-espresso">
        <strong className="font-semibold">Sunday Family Supper:</strong> four courses for $39, kids eat free.{" "}
        <a href="#reserve" className={`${link} whitespace-nowrap`}>
          Book Sunday
        </a>
      </p>

      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
        <nav className={`${wrap} flex h-16 items-center justify-between gap-4`} aria-label="Main">
          <a href="#top" className="inline-flex min-h-11 items-center font-display text-[1.7rem] tracking-[-0.02em]">
            Ferraro&apos;s
          </a>
          <div className="hidden items-center gap-7 text-[15px] font-medium text-stone-700 lg:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-tomato">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <a
              href={restaurant.phoneHref}
              className="hidden min-h-11 items-center rounded-md px-3 text-[15px] font-semibold whitespace-nowrap hover:text-tomato sm:inline-flex"
            >
              {restaurant.phoneDisplay}
            </a>
            <a
              href="#reserve"
              className="hidden min-h-11 items-center rounded-md bg-tomato px-4 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-tomato-dark md:inline-flex"
            >
              Reserve a table
            </a>
            <a href="#menu" className="inline-flex min-h-11 items-center px-2 text-[15px] font-semibold md:hidden">
              Menu
            </a>
            <a href="#services" className="inline-flex min-h-11 items-center pl-2 text-[15px] font-semibold md:hidden">
              Events
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero: copy on white, photo bleeds to the right edge */}
        <section className="md:grid md:min-h-[min(38rem,calc(100dvh-10rem))] md:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-center px-4 pt-9 pb-10 sm:px-6 md:py-12 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
            <p className="text-[15px] font-medium text-stone-700">
              <OpenStatus />
            </p>
            <h1 className="mt-5 font-display text-[2.85rem] leading-[1.02] tracking-[-0.025em] text-balance sm:text-6xl lg:text-[4.5rem]">
              Handmade pasta, the way Nonna Rosa made it.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-700">
              Fresh pasta and wood-fired pizza from three generations of one family, in the middle of Maplewood Heights.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#reserve" className={btnPrimary}>
                Reserve a table
              </a>
              <QuoteButton className={btnSecondary}>Get an event quote</QuoteButton>
            </div>
            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-stone-700">
              <Stars />
              <span>
                <strong className="font-semibold text-espresso">{restaurant.rating}</strong> from {restaurant.reviewCount} local reviews
              </span>
            </p>
          </div>
          <div className="relative aspect-[4/5] min-w-0 sm:aspect-[4/3] md:aspect-auto">
            <Image
              src="/images/after/hero-table.jpg"
              alt="Three plates of handmade pasta with burrata and red wine on a white linen table"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_38%]"
            />
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className={`${wrap} scroll-mt-16 py-20 lg:py-28`}>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className={`${h2} max-w-2xl`}>Four plates people come back for</h2>
            <p className="max-w-sm leading-relaxed text-stone-700">
              Real prices, no PDF. The full menu runs to 40 dishes, each labeled for allergens.
            </p>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {dishes.map((d) => (
              <article key={d.name} className="min-w-0">
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5]">
                  <Image
                    src={d.img}
                    alt={d.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl leading-snug">{d.name}</h3>
                  <p className="font-semibold tabular-nums">${d.price}</p>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-stone-700">{d.desc}</p>
                {d.tag && <p className="mt-2 text-sm font-semibold text-tomato">{d.tag}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* Reservation */}
        <section id="reserve" className="scroll-mt-16 bg-linen py-20 lg:py-28">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
            <div className="min-w-0">
              <h2 className={h2}>Your table, booked before the water boils</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-700">
                Pick a time and tell us how many. No account and no phone tag.
              </p>
              <ul className="mt-8 max-w-lg divide-y divide-stone-300 border-y border-stone-300">
                {[
                  "Open times shown for the date you choose",
                  "Text confirmation, plus a reminder on the day",
                  "Free cancellation up to 2 hours before",
                ].map((item) => (
                  <li key={item} className="py-3.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <ReservationWidget />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className={`${wrap} scroll-mt-16 py-20 lg:py-28`}>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className={`${h2} max-w-2xl`}>Bring the whole crowd, or we&apos;ll come to you</h2>
            <p className="max-w-sm leading-relaxed text-stone-700">
              See a live estimate as you fill in the form. A real person confirms it within one business day.
            </p>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-14">
            {services.map((s) => (
              <article key={s.id} className="flex min-w-0 flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 font-display text-[1.7rem] leading-tight">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-stone-700">{s.desc}</p>
                <ul className="mt-4 mb-5 divide-y divide-stone-200 border-y border-stone-200 text-[15px]">
                  {s.facts.map((f) => (
                    <li key={f} className="py-2.5">
                      {f}
                    </li>
                  ))}
                </ul>
                <QuoteButton service={s.id} className={`${btnSecondary} mt-auto w-full`}>
                  {s.cta}
                </QuoteButton>
              </article>
            ))}
          </div>
        </section>

        {/* Gallery + recent events */}
        <section id="gallery" className="scroll-mt-16 border-t border-stone-200 py-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} max-w-3xl`}>From the kitchen, most days of the week</h2>
            <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-12 lg:gap-5">
              {GALLERY.map((g) => (
                <figure key={g.src} className={`relative min-w-0 overflow-hidden ${g.cls}`}>
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                  <figcaption className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-[13px] leading-snug sm:text-sm">{g.caption}</figcaption>
                </figure>
              ))}
            </div>

            <h3 className="mt-20 font-display text-3xl tracking-[-0.01em] sm:text-4xl">Three recent events</h3>
            <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              {events.map((e) => (
                <article key={e.title} className="grid gap-5 py-7 md:grid-cols-[18rem_1fr] md:items-center md:gap-10 lg:grid-cols-[22rem_1fr_1.1fr]">
                  <div className="relative aspect-[3/2] min-w-0 overflow-hidden">
                    <Image src={e.img} alt={e.alt} fill sizes="(min-width: 768px) 352px, 100vw" className="object-cover" />
                  </div>
                  <div className="min-w-0 lg:contents">
                    <div>
                      <h4 className="font-display text-2xl leading-tight">{e.title}</h4>
                      <p className="mt-1.5 text-[15px] font-semibold text-tomato">{e.kind}</p>
                    </div>
                    <p className="mt-3 leading-relaxed text-stone-700 lg:mt-0">{e.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-16 bg-linen py-20 lg:py-28">
          <div className={wrap}>
            <figure className="max-w-4xl">
              <Stars className="h-5 w-5" />
              <blockquote className="mt-6 font-display text-3xl leading-[1.2] tracking-[-0.01em] text-balance sm:text-[2.75rem]">
                &ldquo;{reviews[0].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-stone-700">
                <strong className="font-semibold text-espresso">{reviews[0].name}</strong>, {reviews[0].context.toLowerCase()}
              </figcaption>
            </figure>
            <h2 className="mt-14 border-t border-stone-300 pt-8 text-lg font-semibold">
              {restaurant.rating} out of 5, from {restaurant.reviewCount} neighbors
            </h2>
            <div className="mt-6 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
              {reviews.slice(1).map((r) => (
                <figure key={r.name} className="min-w-0">
                  <blockquote className="leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-[15px] text-stone-700">
                    <strong className="font-semibold text-espresso">{r.name}</strong>, {r.context.charAt(0).toLowerCase() + r.context.slice(1)}
                  </figcaption>
                </figure>
              ))}
              <p className="self-end text-sm text-stone-600">
                Reviews, events and names are sample content. Ferraro&apos;s is a fictional business.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={`${wrap} grid scroll-mt-16 gap-8 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-28`}>
          <div>
            <h2 className={h2}>Before you come</h2>
            <p className="mt-5 leading-relaxed text-stone-700">
              Something else? Call{" "}
              <a href={restaurant.phoneHref} className={`${link} whitespace-nowrap`}>
                {restaurant.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <div className="min-w-0 divide-y divide-stone-200 border-y border-stone-200">
            {faqs.map((f, i) => (
              <details key={f.q} className="group" open={i === 0}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-tomato transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-stone-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="bg-tomato-soft">
          <div className={`${wrap} flex flex-col gap-7 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20`}>
            <h2 className={`${h2} max-w-3xl`}>Sunday supper: four courses, $39, kids eat free</h2>
            <a href="#reserve" className={`${btnPrimary} shrink-0`}>
              Reserve for Sunday
            </a>
          </div>
        </section>
      </main>

      <footer id="visit" className="scroll-mt-16 border-t border-stone-200 bg-white">
        <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}>
          <div className="min-w-0">
            <p className="font-display text-3xl tracking-[-0.02em]">Ferraro&apos;s</p>
            <p className="mt-3 max-w-xs leading-relaxed text-stone-700">
              Family-owned since {restaurant.since}. Handmade pasta, wood-fired pizza and a full table.
            </p>
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold">Find us</h2>
            <address className="mt-3 leading-relaxed text-stone-700 not-italic">
              {restaurant.street}
              <br />
              {restaurant.city}
              <br />
              Free parking behind the building
            </address>
            <a href={restaurant.phoneHref} className={`${link} mt-2 inline-flex min-h-11 items-center`}>
              {restaurant.phoneDisplay}
            </a>
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold">Hours</h2>
            <dl className="mt-3 max-w-60 space-y-1.5 text-stone-700">
              {(
                [
                  ["Mon to Thu", hours[1]],
                  ["Fri and Sat", hours[5]],
                  ["Sunday", hours[0]],
                ] as const
              ).map(([label, h]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt>{label}</dt>
                  <dd className="tabular-nums">
                    {formatHour(h.open)} to {formatHour(h.close)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold">Explore</h2>
            <ul className="mt-1.5 text-stone-700">
              {[...NAV.slice(0, 4), ["#faq", "Questions"]].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center hover:text-tomato">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`${wrap} flex flex-col gap-2 border-t border-stone-200 py-6 text-sm text-stone-600 sm:flex-row sm:justify-between`}>
          <p>&copy; 2026 {restaurant.name}. Fictional business for a design demo.</p>
          <p>
            Website by{" "}
            <a
              href="https://github.com/kennysabangan"
              target="_blank"
              rel="noopener"
              className="font-semibold text-espresso underline underline-offset-4"
            >
              Kenneth Sabangan
            </a>
          </p>
        </div>
      </footer>

      {/* Phone booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-stone-200 bg-white p-3 md:hidden">
        <a href={restaurant.phoneHref} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-md border border-stone-400 font-semibold">
          Call
        </a>
        <a href="#reserve" className="inline-flex min-h-12 flex-[2] items-center justify-center rounded-md bg-tomato font-semibold text-white">
          Reserve a table
        </a>
      </div>

      <QuoteDrawer />
    </div>
  );
}
