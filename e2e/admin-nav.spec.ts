import { expect, test } from "@playwright/test";
import { login, loginAsAdmin, register } from "./helpers";

test("admins see Beheer in the mobile bar and the account menu", async ({ page }) => {
  await loginAsAdmin(page);
  await page.goto("/upload");
  const bar = page.getByRole("navigation", { name: "Hoofdmenu" });
  await expect(bar.getByRole("link", { name: "Beheer" })).toBeVisible();
  await page.getByRole("button", { name: /Accountmenu/ }).click();
  await expect(page.getByRole("banner").getByRole("link", { name: "Beheer" })).toBeVisible();
});

test("inside the admin area it is clear where you are, with a way back", async ({ page }) => {
  await loginAsAdmin(page);
  await page.goto("/admin");
  await expect(page.getByRole("heading", { level: 1, name: "Beheer" })).toBeVisible();
  await expect(page.getByText("Proefversie")).toBeHidden();
  await page.getByRole("link", { name: "Terug naar de site" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByText("Proefversie")).toBeVisible();
});

test("people who are not admin never see Beheer", async ({ page }) => {
  const email = `gewoon-${Date.now()}@example.com`;
  await register(page, email);
  await login(page, email);
  await expect(page.getByRole("link", { name: "Beheer" })).toHaveCount(0);
  await page.getByRole("button", { name: /Accountmenu/ }).click();
  await expect(page.getByRole("link", { name: "Beheer" })).toHaveCount(0);
});

test.describe("on a computer", () => {
  test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

  test("admins have a Beheer link in the header", async ({ page }) => {
    await loginAsAdmin(page);
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Hoofdmenu" });
    await nav.getByRole("link", { name: "Beheer" }).click();
    await expect(page).toHaveURL("/admin");
    await expect(nav.getByRole("link", { name: "Beheer" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("banner").locator("span", { hasText: /^Beheer$/ })).toBeVisible();
  });
});
