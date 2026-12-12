/**
 * Renders the reference comp (design/reference/fieldhouse.html) and the live Next.js clone (/clone),
 * then measures how closely they match with pixelmatch and writes the images used by /clone/compare.
 *
 * Usage (production server running on BASE_URL, default http://localhost:3000):
 *   npm i --no-save playwright pixelmatch@5 pngjs@7   (sharp ships with Next.js)
 *   node scripts/compare-clone.cjs
 */
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch");
const sharp = require(path.join(__dirname, "../node_modules/sharp"));

const ROOT = path.join(__dirname, "..");
const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = path.join(ROOT, "public/images/clone-compare");
const REF = "file://" + path.join(ROOT, "design/reference/fieldhouse.html");
const HIDE = ".demo-bar{display:none!important}";

const MODES = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: "mobile", viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];

async function shoot(browser, mode, url) {
  const { name, ...opts } = mode;
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: HIDE });
  // Load every lazy image, then return to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await page.waitForTimeout(300);
  const buf = await page.screenshot({ fullPage: true });
  await ctx.close();
  return PNG.sync.read(buf);
}

function crop(png, w, h) {
  const out = new PNG({ width: w, height: h });
  PNG.bitblt(png, out, 0, 0, w, h, 0, 0);
  return out;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const results = {};
  for (const mode of MODES) {
    const ref = await shoot(browser, mode, REF);
    const clone = await shoot(browser, mode, `${BASE}/clone`);
    const w = Math.min(ref.width, clone.width);
    const h = Math.min(ref.height, clone.height);
    const a = crop(ref, w, h);
    const b = crop(clone, w, h);
    const diff = new PNG({ width: w, height: h });
    const changed = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.1, alpha: 0.25, diffColor: [230, 30, 60] });
    const match = 100 * (1 - changed / (w * h));
    results[mode.name] = {
      match: Math.round(match * 100) / 100,
      refHeight: ref.height,
      cloneHeight: clone.height,
      width: w,
    };
    for (const [label, png] of [["reference", ref], ["clone", clone], ["diff", diff]]) {
      await sharp(PNG.sync.write(png), { limitInputPixels: false })
        .jpeg({ quality: label === "diff" ? 70 : 82, mozjpeg: true })
        .toFile(path.join(OUT, `${label}-${mode.name}.jpg`));
    }
    console.log(mode.name, results[mode.name]);
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2) + "\n");
})();
