import { expect, test, type Page } from "@playwright/test";
import { login, loginAsAdmin, loginWithLink, password, register } from "./helpers";

// Text that only exists inside the explained letter. None of it may ever reach an admin.
const letterContent = [
  "inkomstenbelasting",
  "312,00",
  "NL12 BANK",
  "1234 5678 9012 3456",
  "Betaal het bedrag",
  "betalingsregeling",
  "dwangbevel",
  "Betalen voor",
];

async function createUserWithLetter(page: Page) {
  const email = `burger-${Date.now()}@example.com`;
  await page.request.post("/api/register", { data: { email, password } });
  await login(page, email);
  await page.goto("/upload");
  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill("Geachte heer, u moet nog betalen.");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page).toHaveURL(/\/letters\/\w+/, { timeout: 30_000 });
  const letterId = page.url().split("/").pop()!;
  await page.context().clearCookies();
  return { email, letterId };
}

test("hides /admin from people who are not admin", async ({ page }) => {
  const { email } = await createUserWithLetter(page);
  await login(page, email);
  expect((await page.goto("/admin"))?.status()).toBe(404);
  expect((await page.request.get("/api/admin/users")).status()).toBe(404);
  expect((await page.request.get("/api/admin/stats")).status()).toBe(404);
});

test("an admin never sees the content of letters", async ({ page }) => {
  const { letterId } = await createUserWithLetter(page);
  await loginAsAdmin(page);

  const seen: string[] = [];
  for (const path of ["/admin", "/admin/users", "/admin/messages", "/admin/log"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Beheer");
    seen.push(await page.locator("body").innerText());
  }
  for (const path of ["stats", "users", "messages", "log"]) {
    const response = await page.request.get(`/api/admin/${path}`);
    expect(response.status()).toBe(200);
    seen.push(await response.text());
  }
  for (const path of [`/api/letters/${letterId}`, `/api/letters/${letterId}/calendar`]) {
    expect((await page.request.get(path)).status()).toBe(404);
  }
  // The admin's own letters are theirs to see, but the other user's letter is not among them.
  expect(await (await page.request.get("/api/letters")).text()).not.toContain(letterId);

  for (const text of letterContent) {
    for (const body of seen) expect(body).not.toContain(text);
  }
});

test("an admin can block and delete a user, and every action is logged", async ({ page }) => {
  const { email } = await createUserWithLetter(page);
  await loginAsAdmin(page);

  await page.goto("/admin/users");
  const row = page.getByRole("listitem").filter({ hasText: email });
  await expect(row).toContainText("1 brieven");

  await row.getByRole("button", { name: `Acties voor ${email}` }).click();
  await page.getByRole("button", { name: "Blokkeren" }).click();
  await expect(row.getByText("Geblokkeerd")).toBeVisible();

  await page.goto("/admin/log");
  const blockedLine = page
    .getByRole("listitem")
    .filter({ hasText: "Gebruiker geblokkeerd" })
    .first();
  await expect(blockedLine).toContainText(email);

  await page.context().clearCookies();
  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "klopt niet" })).toBeVisible();

  await loginAsAdmin(page);
  await page.goto("/admin/users");
  await row.getByRole("button", { name: `Acties voor ${email}` }).click();
  await page.getByRole("button", { name: "Verwijderen" }).click();
  const dialog = page.getByRole("dialog");
  const confirm = dialog.getByRole("button", { name: "Verwijderen" });
  await expect(confirm).toBeDisabled();
  await dialog.getByLabel("Typ het e-mailadres om te bevestigen").fill("iemand@anders.nl");
  await expect(confirm).toBeDisabled();
  await dialog.getByLabel("Typ het e-mailadres om te bevestigen").fill(email);
  await confirm.click();
  await expect(row).toHaveCount(0);
  await page.goto("/admin/log");
  const deletedLine = page
    .getByRole("listitem")
    .filter({ hasText: "Gebruiker verwijderd" })
    .first();
  await expect(deletedLine).toContainText("b•••@example.com");
  await expect(deletedLine).not.toContainText(email);
});

test("a listed address only becomes admin after it is confirmed", async ({ page }) => {
  const email = "admin-later-e2e@example.com";
  await register(page, email);
  await login(page, email);
  expect((await page.goto("/admin"))?.status()).toBe(404);
  expect((await page.request.get("/api/admin/stats")).status()).toBe(404);

  await page.context().clearCookies();
  await loginWithLink(page, email);
  expect((await page.goto("/admin"))?.status()).toBe(200);

  // The password was set before the address was confirmed, so it no longer works.
  await page.context().clearCookies();
  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "klopt niet" })).toBeVisible();
});

test("an admin address used without confirming gets no rights", async ({ page }) => {
  const email = "admin-unconfirmed-e2e@example.com";
  await register(page, email);
  await login(page, email);
  expect((await page.goto("/admin"))?.status()).toBe(404);
});
