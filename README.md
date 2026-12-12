# Website Clone & Redesign Demo

**A dated 2010 small-business website, recreated and then rebuilt as a fast, mobile-first site designed to turn visitors into bookings.**

Built by [Kenneth Sabangan](https://github.com/kennysabangan), founder of ScaleSolving LLC.

**Live demo (planned):** https://kenneth-website-redesign.vercel.app

| Page | What it is |
| --- | --- |
| [`/`](https://kenneth-website-redesign.vercel.app) | Case study: before/after slider, Lighthouse scores, what changed and why |
| [`/before`](https://kenneth-website-redesign.vercel.app/before) | The original site, recreated in 2010 style |
| [`/after`](https://kenneth-website-redesign.vercel.app/after) | The conversion-focused redesign |

> Ferraro's Trattoria is a **fictional business**. All names, reviews, prices, phone numbers and addresses are sample data. Photos are from Unsplash (free license) and stored in `/public/images`.

## Screenshots

**Case study page (desktop, 1440px)**

![Case study landing page at 1440px](docs/landing-desktop.jpg)

**Before vs After (desktop, 1440px)**

| Before | After |
| --- | --- |
| ![Before site at 1440px](docs/before-desktop.jpg) | ![After site at 1440px](docs/after-desktop.jpg) |

**Mobile (390px)**

| Case study | Before (zoomed-out desktop layout) | After |
| --- | --- | --- |
| ![Case study at 390px](docs/landing-mobile.jpg) | ![Before site on a 390px phone](docs/before-mobile.jpg) | ![After site at 390px](docs/after-mobile.jpg) |

## Features

**Case study page**
- Draggable before/after comparison slider (mouse, touch and keyboard) with Desktop and Mobile views
- Lighthouse score rings and key metrics (LCP, page weight, blocking time, legible text), measured on the real pages
- "What changed and why" breakdown: speed, mobile, trust signals, CTAs and booking, local SEO, accessibility
- Process and about sections, with a clear contact call to action

**Before site (`/before`)**: a believable 2010 restaurant site
- Fixed 960px table layout, glossy tab nav, scrolling ticker, visitor counter, "Flash" gallery, guestbook
- Real 2010 problems on purpose: 1 MB unoptimized photos, no alt text, tiny low-contrast text, no meta description, menu "in a PDF", phone-only reservations
- No responsive viewport, so phones show a zoomed-out desktop page (like the real thing) without scrolling sideways

**After site (`/after`)**: a modern, conversion-focused redesign
- Offer bar, sticky nav with one primary action, outcome-driven hero with rating and a live "open now" status
- Menu highlights with real prices, six reviews, story section, private events, FAQ, hours and location
- 30-second reservation widget (date, party size, time slots, name, phone) with a confirmation screen. Runs in demo mode, no backend or API keys needed
- Sticky Call / Reserve bar on mobile, 44px+ tap targets, no horizontal scroll at 375px and 390px
- Optimized responsive images (`next/image`), preloaded hero, lazy-loaded media, `Restaurant` JSON-LD structured data

## Lighthouse results

Lighthouse 12, mobile preset (simulated slow 4G, 4x CPU slowdown), production build, median of 3 runs:

| | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Before | 68 | 80 | 96 | 82 |
| After | 92 | 100 | 100 | 100 |

The Before page's Largest Contentful Paint is 21.3 s (3.7 MB page). The After page's is 3.4 s (0.5 MB page). Scores on the deployed Vercel site will vary slightly.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static prerendering)
- TypeScript
- Tailwind CSS v4
- `next/font` (Inter + Fraunces) and `next/image`
- Deploys to Vercel with **zero environment variables**

## Local setup

Requirements: Node.js 20.9 or newer.

```bash
git clone https://github.com/kennysabangan/website-clone-redesign.git
```

```bash
cd website-clone-redesign
```

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. To check a production build:

```bash
npm run build && npm start
```

### Re-running the Lighthouse audit

With the production server running on port 3000:

```bash
npx lighthouse http://localhost:3000/after --view
```

Then update the numbers in `src/lib/audit.ts`.

### Deploying

Import the repository into Vercel and deploy. No configuration or environment variables are required.

## Project structure

```
src/
  app/
    page.tsx            # case study landing page
    before/             # 2010-style site (scoped CSS in before.css)
    after/page.tsx      # redesigned site
  components/
    landing/CompareSlider.tsx
    after/ReservationWidget.tsx, OpenStatus.tsx
    DemoBar.tsx         # "back to case study" bar on both demo sites
  lib/
    ferraros.ts         # sample restaurant data
    audit.ts            # Lighthouse results shown on the case study
public/images/          # Unsplash photos + comparison screenshots
docs/                   # README screenshots
```

## Contact

Want this for your business? Email [hello@scalesolving.com](mailto:hello@scalesolving.com).

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan)
