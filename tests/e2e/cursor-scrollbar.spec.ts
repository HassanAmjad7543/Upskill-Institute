import { expect, test } from "@playwright/test";

// Headless Chromium hides scrollbars by default; show them so their width can be measured.
test.use({
  launchOptions: {
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
    ignoreDefaultArgs: ["--hide-scrollbars"],
  },
});

test.describe("desktop (fine pointer)", () => {
  test.skip(({ isMobile }) => isMobile, "custom cursor and scrollbar are for mouse pointers only");

  test("piping bag cursor, and the cream swirl over links and buttons", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).toContain("piping.svg");
    for (const sel of ["a", "button", "#stories .sto-card"]) {
      expect(
        await page
          .locator(sel)
          .first()
          .evaluate((el) => getComputedStyle(el).cursor),
        sel,
      ).toContain("piping-swirl.svg");
    }
  });

  test("slim burgundy scrollbar: the browser's own bar, 8px wide", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth)).toBe(8);
    await expect(page.locator("[data-thermo]")).toHaveCount(0);
    // Scrolling boxes inside sections (like the advisor chat) get the same 8px bar.
    const inner = await page.locator(".fca-thread").evaluate((el: HTMLElement) => {
      el.style.cssText += ";overflow-y:scroll;max-height:40px";
      const s = getComputedStyle(el);
      return el.offsetWidth - el.clientWidth - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth);
    });
    expect(inner).toBe(8);
  });
});

test("phones keep the normal cursor and scrollbar", async ({ browser }) => {
  const context = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toContain("piping");
  await context.close();
});
