import { expect, test, type Page } from "@playwright/test";

// Every marked block, by section: the side it comes from is in data-reveal.
const BLOCKS: [string, string][] = [
  ["#courses .crs-all", "up"],
  ["#how-it-works .hiw-cta", "up"],
  ["#gallery .gal-btn", "fade"],
  ["#stories .sto-link", "up"],
  ["#stories .sto-stage", "left"],
  ["#stories .sto-nav", "up"],
  ["#faq .fqs-ill", "left"],
  ["#faq .fqs-item", "up"],
  ["#talk-to-advisor .fc-wa", "left"],
  ["#talk-to-advisor .fca-note", "fade"],
  ["#talk-to-advisor .fca-wrap", "right"],
  ["#contact .ftdf-cta", "right"],
  ["#contact nav[aria-label='Pages']", "down"],
  ["#contact nav[aria-label='Follow']", "down"],
  ["#contact .ftd-top-row > div:last-child", "left"],
  ["#contact .ftd-bot", "up"],
];

// Headings that rise letter by letter (GSAP SplitText) when they scroll into view.
const HEADINGS = ["#crs-title", "#hiw-title", "#gal-title", "#sto-title", "#fqs-title", "#fca-title"];

async function scrollThrough(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= h; y += 400) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(60);
  }
}

test("marked blocks wait below the fold, then come in from their side", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(1500);
  for (const [sel, from] of BLOCKS) {
    await expect(page.locator(sel).first(), sel).toHaveAttribute("data-reveal", from);
  }
  // Still hidden while far below the screen.
  await expect(page.locator("#contact .ftd-bot")).toHaveCSS("opacity", "0");
  await scrollThrough(page);
  for (const [sel] of BLOCKS) await expect(page.locator(sel).first(), sel).toHaveAttribute("data-shown", "");
  // SplitText keeps the whole line for screen readers and wraps each letter in its own div.
  for (const id of HEADINGS) {
    await expect(page.locator(id), id).toHaveAttribute("aria-label", /\w/);
    expect(await page.locator(`${id} div`).count(), id).toBeGreaterThan(5);
  }
});

test("hero sub text, buttons and badge animate with no JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const names = await page.evaluate(() =>
    document
      .getAnimations()
      .map((a) => (a.effect as KeyframeEffect | null)?.target as Element | null)
      .filter((t) => t?.closest("#top") && !t.closest("#hero-title"))
      .map((t) => t!.className),
  );
  expect(names.some((n) => String(n).includes("wd"))).toBe(true);
  expect(names.some((n) => String(n).includes("ctas"))).toBe(true);
  expect(names.some((n) => String(n).includes("playBadge"))).toBe(true);
  await context.close();
});

test("reduced motion: every marked block shows at once", async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await page.waitForTimeout(1000);
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1")
        .length,
  );
  expect(hidden).toBe(0);
  await context.close();
});
