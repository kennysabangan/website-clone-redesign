/**
 * Captures every route and interactive state for docs/SCREEN_MAP.md and checks each one.
 *
 * Usage (production server running on BASE_URL, default http://localhost:3000):
 *   npm i --no-save playwright
 *   node scripts/screen-map.cjs              all states, written to docs/screen-map/
 *   node scripts/screen-map.cjs redesign     only states whose name contains "redesign"
 *
 * Every state is saved twice per viewport: <state>-<viewport>.jpg (above the fold, or the
 * scroll position of that state) and <state>-<viewport>-full.jpg (whole page).
 * Exits with 1 if any check fails.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require(path.join(__dirname, "../node_modules/sharp"));

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = process.env.OUT_DIR || path.join(__dirname, "../docs/screen-map");
const only = process.argv[2];

const VIEWPORTS = {
  desktop: { viewport: { width: 1280, height: 800 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

const button = (page, name, exact = true) => page.getByRole("button", { name, exact });
const show = (page, selector) =>
  page.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: "instant", block: "start" }), selector);

const frame = (mode, at) => async (page) => {
  await button(page, mode).click();
  await page.waitForTimeout(1800);
  const slider = page.getByRole("slider");
  if (at === 50) return;
  // Dragged with the pointer, as a visitor would.
  const handle = await slider.boundingBox();
  const y = handle.y + handle.height / 2;
  await page.mouse.move(handle.x + handle.width / 2, y);
  await page.mouse.down();
  await page.mouse.move(at === 0 ? 1 : page.viewportSize().width - 1, y, { steps: 12 });
  await page.mouse.up();
  const now = Number(await slider.getAttribute("aria-valuenow"));
  if (Math.abs(now - at) > 1) throw new Error(`slider stopped at ${now}, expected ${at}`);
};
const walk = (name) => async (page) => {
  await show(page, "#walkthrough");
  await page.locator("#walkthrough iframe").waitFor();
  await page.waitForTimeout(1200);
  await button(page, name).click();
  await page.waitForTimeout(1500);
};
const tab = (name) => async (page) => {
  await show(page, "#menu");
  await page.getByRole("tab", { name }).click();
};
const field = (name) => (page) => button(page, name, false).first().click();
const reserve = (page) => button(page, "Reserve a Table").first().click();
const pickSlot = async (page) => {
  await reserve(page);
  await page.locator("dialog fieldset button:enabled").nth(2).click();
  await page.waitForTimeout(300);
  await page.locator("dialog > div").evaluate((el) => el.scrollTo(0, el.scrollHeight));
};
const inquire = async (page) => {
  await show(page, "#events");
  await button(page, "Inquire").click();
};
const viewer = (...names) => async (page) => {
  for (const n of names) await button(page, n).click();
  await page.getByRole("region", { name: "Comparison viewer" }).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
};

const STATES = [
  { name: "home", url: "/" },
  { name: "home-loading", url: "/", js: false },
  ...["Desktop", "Phone"].flatMap((m) =>
    [0, 50, 100].map((at) => ({ name: `home-${m.toLowerCase()}-frame-${at}`, url: "/", go: frame(m, at) })),
  ),
  ...[
    ["land", "They land on the page"],
    ["reserve", "They book a table"],
    ["menu", "They read the menu"],
    ["events", "They plan a party"],
    ["visit", "They find the door"],
  ].map(([id, title]) => ({ name: `home-walkthrough-${id}`, url: "/", go: walk(title) })),
  { name: "original", url: "/original" },
  { name: "redesign", url: "/redesign" },
  { name: "redesign-mobile-nav", url: "/redesign", on: "mobile", go: (p) => button(p, "Open menu").click() },
  { name: "redesign-sticky-reserve", url: "/redesign", on: "mobile", go: (p) => show(p, "#about") },
  { name: "redesign-party", url: "/redesign", go: field("Party size") },
  { name: "redesign-calendar", url: "/redesign", go: field("Date") },
  { name: "redesign-calendar-next", url: "/redesign", go: async (p) => { await field("Date")(p); await p.waitForTimeout(400); await button(p, "Next month").click({ force: true }); } },
  { name: "redesign-time", url: "/redesign", go: field("Time") },
  ...["Antipasti", "Pasta", "Secondi", "Dolci", "Wine"].map((t) => ({ name: `redesign-menu-${t.toLowerCase()}`, url: "/redesign", go: tab(t) })),
  { name: "redesign-reserve", url: "/redesign", go: reserve },
  { name: "redesign-reserve-details", url: "/redesign", go: pickSlot },
  {
    name: "redesign-reserve-error",
    url: "/redesign",
    go: async (p) => {
      await pickSlot(p);
      await button(p, "Confirm reservation").click();
      if (!(await p.locator("dialog input:invalid").count())) throw new Error("empty form was accepted");
    },
  },
  {
    name: "redesign-reserve-confirmed",
    url: "/redesign",
    go: async (p) => {
      await pickSlot(p);
      await p.getByLabel("Name").fill("Elena Marchetti");
      await p.getByLabel("Phone").fill("212 555 0172");
      await p.locator("dialog").getByLabel("Email").fill("elena@example.com");
      await button(p, "Confirm reservation").click();
      await p.getByText("Your table is booked").waitFor();
    },
  },
  { name: "redesign-inquiry", url: "/redesign", go: inquire },
  {
    name: "redesign-inquiry-sent",
    url: "/redesign",
    go: async (p) => {
      await inquire(p);
      await p.getByLabel("Name").fill("Elena Marchetti");
      await p.locator("dialog").getByLabel("Email").fill("elena@example.com");
      await p.getByLabel("Date").fill("2030-05-18");
      await p.getByLabel("Guests").fill("24");
      await button(p, "Send inquiry").click();
      await p.getByText("Thank you").waitFor();
    },
  },
  {
    name: "redesign-newsletter-sent",
    url: "/redesign",
    go: async (p) => {
      await show(p, "#visit");
      await p.getByLabel("Email address").fill("elena@example.com");
      await button(p, "Sign up").click();
      await p.getByText("on the list").waitFor();
    },
  },
  { name: "clone", url: "/clone" },
  { name: "clone-compare", url: "/clone/compare" },
  { name: "clone-compare-side-desktop", url: "/clone/compare", go: viewer("Desktop", "Side by side") },
  { name: "clone-compare-side-mobile", url: "/clone/compare", go: viewer("Phone", "Side by side") },
  { name: "clone-compare-swipe", url: "/clone/compare", go: viewer("Swipe") },
  { name: "clone-compare-diff", url: "/clone/compare", go: viewer("Differences") },
  { name: "not-found", url: "/no-such-page", status: 404 },
];

/** Runs in the page. Returns a list of problems. */
function inspect({ mobile, old }) {
  const problems = [];
  const root = document.documentElement;
  if (root.scrollWidth > window.innerWidth) problems.push(`horizontal scroll: ${root.scrollWidth} > ${window.innerWidth}`);
  for (const img of document.images) {
    if (img.getClientRects().length && img.naturalWidth === 0) problems.push(`broken image: ${img.currentSrc || img.src}`);
  }
  const visible = (el) => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && el.getClientRects().length > 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const small = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || !el || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName) || !visible(el)) continue;
    if (parseFloat(getComputedStyle(el).fontSize) < 11) small.add(walker.currentNode.data.trim().slice(0, 40));
  }
  if (small.size) problems.push(`text under 11px: ${[...small].join(" | ")}`);
  for (const el of document.querySelectorAll("header *")) {
    const r = el.getBoundingClientRect();
    if (visible(el) && r.width && (r.left < -1 || r.right > window.innerWidth + 1)) problems.push(`clipped in header: ${el.tagName} ${el.textContent.trim().slice(0, 30)}`);
  }
  if (mobile && !old) {
    for (const el of document.querySelectorAll("a[href], button, select, input, [role=slider]")) {
      if (!visible(el) || el.disabled || el.closest("[inert]") || el.closest("label")) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 43.5 || r.width < 43.5) problems.push(`tap target ${Math.round(r.width)}x${Math.round(r.height)}: ${(el.getAttribute("aria-label") || el.textContent).trim().slice(0, 30)}`);
    }
  }
  return problems;
}

