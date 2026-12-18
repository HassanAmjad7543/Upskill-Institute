import { expect, test } from "@playwright/test";

test("the road draws itself on scroll and the icons load", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8 }));
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.locator("#how-it-works").scrollIntoViewIfNeeded();
  // Desktop and phones each have their own road; check the one on screen.
  const ink = page.locator("#how-it-works .road.ink").filter({ visible: true });
  const offsetAt = () => ink.evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset) || 0);
  await expect.poll(offsetAt, { timeout: 5000 }).toBeGreaterThan(0);
  const before = await offsetAt();
  await page.evaluate(() => {
    const s = document.getElementById("how-it-works")!;
    window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY + s.offsetHeight - window.innerHeight);
  });
  await expect.poll(offsetAt, { timeout: 5000 }).toBeLessThan(before);
  await expect(page.locator("#how-it-works .lot svg")).toHaveCount(4, { timeout: 10000 });
  expect(errors).toEqual([]);
});
