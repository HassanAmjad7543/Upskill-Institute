import { expect, test } from "@playwright/test";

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

  test("oven thermometer replaces the scrollbar, fills as you scroll and can be dragged", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    // The browser's own scrollbar takes no width.
    expect(await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth)).toBe(0);
    const bar = page.locator("[data-thermo]");
    await expect(bar).toBeVisible();
    const fill = () => bar.evaluate((el) => Number(getComputedStyle(el).getPropertyValue("--p")));
    expect(await fill()).toBeLessThan(0.02);

    await page.evaluate(() => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2));
    await expect.poll(fill).toBeGreaterThan(0.4);
    await expect.poll(fill).toBeLessThan(0.6);

    // Drag the tube to the bottom: the page follows.
    const box = (await bar.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height - 2, { steps: 5 });
    await page.mouse.up();
    await expect
      .poll(() => page.evaluate(() => scrollY / (document.documentElement.scrollHeight - innerHeight)))
      .toBeGreaterThan(0.9);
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
  await expect(page.locator("[data-thermo]")).toBeHidden();
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toContain("piping");
  await context.close();
});
