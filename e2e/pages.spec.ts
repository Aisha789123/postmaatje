import { expect, test } from "@playwright/test";

test("sends a message from the organisations page", async ({ page }) => {
  await page.goto("/organizations");
  await page.getByLabel("Je naam").fill("Test Persoon");
  await page.getByLabel("Je e-mailadres").fill("test@example.com");
  await page.getByLabel("Naam van je organisatie").fill("Bibliotheek Test");
  await page.getByLabel("Je bericht").fill("We willen graag meer weten.");
  await page.getByRole("button", { name: "Verstuur" }).click();
  await expect(page.getByRole("status")).toContainText("Dank je wel");
});

test("links every information page from the footer", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const [name, heading] of [
    ["Voor organisaties", "Voor organisaties"],
    ["Veelgestelde vragen", "Veelgestelde vragen"],
    ["Contact", "Contact"],
    ["Voorwaarden", "Voorwaarden"],
    ["Toegankelijkheid", "Toegankelijkheid"],
  ]) {
    await footer.getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
  await expect(footer.getByText("Dit is uitleg, geen juridisch advies.")).toBeVisible();
});

test("shows an example and questions on the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Zo ziet een uitleg eruit" })).toBeVisible();
  await page.getByText("Wat kost PostMaatje?").click();
  await expect(page.getByText("PostMaatje is gratis te gebruiken.")).toBeVisible();
});
