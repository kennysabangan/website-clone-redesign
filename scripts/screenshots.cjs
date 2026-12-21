/**
 * Regenerates the images used by the comparison on the portfolio page and in the README.
 *
 * Usage (production server running on BASE_URL, default http://localhost:3000):
 *   npm i --no-save playwright
 *   node scripts/screenshots.cjs            comparison shots, then rebuild
 *   node scripts/screenshots.cjs docs       README shots of the portfolio page
 */
const path = require("path");
const { chromium } = require("playwright");
const sharp = require(path.join(__dirname, "../node_modules/sharp"));

const BASE = process.env.BASE_URL || "http://localhost:3000";
const COMPARE = path.join(__dirname, "../public/images/compare");
const DOCS = path.join(__dirname, "../docs");
const phone = { isMobile: true, hasTouch: true };

const compare = [
  { out: "before-desktop", url: "/before", viewport: { width: 1280, height: 720 }, scale: 2, width: 2160 },
  { out: "after-desktop", url: "/after", viewport: { width: 1280, height: 720 }, scale: 2, width: 2160 },
  { out: "before-mobile", url: "/before", viewport: { width: 390, height: 620 }, scale: 3, width: 780, ...phone },
  { out: "after-mobile", url: "/after", viewport: { width: 390, height: 620 }, scale: 3, width: 780, ...phone },
  { out: "quote-drawer", url: "/after", viewport: { width: 1200, height: 800 }, scale: 2, width: 2160, quote: true },
];
const docs = [
  { out: "screenshot-desktop", url: "/", viewport: { width: 1280, height: 769 }, scale: 2, width: 2560 },
  { out: "screenshot-mobile", url: "/", viewport: { width: 390, height: 844 }, scale: 3, width: 1170, ...phone },
];

(async () => {
  const isDocs = process.argv[2] === "docs";
  const browser = await chromium.launch();
  for (const s of isDocs ? docs : compare) {
    const ctx = await browser.newContext({
      viewport: s.viewport,
      deviceScaleFactor: s.scale,
      isMobile: s.isMobile,
      hasTouch: s.hasTouch,
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    await page.goto(BASE + s.url, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: ".demo-bar{display:none!important}" });
    if (s.quote) {
      await page.getByRole("button", { name: "Get an event quote" }).click();
      await page.getByText("Wine pairing").click();
      await page.mouse.move(5, 5);
    }
    await page.waitForFunction(() => [...document.images].every((i) => i.loading === "lazy" || (i.complete && i.naturalWidth > 0)));
    await page.waitForTimeout(400);
    const shot = await page.screenshot();
    await sharp(shot)
      .resize({ width: s.width })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(isDocs ? DOCS : COMPARE, `${s.out}.jpg`));
    console.log(s.out);
    await ctx.close();
  }
  await browser.close();
})();
