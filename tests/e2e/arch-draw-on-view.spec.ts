import { expect, test, type Page } from "@playwright/test";

const drawState = (page: Page) =>
  page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => (a.effect as KeyframeEffect | null)?.target?.closest("#arch-band"))
      .map((a) => a.playState),
  );

// Regression: the band sits below the first screen on phones and on 1440x900 desktops, and it used to
// finish drawing before the visitor scrolled to it. It now waits until it is on screen, then draws.
for (const viewport of [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
]) {
  test(`${viewport.width}x${viewport.height}: the band waits below the fold, then draws`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.waitForTimeout(3000);
    const before = await drawState(page);
    expect(before.length).toBeGreaterThan(0);
    for (const s of before) expect(s).toBe("paused");

    await page.locator("#arch-band").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 200));
    await expect.poll(async () => (await drawState(page)).every((s) => s !== "paused")).toBe(true);
  });
}

test("a screen tall enough to show the band at load draws it without waiting", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1500 });
  await page.goto("/");
  const now = await drawState(page);
  expect(now.length).toBeGreaterThan(0);
  for (const s of now) expect(s).not.toBe("paused");
});
