import type { Metadata } from "next";
import Image from "next/image";
import DemoBar from "@/components/DemoBar";
import { InquireButton, Newsletter } from "@/components/bistro/forms";
import Header from "@/components/bistro/Header";
import Hero from "@/components/bistro/Hero";
import Menu from "@/components/bistro/Menu";
import { ReservationProvider, ReserveButton } from "@/components/bistro/reservation";
import { openingHours, restaurant } from "@/lib/bistro";

export const metadata: Metadata = {
  title: { absolute: "Ferraro's Trattoria | Handmade pasta in the West Village" },
  description:
    "Handmade pasta, wood-fired plates and natural wine in New York since 1998. See the menu and reserve a table. A fictional restaurant, designed by Kenneth Sabangan.",
};

const wrap = "mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-10";
const h2 = "text-4xl leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]";

const GALLERY = [
  { src: "plated-course", alt: "A server setting down a plated course beside wine glasses", span: "col-span-2 aspect-[3/2] lg:col-span-7 lg:aspect-auto" },
  { src: "vongole", alt: "Linguine with clams and lemon", span: "aspect-[4/5] lg:col-span-5" },
  { src: "bar", alt: "The bar, with bottles and glassware under pendant lamps", span: "aspect-[4/5] lg:col-span-4" },
  { src: "margherita", alt: "Wood-fired margherita pizza with basil", span: "aspect-[4/5] lg:col-span-4" },
  { src: "knife-work", alt: "A cook slicing herbs on a white board", span: "aspect-[4/5] lg:col-span-4" },
  { src: "dining-room-day", alt: "The front dining room in afternoon light", span: "col-span-2 aspect-[3/2] lg:col-span-12 lg:aspect-[5/2]" },
];

export default function RedesignPage() {
  return (
    <ReservationProvider>
      <DemoBar current="redesign" />
      <Header />
      <main>
        <Hero />

        <section id="about" className={`${wrap} scroll-mt-16 pt-20 pb-20 lg:pt-32 lg:pb-32`}>
          <div className="grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-24">
            <div className="min-w-0">
              <h2 className={h2}>Three generations, one long table</h2>
              <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-[1.7] text-muted">
                <p>
                  Rosa Ferraro opened these doors in 1998 with eleven tables and her mother&apos;s ragù. Her
                  grandson Luca now runs the pass, and the ragù still takes eight hours.
                </p>
                <p>
                  We roll pasta every morning, cook over oak every night, and pour wine from growers we know by first
                  name. Come hungry and stay late.
                </p>
              </div>
              <p className="mt-8 font-semibold">Luca Ferraro, chef and owner</p>
            </div>
            <div className="relative overflow-hidden aspect-[4/5] w-full">
              <Image
                src="/photos/chef-plating.jpg"
                alt="Chef Luca plating a dish under copper heat lamps"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-16 bg-paper py-20 md:scroll-mt-20 lg:py-28">
          <div className={wrap}>
            <h2 className={`${h2} mb-8 lg:mb-10`}>The menu</h2>
            <Menu />
          </div>
        </section>

        <section id="gallery" aria-label="Gallery" className={`${wrap} scroll-mt-20 py-20 lg:py-28`}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-5">
            {GALLERY.map((g, i) => (
              <div key={g.src} className={`relative overflow-hidden ${g.span}`}>
                <Image
                  src={`/photos/${g.src}.jpg`}
                  alt={g.alt}
                  fill
                  sizes={i === 5 ? "(min-width: 1024px) 82rem, 100vw" : i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 40vw, 50vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        <section id="events" className="scroll-mt-16 border-t border-line md:scroll-mt-20">
          <div className="grid lg:grid-cols-2">
            <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[42rem]">
              <Image
                src="/photos/long-table.jpg"
                alt="A long table dressed in white linen and wildflowers for a private dinner"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="self-center px-4 py-16 sm:px-6 lg:px-20 lg:py-20">
              <h2 className={h2}>Take the back room</h2>
              <p className="mt-7 max-w-md text-[17px] leading-[1.7] text-muted">
                Rehearsal dinners, birthdays, team dinners that don&apos;t feel like work. One long table, a menu we
                write with you, and a room that&apos;s yours until close.
              </p>
              <dl className="mt-8 mb-10 max-w-md border-t border-line">
                {[
                  ["Seated", "10 to 40 guests"],
                  ["Standing", "Up to 60 guests"],
                  ["Menus", "From $95 per person"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-line py-3">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <InquireButton />
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-16 border-t border-line md:scroll-mt-20">
          <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[5fr_6fr] lg:gap-24 lg:py-28`}>
            <div className="min-w-0">
              <h2 className={h2}>Come by</h2>
              <address className="mt-7 text-[17px] leading-[1.7] not-italic">
                {restaurant.street}
                <br />
                {restaurant.city}
                <br />
                <a href={restaurant.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 hover:text-brand-dark">
                  {restaurant.phone}
                </a>
              </address>
              <dl className="mt-6 border-t border-line">
                {openingHours.map(([day, time]) => (
                  <div key={day} className="flex justify-between gap-4 border-b border-line py-3">
                    <dt>{day}</dt>
                    <dd className="text-right whitespace-nowrap text-muted">{time}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-12 text-xl font-semibold tracking-[-0.02em] text-balance">New menus and quiet Tuesday tables, by email</h3>
              <Newsletter />
            </div>
            <figure className="relative min-h-[28rem] overflow-hidden">
              <Image
                src="/photos/new-york-street.jpg"
                alt="A yellow cab on a tree-lined New York avenue near the restaurant"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_80%]"
              />
              <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] bg-white px-5 py-4 sm:bottom-6 sm:left-6">
                <span className="block text-lg leading-tight font-semibold">{restaurant.street}</span>
                <span className="mt-1 block text-sm text-muted">Two blocks from the West 4th Street subway</span>
              </figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper pb-24 md:pb-0">
        <div className={`${wrap} pt-14 pb-8 lg:pt-16`}>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{restaurant.name}</p>
              <p className="mt-2 text-muted">
                {restaurant.street}, {restaurant.city}
              </p>
            </div>
            <ReserveButton className="h-13 self-start rounded-xs bg-ink px-8 font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand md:self-auto">
              Reserve a Table
            </ReserveButton>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-5 text-sm lg:flex-row lg:items-center">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
              {[
                ["#menu", "Menu"],
                ["#about", "About"],
                ["#events", "Private Events"],
                ["#visit", "Hours & Location"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="inline-flex min-h-11 min-w-11 items-center font-medium underline-offset-4 hover:underline">
                  {label}
                </a>
              ))}
            </nav>
            <p className="text-muted">Fictional restaurant. Site redesigned by Kenneth Sabangan.</p>
          </div>
        </div>
      </footer>
    </ReservationProvider>
  );
}
