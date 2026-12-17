import { expect, test } from "@playwright/test";

const SECTION_IDS = [
  "top",
  "arch-band",
  "about",
  "courses",
  "how-it-works",
  "gallery",
  "stories",
  "faq",
  "talk-to-advisor",
  "contact",
];

test("homepage renders every section in order without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("kitchens work");

  const tops: number[] = [];
  for (const id of SECTION_IDS) {
    const el = page.locator(`#${id}`);
    await expect(el).toHaveCount(1);
    const box = await el.boundingBox();
    expect(box, `#${id} has a box`).not.toBeNull();
    tops.push(box!.y);
  }
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);
  expect(errors).toEqual([]);
});

test("no text shows a raw unicode escape", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText("\\u20");
});

test("reduced motion: tier none and the hero heading is visible at once", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "none");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await context.close();
});
