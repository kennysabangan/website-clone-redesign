import Image from "next/image";
import Link from "next/link";
import { FadeUp, Reveal } from "@/components/Motion";
import Comparison from "@/components/showcase/Comparison";
import SpeedBars from "@/components/showcase/SpeedBars";
import Walkthrough from "@/components/showcase/Walkthrough";

const MAILTO = "mailto:hello@scalesolving.com?subject=Website%20redesign";

const wrap = "mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-10";
const h2 = "text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]";

const OUTCOMES = [
  {
    title: "Loads 4× faster on phones",
    before: "Photos took ages to appear.",
    after: "The page is ready almost instantly.",
  },
  {
    title: "1-tap table reservations",
    before: "Phone only, during opening hours.",
    after: "Reserve any time from the top of the page.",
  },
  {
    title: "Clear mobile menu",
    before: "Tiny text you had to pinch and zoom.",
    after: "Easy-to-read menu with prices.",
  },
  {
    title: "Looks great on every screen",
    before: "A desktop page shrunk down.",
    after: "Designed for phones first.",
  },
];

const CHANGES = [
  {
    id: "navigation",
    title: "Navigation",
    text: "Nine tabs became three links and one button. Guests see where to go without reading everything.",
  },
  {
    id: "menu",
    title: "Menu",
    text: "The menu used to be a PDF download. Now every dish and price is on the page, sorted by course.",
  },
  {
    id: "reservations",
    title: "Reservations",
    text: "“Please call and ask for Tony” became a booking bar that shows open tables day or night.",
  },
  {
    id: "photos",
    title: "Photos",
    text: "Stretched thumbnails in wooden frames gave way to large photos that make people hungry.",
  },
  {
    id: "contact",
    title: "Contact & hours",
    text: "Hours were squeezed into a sidebar. Now they sit beside the address and a number you can tap to call.",
  },
];

const STEPS = [
  ["Audit the old site", "I go through your site as a customer would, on a phone, and list every spot where a booking gets lost."],
  ["Redesign around bookings", "Your photos, menu and prices go into a new design with one clear next step on every screen."],
  ["Rebuild in Next.js", "The same technology many large brands use. Quick to load, easy to update, and the code is yours."],
  ["Launch", "I move your domain over, test every button on real phones and walk you through making changes."],
];