/**
 * Chromium sometimes narrows the window for a moment during a full-page shot, which
 * catches the comparison frame on "/" while it grows back. Takes the shot again when that
 * happens. Other pages have nothing that animates its width.
 */
async function fullPage(page, animated) {
  if (!animated) return page.screenshot({ fullPage: true });
  await page.evaluate(() => {
    const width = window.innerWidth;
    window.addEventListener("resize", () => (window.resized ||= window.innerWidth !== width));
  });
  for (let i = 0; i < 15; i++) {
    await page.evaluate(() => (window.resized = false));
    const shot = await page.screenshot({ fullPage: true });
    await page.waitForTimeout(400);
    if (!(await page.evaluate(() => window.resized))) return shot;
  }
  throw new Error("window kept resizing during the full-page shot");
}

async function capture(browser, state, size) {
  const label = `${state.name}-${size}`;
  const problems = [];
  const context = await browser.newContext({ ...VIEWPORTS[size], javaScriptEnabled: state.js !== false });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on("console", (m) => {
    if (!["error", "warning"].includes(m.type())) return;
    if (state.status === 404 && m.text().includes("404")) return;
    problems.push(`console ${m.type()}: ${m.text().slice(0, 200)}`);
  });
  page.on("pageerror", (e) => problems.push(`page error: ${e.message}`));
  page.on("requestfailed", (r) => {
    if (state.js === false && r.resourceType() === "script") return;
    // Next.js cancels its own prefetches; anything else that fails is a real problem.
    if (r.failure()?.errorText !== "net::ERR_ABORTED") problems.push(`failed request: ${r.url()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && !(state.status === r.status() && r.url().endsWith(state.url))) problems.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  try {
    const response = await page.goto(BASE + state.url, { waitUntil: "load" });
    if (response.status() !== (state.status || 200)) problems.push(`status ${response.status()}`);
    if (state.js !== false) {
      // Visit every image so lazy photos load before the full-page capture.
      await page.evaluate(async () => {
        await new Promise((r) => setTimeout(r, 400));
        for (const img of document.images) {
          if (img.complete || !img.getClientRects().length) continue;
          img.scrollIntoView({ behavior: "instant", block: "center" });
          await new Promise((r) => {
            img.addEventListener("load", r, { once: true });
            img.addEventListener("error", r, { once: true });
            setTimeout(r, 8000);
          });
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      if (state.url === "/") {
        // The phone tour loads its live page only once it is near the screen.
        await show(page, "#walkthrough");
        await page.locator("#walkthrough iframe").waitFor();
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        // The live pages have loaded and the handle has finished its opening nudge.
        await page.waitForFunction(() => [...document.querySelectorAll("iframe")].every((f) => f.contentDocument?.readyState === "complete"));
        await page.waitForTimeout(3000);
      }
    }
    if (state.go) await state.go(page);
    // Images swapped in by the action, on or near the screen. Later ones stay lazy.
    await page.waitForFunction(() =>
      [...document.images].every((i) => i.complete || i.loading === "lazy" || !i.getClientRects().length),
    );
    await page.waitForTimeout(700);
    if (state.js !== false) problems.push(...(await page.evaluate(inspect, { mobile: size === "mobile", old: state.url === "/original" })));
    const save = (shot, name, quality) => sharp(shot).jpeg({ quality, mozjpeg: true }).toFile(path.join(OUT, `${name}.jpg`));
    await save(await page.screenshot(), label, 80);
    await save(await fullPage(page, state.url === "/" && state.js !== false), `${label}-full`, 62);
  } catch (e) {
    problems.push(`could not capture: ${e.message.split("\n")[0]}`);
  }
  await context.close();
  return { label, problems };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const jobs = STATES.filter((s) => !only || s.name.includes(only)).flatMap((s) =>
    Object.keys(VIEWPORTS).filter((v) => !s.on || s.on === v).map((v) => [s, v]),
  );
  const results = [];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let job; (job = jobs.shift()); ) results.push(await capture(browser, ...job));
    }),
  );
  await browser.close();
  const failed = results.filter((r) => r.problems.length).sort((a, b) => a.label.localeCompare(b.label));
  for (const f of failed) console.log(`FAIL ${f.label}\n  ${[...new Set(f.problems)].join("\n  ")}`);
  console.log(`${results.length} captures, ${results.length - failed.length} passed, ${results.length * 2} screenshots`);
  process.exitCode = failed.length ? 1 : 0;
})();
