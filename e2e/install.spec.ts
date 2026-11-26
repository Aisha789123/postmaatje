import { devices, expect, test } from "@playwright/test";

test.describe("on an iPhone", () => {
  const { defaultBrowserType: _webkit, ...iphone } = devices["iPhone 13"];
  test.use(iphone);

  test("offers adding to the home screen until it is closed", async ({ page }) => {
    await page.goto("/");
    const prompt = page.getByRole("dialog", { name: "Installeren" });
    await expect(prompt).toContainText("Zet op beginscherm");
    await prompt.getByRole("button", { name: "Sluiten" }).click();
    await expect(prompt).toBeHidden();
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(prompt).toBeHidden();
  });
});

test.describe("on a computer", () => {
  test.use({ viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false });

  test("does not offer it", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
