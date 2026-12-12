# Website Cloning & Redesign in Custom Code

**Website cloning and redesign in custom code (Next.js), fast, responsive, SEO-ready, no page builders.**

Built by [Kenneth Sabangan](https://github.com/kennysabangan), founder of ScaleSolving LLC.

**Live demo (planned):** https://kenneth-website-redesign.vercel.app

| Page | What it is |
| --- | --- |
| [`/`](https://kenneth-website-redesign.vercel.app) | Portfolio page: both showcases, Lighthouse scores, use cases |
| [`/before`](https://kenneth-website-redesign.vercel.app/before) | Showcase 1: a dated restaurant site, recreated in 2010 style |
| [`/after`](https://kenneth-website-redesign.vercel.app/after) | Showcase 1: the conversion-focused redesign |
| [`/clone`](https://kenneth-website-redesign.vercel.app/clone) | Showcase 2: pixel-faithful Next.js clone of a marketing page |
| [`/clone/compare`](https://kenneth-website-redesign.vercel.app/clone/compare) | Showcase 2: reference vs clone, side by side, swipe and pixel diff |

> Ferraro's Trattoria and Fieldhouse Workspace are **fictional brands** made for this demo. All names, reviews, prices, phone numbers and addresses are sample data. No real company's branding, logos or assets are used. Photos are from Unsplash (free license) and stored in `/public/images`.

## Screenshots

All screenshots are full pages at **1440px desktop** and **375px mobile**.

**Portfolio page**

| Desktop 1440 | Mobile 375 |
| --- | --- |
| ![Portfolio page at 1440px](docs/landing-desktop.jpg) | ![Portfolio page at 375px](docs/landing-mobile.jpg) |

**Showcase 1: Before vs After**

| Before, desktop | After, desktop |
| --- | --- |
| ![Before site at 1440px](docs/before-desktop.jpg) | ![After site at 1440px](docs/after-desktop.jpg) |

| Before, mobile (zoomed-out desktop layout) | After, mobile |
| --- | --- |
| ![Before site on a 375px phone](docs/before-mobile.jpg) | ![After site at 375px](docs/after-mobile.jpg) |

**Showcase 2: Pixel-faithful clone**

| Clone, desktop | Clone, mobile |
| --- | --- |
| ![Fieldhouse clone at 1440px](docs/clone-desktop.jpg) | ![Fieldhouse clone at 375px](docs/clone-mobile.jpg) |

| Reference vs clone, desktop | Reference vs clone, mobile |
| --- | --- |
| ![Comparison view at 1440px](docs/compare-desktop.jpg) | ![Comparison view at 375px](docs/compare-mobile.jpg) |

## Upwork-style use cases

The kinds of jobs this demo is built to show:

- **"Clone my website into custom code."** Move a site off Wix, Squarespace, Webflow or an old WordPress theme into fast, maintainable Next.js that looks the same (Showcase 2).
- **"Turn my Figma file or screenshot into a website."** Pixel-faithful, responsive build from a design, checked with an automated pixel diff (Showcase 2).
- **"Redesign my outdated small-business website."** Modern, mobile-first layout with clear calls to action, reviews and online booking (Showcase 1).
- **"My site is slow and fails Core Web Vitals."** Image optimization, lighter code and better loading, verified with Lighthouse (Showcase 1: Performance 68 to 92).
- **"Make my site mobile-friendly."** No sideways scrolling, readable text and 44px tap targets on every phone.
- **"I need a landing page for ads or a launch."** One focused page with a booking, quote or lead form, SEO metadata and structured data.

## Features

**Showcase 1: before/after redesign** (fictional family restaurant)
- `/before` recreates a believable 2010 site: fixed 960px table layout, glossy tabs, scrolling ticker, visitor counter, "Flash" gallery and guestbook. It has real 2010 problems on purpose: 1 MB unoptimized photos, missing alt text, tiny low-contrast text, no meta description and phone-only reservations. With no responsive viewport, phones show a zoomed-out desktop page, just like the real thing, without scrolling sideways.
- `/after` is a conversion-focused redesign: offer bar, sticky nav with one primary action, rating and a live "open now" status in the hero, menu with real prices, reviews, FAQ, hours and location.
- 30-second reservation widget (date, party size, time, name, phone) with a confirmation screen. Runs in demo mode with no backend or API keys.
- The portfolio page has a draggable before/after slider (mouse, touch and keyboard) plus Lighthouse score rings and key metrics.

**Showcase 2: pixel-faithful clone** (fictional coworking brand)
- `design/reference/fieldhouse.html` is the **reference design comp**, a static spec that stands in for the screenshot or Figma file a client sends.
- `/clone` is the **Next.js rebuild**, written from scratch with Tailwind components, `next/image`, SEO metadata and accessible markup.
- `scripts/compare-clone.cjs` screenshots both at 1440px and 375px and runs [pixelmatch](https://github.com/mapbox/pixelmatch). Current result: **99.9% pixel match at both sizes, 0 px page-height difference.** The remaining differences come from Next.js re-compressing photos as WebP and from icon anti-aliasing.
- `/clone/compare` shows the results in three views: side by side with synced scrolling, a swipe slider, and a red-on-gray pixel diff map.

**Across the site**
- Light mode only, real photos only, no horizontal scroll at 375px, 390px, 768px or 1440px.
- Static prerendering, responsive images, Open Graph metadata and `Restaurant` JSON-LD.

## Lighthouse results

Lighthouse 12, mobile preset (simulated slow 4G, 4x CPU slowdown), production build, median of 3 runs:

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/before` | 68 | 80 | 96 | 82 |
| `/after` | 92 | 100 | 100 | 100 |
| `/clone` | 96 | 100 | 100 | 100 |

The Before page's Largest Contentful Paint is 21.3 s (a 3.7 MB page). The After page's is 3.4 s (0.5 MB). Scores on the deployed Vercel site will vary slightly.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static prerendering)
- TypeScript
- Tailwind CSS v4
- `next/font` (Inter, Fraunces, and a self-hosted Inter for the clone) and `next/image`
- Playwright + pixelmatch for the clone comparison (dev tooling only)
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

### Re-running the clone comparison

With the production server running on port 3000:

```bash
npm i --no-save playwright pixelmatch@5 pngjs@7
```

```bash
npx playwright install chromium
```

```bash
node scripts/compare-clone.cjs
```

This rewrites the images and `results.json` in `public/images/clone-compare/`. The match percentages on the site are read from that file.

### Re-running Lighthouse

```bash
npx lighthouse http://localhost:3000/after --view
```

Then update the numbers in `src/lib/audit.ts`.

### Deploying

Import the repository into Vercel and deploy. No configuration or environment variables are required.

## Project structure

```
design/reference/       # reference design comp for the clone (static HTML spec)
scripts/compare-clone.cjs
src/
  app/
    page.tsx            # portfolio page with both showcases
    before/             # 2010-style site (scoped CSS in before.css)
    after/page.tsx      # redesigned restaurant site
    clone/page.tsx      # pixel-faithful Next.js clone
    clone/compare/      # reference vs clone viewer
  components/
    landing/CompareSlider.tsx
    after/ReservationWidget.tsx, OpenStatus.tsx
    clone/CompareViewer.tsx
    DemoBar.tsx         # "back to case study" bar on the demo sites
  fonts/                # self-hosted Inter (SIL Open Font License)
  lib/                  # sample data, Lighthouse and pixel-match results
public/images/          # Unsplash photos and comparison screenshots
docs/                   # README screenshots (1440 desktop, 375 mobile)
```

## Contact

Want this for your business? Email [hello@scalesolving.com](mailto:hello@scalesolving.com).

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan)
