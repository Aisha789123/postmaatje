import { expect, test } from "@playwright/test";

test("changes e-mail and password, and downloads all data", async ({ page }) => {
  const email = `settings-${Date.now()}@example.com`;
  await page.goto("/register");
  await page.getByLabel("E-mailadres").fill(email);
  await page.getByLabel("Wachtwoord").fill("geheim1234");
  await page.getByRole("button", { name: "Account maken" }).click();
  await expect(page).toHaveURL(/\/letters$/);

  await page.goto("/account");
  await expect(page.getByLabel("Bewaar de foto's en bestanden van mijn brieven")).not.toBeChecked();

  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download mijn gegevens" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("postmaatje-gegevens.json");
  const data = JSON.parse(
    await (await file.createReadStream()).toArray().then((c) => Buffer.concat(c).toString()),
  );
  expect(data.email).toBe(email);
  expect(data).not.toHaveProperty("passwordHash");

  const emailForm = page.locator("form", { hasText: "E-mailadres wijzigen" });
  await emailForm.getByLabel("Nieuw e-mailadres").fill(`new-${email}`);
  await emailForm.getByLabel("Huidig wachtwoord").fill("verkeerd123");
  await emailForm.getByRole("button", { name: "Wijzigen" }).click();
  await expect(emailForm.getByRole("alert")).toHaveText("Je huidige wachtwoord klopt niet.");
  await emailForm.getByLabel("Huidig wachtwoord").fill("geheim1234");
  await emailForm.getByRole("button", { name: "Wijzigen" }).click();
  await expect(emailForm.getByRole("status")).toHaveText("Je e-mailadres is gewijzigd.");

  const passwordForm = page.locator("form", { hasText: "Wachtwoord wijzigen" });
  await passwordForm.getByLabel("Huidig wachtwoord").fill("geheim1234");
  await passwordForm.getByLabel("Nieuw wachtwoord").fill("nieuwgeheim99");
  await passwordForm.getByRole("button", { name: "Wijzigen" }).click();
  await expect(passwordForm.getByRole("status")).toHaveText("Je wachtwoord is gewijzigd.");

  await page.getByRole("button", { name: /Accountmenu/ }).click();
  await page.getByRole("banner").getByRole("button", { name: "Uitloggen" }).click();
  await expect(page).toHaveURL("/");
  await page.goto("/login");
  await page.locator("#login-email").fill(`new-${email}`);
  await page.locator("#login-password").fill("nieuwgeheim99");
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/letters$/);
});
