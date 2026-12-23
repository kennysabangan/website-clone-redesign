# Website Redesign Showcase

One restaurant, two websites: a 2009 local restaurant site and its modern New York redesign, live side by side under one draggable handle.

**Live demo: https://kenneth-website-redesign.vercel.app**

![Case study page with a draggable split between the old 2009 site and the new redesign](docs/screenshot-desktop.jpg)

<img src="docs/screenshot-mobile.jpg" alt="The same comparison on a phone" width="320">

> Ferraro's Trattoria is a **fictional restaurant**. I made both versions. Names, prices and phone numbers are sample data, and the forms never send anything.

## Pages

| Page | What it is |
| --- | --- |
| [`/`](https://kenneth-website-redesign.vercel.app) | The case study: comparison, results, phone walkthrough, what changed, process |
| [`/redesign`](https://kenneth-website-redesign.vercel.app/redesign) | The new restaurant site, complete and usable |
| [`/original`](https://kenneth-website-redesign.vercel.app/original) | The old site, built the way a small business site looked in 2009 |

| Old site | New redesign |
| --- | --- |
| ![Old 2009 site with a busy background, bevelled tabs and a ticker](docs/screenshot-original.jpg) | ![New site with a full-width dining room photo and a reservation bar](docs/screenshot-redesign.jpg) |

## Features

- **Draggable comparison** of two live pages. Works with mouse, touch and arrow keys.
- **Desktop / Phone switch** that morphs a browser window into a phone. The old page shrinks to fit the phone, as it would on a real one.
- **Phone walkthrough** that drives the real redesigned site through five steps, from landing to finding the door, with a pause button.
- **Working reservations** with party size, calendar and time pickers, open and sold-out times, a confirmation and a calendar file to download.
- **Full restaurant site**: tabbed menu with prices, photo gallery, private event inquiries, hours, location and newsletter.
- **Built for everyone**: keyboard support, native dialogs, reduced-motion support, and no sideways scrolling down to 320px.

## Tech stack

- [Next.js 16](https://nextjs.org) App Router, every page prerendered
- React 19 and TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) (formerly Framer Motion)
- `next/image` and `next/font` (Inter)
- [Lucide](https://lucide.dev) icons
- Vercel, with no environment variables

All photos are from [Unsplash](https://unsplash.com/license) and stored in `public/photos`.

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

### Refreshing screenshots

With the production server running (`npm run build && npm start`):

```bash
npm i --no-save playwright && npx playwright install chromium
```

Detail images on the case study page (rebuild afterwards):

```bash
node scripts/screenshots.cjs
```

Screenshots in this README:

```bash
node scripts/screenshots.cjs docs
```

### Screen map

[`docs/SCREEN_MAP.md`](docs/SCREEN_MAP.md) lists every page and state with desktop and phone screenshots. To capture them again and check for errors, broken images and sideways scrolling:

```bash
node scripts/screen-map.cjs
```

### Refreshing the speed numbers

The case study says how long the main photo takes to appear on a mid-range phone with a weak signal. That is the "Largest Contentful Paint" value from Lighthouse's mobile preset, run on the production build. Update `src/lib/speed.ts` if it changes.

```bash
npx lighthouse@12 http://localhost:3000/redesign --view
```

## Project structure

```
src/app/page.tsx            case study
src/app/redesign/           new restaurant site
src/app/original/           2009 site, with its own scoped CSS
src/components/showcase/    comparison slider, walkthrough, speed bars
src/components/bistro/      restaurant site: hero, reservations, menu, forms
src/lib/                    sample content and measured speed
src/app/clone/              earlier design-to-code exercise, not linked from the case study
scripts/                    screenshots, screen map and the clone check
docs/                       screen map and README images
.claude/skills/             design and audit rules for AI coding sessions
```

## Contact

Have a dated website? Email [hello@scalesolving.com](mailto:hello@scalesolving.com).

Built by Kenneth Sabangan, ScaleSolving LLC.
