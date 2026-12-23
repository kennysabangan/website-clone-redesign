/**
 * Regenerates the detail images on the case study page and the screenshots in docs/.
 *
 * Usage (production server running on BASE_URL, default http://localhost:3000):
 *   npm i --no-save playwright
 *   node scripts/screenshots.cjs            detail images, then rebuild
 *   node scripts/screenshots.cjs docs       README screenshots
 */
const path = require("path");
const { chromium } = require("playwright");
const sharp = require(path.join(__dirname, "../node_modules/sharp"));

const BASE = process.env.BASE_URL || "http://localhost:3000";
const COMPARE = path.join(__dirname, "../public/images/compare");
const DOCS = path.join(__dirname, "../docs");
const desktop = { width: 1280, height: 800 };

// `at` is the element a crop starts from, `clip` the crop size in page pixels.
const crops = [
  { out: "navigation-old", url: "/original", at: "#wrapper", clip: [948, 711] },
  { out: "navigation-new", url: "/redesign", at: "header", clip: [1280, 720], height: 720 },
  { out: "menu-old", url: "/original", at: ".big", clip: [728, 546], center: true },
  { out: "menu-new", url: "/redesign", at: "#menu", clip: [1280, 720], dy: 60 },
  { out: "reservations-old", url: "/original", at: ".reservations", clip: [728, 546], center: true },
  { out: "reservations-new", url: "/redesign", clip: [1400, 788], modal: true },
  { out: "photos-old", url: "/original", at: ".content h1", clip: [690, 518], dx: -4, dy: -8 },
  { out: "photos-new", url: "/redesign", at: "#gallery", clip: [1280, 720], dy: 90 },
  { out: "contact-old", url: "/original", at: ".sidebar .box", clip: [184, 138], dx: -2, dy: -2 },
  { out: "contact-new", url: "/redesign", at: "#visit", clip: [1280, 720], dy: 80 },
  { out: "new-desktop", url: "/redesign", at: "header", clip: [1280, 720], height: 720 },
];

const docs = [
  { out: "screenshot-desktop", url: "/", viewport: desktop },
  { out: "screenshot-mobile", url: "/", viewport: { width: 390, height: 844 }, phone: true },
  { out: "screenshot-redesign", url: "/redesign", viewport: desktop },
  { out: "screenshot-original", url: "/original", viewport: desktop },
];

async function open(browser, url, viewport, phone) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: url === "/original" ? 3 : 2, isMobile: phone, hasTouch: phone, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  await page.goto(BASE + url, { waitUntil: "networkidle" });
  if (url !== "/") await page.addStyleTag({ content: ".demo-bar{display:none!important}" });
  // Scroll through once so lazy photos load and sections reveal.
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(1200);
  return page;
}

async function crop(browser, s) {
  const page = await open(browser, s.url, s.modal ? { width: 1400, height: 788 } : { width: 1280, height: s.height || 900 });
  const [width, height] = s.clip;
  let clip = { x: 0, y: 0, width, height };
  if (s.modal) {
    await page.getByRole("button", { name: "Reserve a Table" }).first().click();
    await page.locator("dialog fieldset button:enabled").nth(3).click();
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector("dialog > div").scrollTo(0, 0));
  } else {
    // Keep the sticky header out of crops further down the page.
    if (s.at !== "header") await page.addStyleTag({ content: "header{position:static!important}" });
    const box = await page.locator(s.at).first().boundingBox();
    clip = s.center
      ? { x: box.x + box.width / 2 - width / 2, y: box.y + box.height / 2 - height / 2, width, height }
      : { x: Math.max(0, box.x) + (s.dx || 0), y: box.y + (s.dy || 0), width, height };
  }
  const shot = await page.screenshot({ clip, fullPage: !s.modal });
  await sharp(shot).resize({ width: s.url === "/original" ? 1200 : 1920, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(COMPARE, `${s.out}.jpg`));
  await page.context().close();
}

async function doc(browser, s) {
  const page = await open(browser, s.url, s.viewport, s.phone);
  const shot = await page.screenshot();
  await sharp(shot).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(DOCS, `${s.out}.jpg`));
  await page.context().close();
}

(async () => {
  const browser = await chromium.launch();
  const jobs = process.argv[2] === "docs" ? docs.map((s) => () => doc(browser, s)) : crops.map((s) => () => crop(browser, s));
  while (jobs.length) await Promise.all(jobs.splice(0, 4).map((run) => run()));
  await browser.close();
})();
