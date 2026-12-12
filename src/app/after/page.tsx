import type { Metadata } from "next";
import Image from "next/image";
import DemoBar from "@/components/DemoBar";
import OpenStatus from "@/components/after/OpenStatus";
import ReservationWidget from "@/components/after/ReservationWidget";
import { dishes, faqs, formatHour, hours, restaurant, reviews } from "@/lib/ferraros";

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
    <span className="flex text-amber-500" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

const btnPrimary =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-tomato px-6 py-3 text-base font-semibold text-white shadow-lg shadow-tomato/20 transition hover:bg-tomato-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tomato";
const btnSecondary =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-espresso ring-1 ring-stone-300 transition hover:ring-stone-400";

export default function AfterPage() {
  return (
    <div className="bg-cream pb-24 text-espresso md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DemoBar current="after" />

      {/* Announcement */}
      <div className="bg-olive px-4 py-2 text-center text-sm text-white">
        <strong className="font-semibold">Sunday Family Supper:</strong> 4 courses for $39 per adult, kids eat free.{" "}
        <a href="#reserve" className="font-semibold underline underline-offset-4">
          Book Sunday
        </a>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-cream/90 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
            Ferraro&apos;s
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
            <a href="#menu" className="hover:text-espresso">Menu</a>
            <a href="#reviews" className="hover:text-espresso">Reviews</a>
            <a href="#events" className="hover:text-espresso">Private events</a>
            <a href="#visit" className="hover:text-espresso">Visit</a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={restaurant.phoneHref}
              className="hidden min-h-11 items-center rounded-full px-3 text-sm font-semibold text-espresso hover:bg-black/5 sm:inline-flex"
            >
              {restaurant.phoneDisplay}
            </a>
            <a href="#reserve" className="inline-flex min-h-11 items-center rounded-full bg-tomato px-4 text-sm font-semibold text-white hover:bg-tomato-dark sm:px-5">
              Reserve a table
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-16 lg:gap-14">
          <div className="min-w-0">
            <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-white px-4 py-1.5 text-sm text-stone-700 ring-1 ring-black/5">
              <OpenStatus />
              <span className="hidden text-stone-300 sm:inline" aria-hidden="true">|</span>
              <span className="hidden sm:inline">Family-owned since {restaurant.since}</span>
            </p>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
              Handmade pasta, the way Nonna Rosa made it.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
              Three generations of the Ferraro family cooking fresh pasta and wood-fired pizza for Maplewood
              Heights. Book a table in 30 seconds, or order pickup for tonight.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#reserve" className={btnPrimary}>
                Reserve a table for tonight
              </a>
              <a href="#menu" className={btnSecondary}>
                See the menu &amp; prices
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-700">
              <span className="flex items-center gap-2">
                <Stars />
                <strong className="text-espresso">{restaurant.rating}</strong>
              </span>
              <span>from {restaurant.reviewCount} local reviews</span>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-espresso/20 sm:aspect-[5/5] md:aspect-[4/5]">
              <Image
                src="/images/after/hero-dinner.jpg"
                alt="Plated pasta and wine on a candlelit dinner table at Ferraro's"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:left-auto sm:right-6 sm:bottom-6 sm:w-64">
              <p className="text-xs font-semibold tracking-wide text-olive uppercase">Next open tables tonight</p>
              <p className="mt-1 text-sm text-stone-700">
                <strong className="text-espresso">6:00</strong>, <strong className="text-espresso">7:00</strong> and{" "}
                <strong className="text-espresso">8:00 pm</strong> for 2 to 4 guests
              </p>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section aria-label="Highlights" className="border-y border-black/5 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 md:grid-cols-4">
            {[
              ["Since 1987", "Same family, same recipes"],
              ["Pasta made daily", "Rolled every morning"],
              ["Gluten-free & vegan", "Every dish labeled"],
              ["Free parking", "Lot behind the restaurant"],
            ].map(([title, sub]) => (
              <div key={title} className="min-w-0">
                <p className="font-display text-lg font-semibold text-espresso sm:text-xl">{title}</p>
                <p className="mt-1 text-sm text-stone-600">{sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Menu highlights */}
        <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-tomato uppercase">The menu</p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Guests come back for these.
              </h2>
            </div>
            <p className="max-w-md text-stone-700">
              Real prices, right here: no PDF download. Full menu has 40+ dishes, all labeled for allergens.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dishes.map((d) => (
              <article key={d.name} className="group min-w-0 overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={d.img}
                    alt={d.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {d.tag && (
                    <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-tomato shadow">
                      {d.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg leading-snug font-semibold">{d.name}</h3>
                    <p className="shrink-0 font-semibold text-espresso">${d.price}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{d.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold tracking-wide text-tomato uppercase">Reviews</p>
                <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  {restaurant.rating} stars from {restaurant.reviewCount} neighbors.
                </h2>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-cream px-5 py-3">
                <Stars className="h-5 w-5" />
                <span className="text-sm text-stone-700">
                  <strong className="text-espresso">{restaurant.rating} / 5</strong> average rating
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name} className="flex min-w-0 flex-col rounded-3xl bg-cream p-6 ring-1 ring-black/5">
                  <Stars />
                  <blockquote className="mt-4 flex-1 text-stone-800">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-espresso">{r.name}</span>
                    <span className="text-stone-600"> · {r.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-xs text-stone-500">Sample reviews for demonstration. Ferraro&apos;s is a fictional business.</p>
          </div>
        </section>

        {/* Reservation (the money section) */}
        <section id="reserve" className="scroll-mt-20 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wide text-tomato uppercase">Reservations</p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Your table, booked before the water boils.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-stone-700">
                Pick a time, tell us how many, and we&apos;ll text your confirmation. No account, no phone tag.
              </p>
              <ul className="mt-8 space-y-4 text-stone-800">
                {[
                  "See real availability for tonight and the next 60 days",
                  "Instant text confirmation and a reminder on the day",
                  "Free cancellation up to 2 hours before",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-olive text-white">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <ReservationWidget />
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[2rem]">
              <Image
                src="/images/after/chef.jpg"
                alt="Chef cooking over a flaming pan in Ferraro's kitchen"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wide text-tomato uppercase">Our story</p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Three generations, one recipe box.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-stone-700">
                Nonna Rosa opened Ferraro&apos;s in {restaurant.since} with eight tables and the ragù recipe she
                brought from Naples. Today her grandchildren roll the pasta every morning and still simmer the
                sauce for six hours.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
                {[
                  ["39", "years open"],
                  ["6 hrs", "sauce simmer"],
                  ["40", "seat event room"],
                ].map(([n, l]) => (
                  <div key={l} className="min-w-0">
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl font-semibold text-espresso">{n}</dd>
                    <dd className="mt-1 text-sm text-stone-600">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Private events */}
        <section id="events" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/images/after/group-dinner.jpg"
                alt="A large group of friends sharing dinner at a long table"
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/20" />
              <div className="relative max-w-xl px-6 py-14 text-white sm:px-12 sm:py-20">
                <p className="text-sm font-semibold tracking-wide text-amber-200 uppercase">Private events &amp; catering</p>
                <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                  Birthdays, rehearsal dinners, office parties.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-white/90">
                  Our back room seats up to 40. Set menus from $35 per person, catering trays from $65. We reply
                  to every inquiry within one business day.
                </p>
                <a
                  href={restaurant.phoneHref}
                  className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-espresso hover:bg-cream"
                >
                  Call for an event quote
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold tracking-wide text-tomato uppercase">Good to know</p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Questions, answered.</h2>
            </div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-espresso [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-xl text-tomato transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 leading-relaxed text-stone-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-20 py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
            <div className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <h2 className="font-display text-2xl font-semibold">Find us</h2>
              <address className="mt-3 leading-relaxed text-stone-700 not-italic">
                {restaurant.street}
                <br />
                {restaurant.city}
              </address>
              <p className="mt-3 text-sm text-stone-600">Free parking behind the building.</p>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <h2 className="font-display text-2xl font-semibold">Hours</h2>
              <ul className="mt-3 space-y-1 text-stone-700">
                <li className="flex justify-between gap-4">
                  <span>Mon to Thu</span>
                  <span>{formatHour(hours[1].open)} to {formatHour(hours[1].close)}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Fri &amp; Sat</span>
                  <span>{formatHour(hours[5].open)} to {formatHour(hours[5].close)}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Sunday</span>
                  <span>{formatHour(hours[0].open)} to {formatHour(hours[0].close)}</span>
                </li>
              </ul>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <h2 className="font-display text-2xl font-semibold">Call or text</h2>
              <a href={restaurant.phoneHref} className="mt-3 inline-block text-xl font-semibold text-tomato underline-offset-4 hover:underline">
                {restaurant.phoneDisplay}
              </a>
              <p className="mt-3 text-sm text-stone-600">Pickup orders ready in about 20 minutes.</p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-espresso px-6 py-14 text-center text-white sm:px-12">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Sunday Family Supper: 4 courses, $39, kids eat free.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">Tables go fast. Grab yours now.</p>
            <a href="#reserve" className={`${btnPrimary} mt-8 shadow-none`}>
              Reserve Sunday Supper
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            &copy; 2026 {restaurant.name} &middot; Fictional business for a design demo.
          </p>
          <p>
            Built by{" "}
            <a href="https://github.com/kennysabangan" className="font-semibold text-espresso underline underline-offset-4">
              Kenneth Sabangan
            </a>
          </p>
        </div>
      </footer>

      {/* Mobile sticky booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="flex gap-2">
          <a
            href={restaurant.phoneHref}
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full font-semibold text-espresso ring-1 ring-stone-300"
          >
            Call
          </a>
          <a
            href="#reserve"
            className="inline-flex min-h-12 flex-[2] items-center justify-center rounded-full bg-tomato font-semibold text-white"
          >
            Reserve a table
          </a>
        </div>
      </div>
    </div>
  );
}