export default function Home() {
  return (
    <div className="bg-white">
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <Link href="/" className="inline-flex min-h-11 items-center text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">
            Kenneth Sabangan
          </Link>
          <div className="flex items-center gap-8 text-[15px] font-medium">
            <a href="#results" className="hidden underline-offset-4 hover:underline md:block">Results</a>
            <a href="#changes" className="hidden underline-offset-4 hover:underline md:block">What changed</a>
            <a href="#process" className="hidden underline-offset-4 hover:underline md:block">Process</a>
            <a href={MAILTO} className="inline-flex h-11 items-center rounded bg-ink px-4 font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand sm:px-5">
              Hire Kenneth
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section aria-labelledby="title" className={`${wrap} pt-6 pb-20 md:pt-7 lg:pb-28`}>
          <Comparison
            intro={
              <div className="min-w-0">
                <FadeUp>
                  <h1 id="title" className="text-[2.15rem] leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[clamp(2.1rem,3.4vw,2.75rem)]">
                    Your dated website, rebuilt to win customers.
                  </h1>
                </FadeUp>
                <FadeUp delay={0.1}>
                  <p className="mt-2.5 text-pretty text-muted sm:text-lg">
                    One restaurant, two websites. Drag the handle to compare the old 2009 site with the new design.
                  </p>
                </FadeUp>
              </div>
            }
          />
        </section>

        <section id="results" className="scroll-mt-16 border-t border-line py-20 lg:py-28">
          <div className={wrap}>
            <Reveal>
              <h2 className={`${h2} max-w-3xl`}>What the owner gets out of it</h2>
            </Reveal>
            <div className="mt-10 border-t border-ink lg:mt-14">
              {OUTCOMES.map((o, i) => (
                <Reveal key={o.title} delay={i * 0.08} className="grid gap-x-10 gap-y-4 border-b border-line py-7 lg:grid-cols-[5fr_3.5fr_3.5fr] lg:py-8">
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em] sm:text-[1.75rem]">{o.title}</h3>
                  <p className="text-[17px] leading-relaxed text-muted">
                    <span className="block text-sm font-semibold">Old</span>
                    {o.before}
                  </p>
                  <p className="text-[17px] leading-relaxed">
                    <span className="block text-sm font-semibold text-brand">New</span>
                    {o.after}
                  </p>
                </Reveal>
              ))}
            </div>
            <div className="mt-14 max-w-3xl lg:mt-20">
              <SpeedBars />
            </div>
          </div>
        </section>

        <section id="walkthrough" className="scroll-mt-16 border-t border-line py-20 lg:py-28">
          <div className={wrap}>
            <Reveal className="mb-10 max-w-3xl lg:mb-14">
              <h2 className={h2}>Dinner plans, start to finish, on a phone</h2>
            </Reveal>
            <Walkthrough />
          </div>
        </section>

        <section id="changes" className="scroll-mt-16 border-t border-line py-20 lg:py-28">
          <div className={wrap}>
            <Reveal>
              <h2 className={`${h2} max-w-3xl`}>What changed, up close</h2>
            </Reveal>
            <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
              {CHANGES.map((c) => (
                <Reveal key={c.id}>
                  <div className="mb-6 grid gap-2 lg:grid-cols-[4fr_8fr] lg:gap-10">
                    <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">{c.title}</h3>
                    <p className="max-w-2xl text-[17px] leading-relaxed text-muted">{c.text}</p>
                  </div>
                  <div className="grid items-end gap-4 sm:grid-cols-[5fr_7fr] lg:gap-8">
                    {(["old", "new"] as const).map((k) => (
                      <figure key={k} className="min-w-0">
                        <div className={`relative overflow-hidden rounded-lg border border-line ${k === "old" ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
                          <Image
                            src={`/images/compare/${c.id}-${k}.jpg`}
                            alt={`${c.title} on the ${k === "old" ? "old 2009 site" : "new redesign"}`}
                            fill
                            sizes={k === "old" ? "(min-width: 1024px) 500px, (min-width: 640px) 42vw, 100vw" : "(min-width: 1024px) 700px, (min-width: 640px) 58vw, 100vw"}
                            className="object-cover"
                          />
                        </div>
                        <figcaption className={`mt-2.5 text-sm font-semibold ${k === "old" ? "text-muted" : "text-brand"}`}>
                          {k === "old" ? "Old" : "New"}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-16 border-t border-line py-20 lg:py-28">
          <div className={wrap}>
            <Reveal>
              <h2 className={`${h2} max-w-3xl`}>Four steps from dated to booked</h2>
            </Reveal>
            <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="min-w-0">
                  <Reveal delay={i * 0.08} className="border-t-2 border-ink pt-4">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">
                      {i + 1}. {title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-muted">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="border-t border-line py-24 lg:py-36">
          <div className={wrap}>
            <Reveal>
              <h2 className="max-w-5xl text-[2.6rem] leading-[1] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5.5rem]">
                Have a dated website? Let&apos;s rebuild it.
              </h2>
              <div className="mt-9 flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:items-center lg:mt-12">
                <a href={MAILTO} className="inline-flex h-14 items-center justify-center rounded bg-brand px-8 text-lg font-semibold text-white transition-colors hover:bg-brand-dark">
                  Email Kenneth
                </a>
                <p className="text-muted">
                  Send your web address to <span className="font-semibold text-ink">hello@scalesolving.com</span>
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-col gap-2 py-8 text-sm leading-relaxed text-muted md:flex-row md:justify-between`}>
          <p className="font-medium text-ink">Built by Kenneth Sabangan &middot; ScaleSolving LLC</p>
          <p>Ferraro&apos;s Trattoria is a fictional restaurant. I made both versions. Photos from Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
