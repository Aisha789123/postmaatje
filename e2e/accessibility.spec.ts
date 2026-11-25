import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of ["/", "/upload", "/login", "/register", "/letters", "/privacy", "/about"]) {
  test(`${path} has no WCAG AA problems`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(violations).toEqual([]);
  });
}

test("the result page has no WCAG AA problems", async ({ page }) => {
  await page.goto("/upload");
  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill("Brief");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(violations).toEqual([]);
});
