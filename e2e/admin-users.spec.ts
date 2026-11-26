import { expect, test } from "@playwright/test";
import { loginAsAdmin, register } from "./helpers";

test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

test("searches, filters, sorts and pages through users", async ({ page }) => {
  const run = Date.now();
  for (let index = 0; index < 26; index++) {
    await register(page, `lijst-${run}-${String(index).padStart(2, "0")}@example.com`);
  }
  await loginAsAdmin(page);

  await page.goto("/admin/users");
  const table = page.getByRole("table");
  await page.getByLabel("Zoek op e-mail").fill(`lijst-${run}`);
  await page.getByRole("button", { name: "Zoeken" }).click();
  await expect(page.getByText("26 gebruikers")).toBeVisible();
  await expect(table.locator("tbody tr")).toHaveCount(25);
  await expect(page.getByText("Pagina 1 van 2")).toBeVisible();

  await page.getByRole("link", { name: "Volgende" }).click();
  await expect(table.locator("tbody tr")).toHaveCount(1);

  await page.getByRole("link", { name: /Sorteer op E-mail/ }).click();
  await expect(table.locator("tbody tr").first()).toContainText(`lijst-${run}-00@example.com`);
  await expect(page.getByRole("columnheader", { name: /E-mail/ })).toHaveAttribute(
    "aria-sort",
    "ascending",
  );
  await page.getByRole("link", { name: /Sorteer op E-mail/ }).click();
  await expect(table.locator("tbody tr").first()).toContainText(`lijst-${run}-25@example.com`);

  const first = `lijst-${run}-25@example.com`;
  await page
    .getByRole("button", { name: `Acties voor ${first}` })
    .filter({ visible: true })
    .click();
  await page.getByRole("button", { name: "Blokkeren" }).click();
  await expect(table.locator("tbody tr").first()).toContainText("Geblokkeerd");

  await page.getByLabel("Status").selectOption("blocked");
  await page.getByRole("button", { name: "Zoeken" }).click();
  await expect(page.getByText("1 gebruikers")).toBeVisible();
  await page.getByLabel("Status").selectOption("active");
  await page.getByRole("button", { name: "Zoeken" }).click();
  await expect(page.getByText("25 gebruikers")).toBeVisible();
});
