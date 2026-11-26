import { expect, test } from "@playwright/test";
import { loginWithLink } from "./helpers";

test("logs in with a link from the e-mail", async ({ page }) => {
  const email = `link-${Date.now()}@example.com`;
  await loginWithLink(page, email);
  await page.goto("/account");
  await expect(page.getByText(`Je bent ingelogd als ${email}.`)).toBeVisible();
});

test.describe("when the mail server cannot be reached", () => {
  test.use({ baseURL: "http://localhost:3101" });

  test("shows a clear message instead of an error page", async ({ page }) => {
    await page.goto("/login");
    await page.locator("#link-email").fill(`kapot-${Date.now()}@example.com`);
    await page.getByRole("button", { name: "Stuur mij een link" }).click();
    await expect(page.locator(".alert")).toHaveText(
      "Het versturen van de e-mail lukte niet. Probeer het later opnieuw.",
      { timeout: 30_000 },
    );
    await expect(page).toHaveURL(/\/login$/);
  });
});
