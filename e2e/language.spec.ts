import { expect, test } from "@playwright/test";

test.describe("with a Turkish browser", () => {
  test.use({ locale: "tr-TR" });

  test("offers Turkish once, in Turkish, and remembers yes", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    const offer = page.getByText("Bu web sitesini Türkçe görmek ister misiniz?");
    await expect(offer).toBeVisible();
    await page.getByRole("button", { name: "Evet" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await expect(offer).toBeHidden();
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Bir mektubu anlamadınız mı? Biz açıklıyoruz.",
    );
    await expect(offer).toBeHidden();
  });

  test("stays Dutch after no", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Hayır" }).click();
    await expect(page.getByText("Bu web sitesini Türkçe görmek ister misiniz?")).toBeHidden();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.getByRole("button", { name: "Hayır" })).toBeHidden();
  });
});

test.describe("with a Dutch browser", () => {
  test.use({ locale: "nl-NL" });

  test("does not offer another language", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ja" })).toBeHidden();
  });
});
