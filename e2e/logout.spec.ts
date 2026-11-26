import { expect, test, type Page } from "@playwright/test";

const password = "geheim1234";

async function loginWithLetter(page: Page) {
  const email = `logout-${Date.now()}@example.com`;
  await page.request.post("/api/register", { data: { email, password } });
  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/letters$/);

  await page.goto("/upload");
  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill("Geachte heer, u moet nog betalen.");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page).toHaveURL(/\/letters\/\w+/, { timeout: 30_000 });
  return { email, letterUrl: new URL(page.url()).pathname };
}

test("logging out ends the session everywhere", async ({ page }) => {
  const { email, letterUrl } = await loginWithLetter(page);
  const letterId = letterUrl.split("/").pop();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("inkomstenbelasting");
  const oldSession = (await page.context().cookies()).find((cookie) =>
    cookie.name.endsWith("authjs.session-token"),
  )!;

  await page.getByRole("button", { name: /Accountmenu/ }).click();
  await page.getByRole("banner").getByRole("link", { name: "Mijn account" }).click();
  await expect(page.getByText(email)).toBeVisible();
  await page.getByRole("button", { name: /Accountmenu/ }).click();
  await page.getByRole("banner").getByRole("button", { name: "Uitloggen" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("button", { name: /Accountmenu/ })).toBeHidden();
  await page.getByRole("button", { name: "Hoofdmenu" }).click();
  await expect(page.getByRole("banner").getByRole("link", { name: "Inloggen" })).toBeVisible();

  // Back goes to the letter, which now asks to log in instead of showing it.
  await page.goBack();
  await expect(page).toHaveURL(`/login?next=${encodeURIComponent(letterUrl)}`);
  await expect(page.getByText("inkomstenbelasting")).toBeHidden();
  await expect(page.getByText(email)).toBeHidden();

  for (const path of ["/letters", letterUrl, "/account", "/admin"]) {
    await page.goto(path);
    await expect(page).toHaveURL(`/login?next=${encodeURIComponent(path)}`);
  }

  for (const path of [
    "/api/letters",
    `/api/letters/${letterId}`,
    `/api/letters/${letterId}/calendar`,
    "/api/deadlines",
    "/api/account",
    "/api/account/export",
    "/api/admin/users",
  ]) {
    expect((await page.request.get(path)).status(), path).toBe(401);
  }

  // A copy of the old session cookie no longer works either: it ended on the server.
  await page.context().addCookies([oldSession]);
  expect((await page.request.get("/api/letters")).status()).toBe(401);
  await page.goto("/letters");
  await expect(page).toHaveURL(/\/login/);
});

test("after logging in again the requested page opens", async ({ page }) => {
  const { email, letterUrl } = await loginWithLetter(page);
  await page.goto("/account");
  await page.getByRole("main").getByRole("button", { name: "Uitloggen" }).click();
  await expect(page).toHaveURL("/");

  await page.goto(letterUrl);
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(letterUrl);
});

test("protected pages are never cached", async ({ page }) => {
  await loginWithLetter(page);
  for (const path of ["/letters", "/account", "/api/letters"]) {
    const response = await page.request.get(path);
    expect(response.headers()["cache-control"], path).toContain("no-store");
  }
});
