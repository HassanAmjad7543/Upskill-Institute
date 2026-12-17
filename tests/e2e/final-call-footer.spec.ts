import { expect, test } from "@playwright/test";

test("advisor chat reaches the thank-you step and the footer comes in", async ({ page, context }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.locator("#talk-to-advisor").scrollIntoViewIfNeeded();

  await page.getByRole("button", { name: "Barista and Specialty Coffee" }).click();
  await page.getByRole("button", { name: /Weekend/ }).click();
  await page.getByLabel("Full name").fill("Aisha Khan");
  await page.getByLabel("WhatsApp number").fill("+971 50 123 4567");
  await page.getByRole("checkbox").check();
  const popup = context.waitForEvent("page");
  await page.getByRole("button", { name: "Send my enquiry" }).click();
  const wa = await popup;
  expect(wa.url()).toContain("971545233740");
  await wa.close();
  await expect(page.locator('[data-step="4"]')).toContainText("Thanks, Aisha!");

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("#contact")).toHaveClass(/is-live/);
  const size = await page.locator("[data-fit]").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(size).toBeGreaterThan(40);
  expect(errors).toEqual([]);
});
