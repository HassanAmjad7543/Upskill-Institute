import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile faq stacks the heading beside the sleepy hat", async ({ page }) => {
  await page.goto("/");
  const sec = page.locator("#faq");
  await sec.scrollIntoViewIfNeeded();
  // Let the hat finish sliding in from the left before measuring.
  await page.waitForTimeout(1500);
  const title = await sec.locator(".fqs-title").boundingBox();
  const hat = await sec.locator(".fqs-ill").boundingBox();
  // Three lines: "Things / you / might ask."
  expect(Math.round(title!.height / (44 * 0.92))).toBe(3);
  expect(hat!.x).toBeGreaterThan(title!.x + title!.width - 1);
  expect(hat!.width).toBeLessThanOrEqual(133);
  // The hat sits beside the heading, not under it.
  expect(hat!.y).toBeLessThan(title!.y + title!.height);

  const q = await sec.locator(".fqs-item.open .fqs-q").boundingBox();
  const a = await sec.locator(".fqs-item.open .fqs-a p").boundingBox();
  expect(a!.x).toBeGreaterThan(q!.x + 20);
  expect(a!.x + a!.width).toBeLessThanOrEqual(371);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("mobile stories fade the side cards and show the swipe hint", async ({ page }) => {
  await page.goto("/");
  const scope = page.locator("#stories .sto-scope");
  await scope.scrollIntoViewIfNeeded();
  expect(Math.round((await scope.boundingBox())!.height)).toBe(500);
  await expect(page.locator("#stories .sto-hint")).toBeVisible();
  const side = page.locator("#stories .sto-card:not(.is-center)").first();
  await expect(side).toHaveCSS("opacity", "0.55");
  await expect(page.locator("#stories .sto-card.is-center")).toHaveCSS("opacity", "1");
});
