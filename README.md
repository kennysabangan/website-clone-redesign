# Website Redesign Showcase

A dated restaurant website and its Next.js rebuild, side by side and fully working. Built by [Kenneth Sabangan](https://github.com/kennysabangan).

**Live demo: https://kenneth-website-redesign.vercel.app**

![Portfolio page with a draggable split between the original 2010 site and the redesign](docs/screenshot-desktop.jpg)

<img src="docs/screenshot-mobile.jpg" alt="The same comparison on a phone" width="320">

> Ferraro's Trattoria and Fieldhouse Workspace are **fictional businesses**. I built both the original and the redesign for this demo. Reviews, events, prices, names and phone numbers are sample data, and the forms never send anything.

## What to try

| Page | What it shows |
| --- | --- |
| [`/`](https://kenneth-website-redesign.vercel.app) | The comparison, measured results and method |
| [`/after`](https://kenneth-website-redesign.vercel.app/after) | The redesigned restaurant site |
| [`/before`](https://kenneth-website-redesign.vercel.app/before) | The original, a faithful 2010-style build |
| [`/clone/compare`](https://kenneth-website-redesign.vercel.app/clone/compare) | A separate job: a design file rebuilt in Next.js and checked pixel by pixel |

The comparison on the home page has three modes:

- **Redesigned site** runs the live page in a scaled preview. Scroll it, book a table, request a quote.
- **Original legacy site** runs the live original the same way.
- **Split comparison** puts both under one draggable handle (mouse, touch or arrow keys). On larger screens, choosing **Phone** shows the two live sites next to each other.

## Before and after

| Original | Redesigned |
| --- | --- |
| ![Original site: crowded 2010 layout](public/images/compare/before-desktop.jpg) | ![Redesigned site: one photo, one headline, one button](public/images/compare/after-desktop.jpg) |

Lighthouse 12, mobile preset (mid-range phone, simulated slow 4G, 4x CPU slowdown), local production build, median of 3 runs:

| | Original | Redesigned |
| --- | --- | --- |
| Largest Contentful Paint | 18.5 s | **2.8 s** |
| Cumulative Layout Shift | 0.00 | **0.00** |
| Total Blocking Time | 239 ms | **80 ms** |
| Page weight | 3.8 MB | **420 KB** |
| Performance (mobile score) | 71 | **94** |
| Accessibility | 80 | **100** |
| Best Practices | 96 | **100** |
| SEO | 82 | **100** |

What changed:

| | Original | Redesigned |
| --- | --- | --- |
| **Hierarchy** | Nine tabs, a ticker and a sidebar compete | One photo, one headline, one main button |
| **Phones** | 980px page shrunk to fit, text around 4px | Designed at 390px first, 44px buttons, fixed booking bar |
| **Images** | Five photos up to 1 MB each, all at once | AVIF or WebP per device, lazy-loaded below the hero |
| **Menu** | Inside a PDF | Dishes, photos and prices on the page |
| **Bookings** | By phone, during opening hours | Table booking and event quotes at any hour |
| **Trust** | Visitor counter and guestbook | Rating in the hero, reviews, recent events |
| **Search** | No description, "Welcome to Ferraro's!!" title | Descriptive metadata and Restaurant schema |

## Method

1. **Rebuild and measure.** Recreate the current site as it is and run Lighthouse on it for an honest baseline.
2. **Pick the one action.** Bookings, calls or quote requests. Page order, buttons and forms follow from it.
3. **Design with real content.** Photos, prices and reviews from day one, on a phone screen first.
4. **Build, test, hand over.** Ship on Vercel, measure again and compare with the baseline.

## The redesigned site

Hero, menu, table booking, services, photo gallery, recent events, reviews, FAQ and footer. The **event quote drawer** has:

- a live estimate that follows the event type, guest count and extras
- validation for each field, with focus moved to the first problem
- a confirmation screen that repeats the request
- keyboard and screen reader support through a native `<dialog>`

![Event quote drawer with a live estimate](public/images/compare/quote-drawer.jpg)

## Tech stack

- [Next.js 16](https://nextjs.org) App Router, every route prerendered as static HTML
- React 19 and TypeScript
- Tailwind CSS 4
- `next/image` (AVIF and WebP) and `next/font`
- Playwright and [pixelmatch](https://github.com/mapbox/pixelmatch) for screenshots and the clone check (not project dependencies)
- Vercel, with no environment variables

Light mode only. All photos are from [Unsplash](https://unsplash.com/license) and stored in the repository.

## Local setup

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/kennysabangan/website-clone-redesign.git
```

```bash
cd website-clone-redesign && npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Before committing:

```bash
npm run lint && npm run build
```

### Refreshing screenshots and numbers

These need the production server running (`npm run build && npm start`).

```bash
npm i --no-save playwright pixelmatch@5 pngjs@7 && npx playwright install chromium
```

Comparison images. Rebuild afterwards, since the home page uses them:

```bash
node scripts/screenshots.cjs
```

README screenshots:

```bash
node scripts/screenshots.cjs docs
```

Clone match, which updates `/clone/compare`:

```bash
node scripts/compare-clone.cjs
```

Lighthouse. Copy the results into `src/lib/audit.ts`:

```bash
npx lighthouse@12 http://localhost:3000/after --view
```

## Project structure

```
src/app/page.tsx              portfolio page
src/app/after/                redesigned site
src/app/before/               original site, with its own scoped CSS
src/app/clone/                design-to-code page and its comparison viewer
src/components/landing/       comparison: mode switch, split slider, live previews
src/components/after/         quote drawer, table booking, open-now status
src/lib/                      sample content and measured results
scripts/                      screenshots and pixel comparison
design/reference/             design file the clone is checked against
```

## Contact

Have a site that looks like the original? Send the URL to [hello@scalesolving.com](mailto:hello@scalesolving.com) for a free mini-audit.

Kenneth Sabangan
