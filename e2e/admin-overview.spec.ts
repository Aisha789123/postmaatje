import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers";

test("the overview has four totals and readable bar charts", async ({ page }) => {
  await loginAsAdmin(page);
  await page.goto("/admin");
  for (const label of ["Accounts", "Brieven", "Nieuwe accounts deze week", "Open berichten"]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  const chart = page.getByRole("img", { name: /Brieven per dag/ });
  await expect(chart).toBeVisible();
  await expect(chart).toHaveAccessibleName(/Totaal \d+/);
  await page.getByText("Toon als tabel").first().click();
  await expect(page.getByRole("rowheader").first()).toBeVisible();
  await expect(page.getByText(/Je ziet hier alleen totalen/)).toBeVisible();

  await page.goto("/admin/users");
  await expect(page.getByText(/Je ziet hier alleen totalen/)).toBeHidden();
});
