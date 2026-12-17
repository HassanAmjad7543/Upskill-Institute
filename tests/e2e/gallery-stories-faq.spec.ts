import { expect, test } from "@playwright/test";

test("gallery tunnel draws, stories move and the faq opens one answer", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");

  await page.locator("#gallery").scrollIntoViewIfNeeded();
  const canvas = page.locator("#gallery canvas");
  await expect.poll(async () => (await canvas.boundingBox())?.width ?? 0).toBeGreaterThan(200);

  await page.locator("#stories").scrollIntoViewIfNeeded();
  const centre = page.locator(".sto-card.is-center .sto-by");
  const before = await centre.textContent();
  await page.getByRole("button", { name: "Next story" }).click();
  await expect(centre).not.toHaveText(before ?? "");

  await page.locator("#faq").scrollIntoViewIfNeeded();
  const q = page.locator("#faq .fqs-q");
  await q.nth(1).click();
  await expect(q.nth(1)).toHaveAttribute("aria-expanded", "true");
  await expect(q.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#fqs-a1 p")).toBeVisible();

  expect(errors).toEqual([]);
});

test("gallery page filters photos", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Inside Upskill Star Institute.");
  const all = await page.locator(".gp-item").count();
  await page.getByRole("button", { name: "Pastry" }).click();
  const some = await page.locator(".gp-item").count();
  expect(some).toBeGreaterThan(0);
  expect(some).toBeLessThan(all);
  await page.getByRole("link", { name: /back to home/i }).click();
  await expect(page).toHaveURL(/\/$/);
});
