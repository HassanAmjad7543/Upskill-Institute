import { expect, test } from "@playwright/test";

// Link previews (WhatsApp, Facebook, LinkedIn, X) read these tags; the image is canvas "OG image" B.
test("homepage has Open Graph and Twitter tags with a 1200x630 image", async ({ page, request }) => {
  await page.goto("/");
  const meta = (key: string) =>
    page.locator(`meta[property="${key}"], meta[name="${key}"]`).first().getAttribute("content");

  expect(await meta("og:title")).toContain("Upskill Star Institute");
  expect(await meta("og:description")).toBeTruthy();
  expect(await meta("og:image:width")).toBe("1200");
  expect(await meta("og:image:height")).toBe("630");
  expect(await meta("og:image:alt")).toContain("Upskill Star Institute");
  expect(await meta("twitter:card")).toBe("summary_large_image");

  const src = (await meta("og:image"))!;
  const res = await request.get(new URL(src).pathname + new URL(src).search);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toBe("image/png");
});
