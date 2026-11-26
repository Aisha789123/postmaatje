import { expect, test } from "@playwright/test";

test("on a phone the bottom bar shows the main actions and the current page", async ({ page }) => {
  await page.goto("/upload");
  const bar = page.getByRole("navigation", { name: "Hoofdmenu" });
  await expect(bar).toBeVisible();
  await expect(bar.getByRole("link")).toHaveText(["Uitleggen", "Mijn brieven", "Inloggen"]);
  await expect(bar.getByRole("link", { name: "Uitleggen" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  await bar.getByRole("link", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/login/);
  await expect(bar.getByRole("link", { name: "Inloggen" })).toHaveAttribute("aria-current", "page");
});

test("nothing ends up behind the bottom bar", async ({ page }) => {
  await page.goto("/faq");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const bar = await page.getByRole("navigation", { name: "Hoofdmenu" }).boundingBox();
  const lastLink = await page.getByRole("contentinfo").getByRole("link").last().boundingBox();
  expect(lastLink!.y + lastLink!.height).toBeLessThanOrEqual(bar!.y);
});

test("the header stays at the top while scrolling", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 2000));
  const header = await page.getByRole("banner").boundingBox();
  expect(header!.y).toBe(0);
});

test.describe("on a computer", () => {
  test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

  test("the header marks the current page and there is no bottom bar", async ({ page }) => {
    await page.goto("/upload");
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Hoofdmenu" });
    await expect(nav.getByRole("link", { name: "Brief uitleggen" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(page.getByRole("navigation", { name: "Hoofdmenu" })).toHaveCount(1);
  });
});
