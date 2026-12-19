import { expect, test } from "@playwright/test";

// Loading screen (canvas A2): plays once per tab session, CSS only, then gets out of the way.
test("first visit plays the loader, hides it after ~4s and holds the hero until then", async ({ page }) => {
  await page.goto("/");
  const loader = page.locator(".ldr");
  await expect(loader).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.dataset.loader)).toBe("run");
  // The hero heading waits for the sweep (--intro), so it is still hidden while the logo plates up.
  const firstLetter = page.locator("#hero-title [style*='--i']").first();
  expect(await firstLetter.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
  await expect(loader).toBeHidden({ timeout: 6000 });
  await expect
    .poll(() => firstLetter.evaluate((el) => getComputedStyle(el).opacity), { timeout: 4000 })
    .toBe("1");
});

test("same session: reloading skips the loader", async ({ page }) => {
  await page.goto("/");
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.dataset.loader)).toBe("skip");
  await expect(page.locator(".ldr")).toBeHidden();
});

test("reduced motion: no loader", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".ldr")).toBeHidden();
  await context.close();
});
