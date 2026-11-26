import { expect, test, type Page } from "@playwright/test";

const letterText = "Geachte heer Jansen, u heeft de aanslag nog niet betaald.";

async function switchLanguage(page: Page, from: RegExp, to: string) {
  await page.getByRole("button", { name: from }).click();
  await page.getByRole("button", { name: to }).click();
}

async function explainText(page: Page) {
  await page.goto("/upload");
  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill(letterText);
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
}

test("explains a pasted letter without an account", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: "Brief uitleggen" }).click();
  await expect(page).toHaveURL(/\/upload/);
  await explainText(page);

  await expect(page).toHaveURL(/\/result/, { timeout: 30_000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("inkomstenbelasting");
  await expect(page.getByText("Doe dit snel.")).toBeVisible();
  await expect(
    page.getByRole("main").getByText("Dit is uitleg, geen juridisch advies."),
  ).toBeVisible();

  await page.getByRole("checkbox").first().check();
  await expect(page.getByText("1 van 4 gedaan")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("checkbox").first()).toBeChecked();

  await expect(page.getByText("Betaal het bedrag uiterlijk")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Zet in agenda" }).click();
  expect((await download).suggestedFilename()).toBe("postmaatje.ics");

  await page.getByLabel("Uitleg in").selectOption("en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Reminder: income tax");
  await expect(page.getByRole("checkbox").first()).toBeChecked();
});

test("accepts a photo and shows the pages", async ({ page }) => {
  await page.goto("/upload");
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  );
  await page
    .getByText("Foto of PDF kiezen")
    .locator("input")
    .setInputFiles([
      { name: "a.png", mimeType: "image/png", buffer: png },
      { name: "b.png", mimeType: "image/png", buffer: png },
    ]);
  await expect(page.getByText("Pagina 2")).toBeVisible();
  await page.getByRole("button", { name: "Verwijder pagina 2" }).click();
  await expect(page.getByText("Pagina 2")).toBeHidden();

  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page).toHaveURL(/\/result/, { timeout: 30_000 });
});

test("asks for input before explaining", async ({ page }) => {
  await page.goto("/upload");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page.locator(".alert")).toHaveText("Voeg eerst een foto, PDF of tekst toe.");
});

test("switches the interface to Arabic, right to left", async ({ page }) => {
  await page.goto("/");
  await switchLanguage(page, /Taal:/, "العربية");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("لا تفهم رسالة؟ نحن نشرحها لك.");
});

test("keeps letters, deadlines and status with an account", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("E-mailadres").fill(`e2e-${Date.now()}@example.com`);
  await page.getByLabel("Wachtwoord").fill("geheim1234");
  await page.getByRole("button", { name: "Account maken" }).click();
  await expect(page).toHaveURL(/\/letters$/);

  await explainText(page);
  await expect(page).toHaveURL(/\/letters\/\w+/, { timeout: 30_000 });
  const saved = page.waitForResponse((response) => response.request().method() === "PATCH");
  await page.getByRole("checkbox").first().check();
  await expect(page.getByLabel("Status")).toHaveValue("IN_PROGRESS");
  expect((await saved).status()).toBe(204);

  await page.goto("/letters");
  await expect(page.getByRole("heading", { name: "Binnenkort" })).toBeVisible();
  await expect(page.getByText("Betalen voor").first()).toBeVisible();
  await expect(page.getByText("Bezig", { exact: true })).toBeVisible();

  await page.goto("/account");
  await page.getByRole("button", { name: "Verwijder alles" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Verwijder alles" }).click();
  await expect(page).toHaveURL("/");
  await page.goto("/letters");
  await expect(page.getByText("Log in om je brieven te zien.")).toBeVisible();
});

test("explains in the chosen language, also after switching the interface", async ({ page }) => {
  await page.goto("/upload");
  await switchLanguage(page, /Taal:/, "English");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Explain a letter");
  await switchLanguage(page, /Language:/, "Nederlands");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Brief uitleggen");
  await expect(page.getByLabel("In welke taal wil je de uitleg?")).toHaveValue("nl");

  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill(letterText);
  await page.getByLabel("In welke taal wil je de uitleg?").selectOption("tr");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Hatırlatma: 2025 gelir vergisi ödenmedi",
  );
  await expect(page.getByText("Hâlâ 312,00 € ödemeniz gerekiyor.")).toBeVisible();
});
