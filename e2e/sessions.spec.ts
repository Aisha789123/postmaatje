import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { loginWithLink, password, register, sql } from "./helpers";

async function loginWithPassword(page: Page, email: string, remember: boolean) {
  await register(page, email);
  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  if (remember) await page.getByLabel("Ingelogd blijven op dit apparaat").check();
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/letters$/);
}

// Closing the browser throws away cookies without an end date.
async function reopenBrowser(context: BrowserContext) {
  const { cookies } = await context.storageState();
  const next = await context.browser()!.newContext({ locale: "nl-NL" });
  await next.addCookies(cookies.filter((cookie) => cookie.expires > 0));
  return next.newPage();
}

test("without staying logged in, closing the browser logs you out", async ({ page, context }) => {
  await loginWithPassword(page, `kort-${Date.now()}@example.com`, false);
  const reopened = await reopenBrowser(context);
  await reopened.goto("/letters");
  await expect(reopened).toHaveURL(/\/login\?next=/);
});

test("staying logged in survives closing the browser", async ({ page, context }) => {
  await expect(page.goto("/login")).resolves.toBeTruthy();
  await expect(page.getByText("Alleen op je eigen telefoon of computer.")).toBeVisible();
  await loginWithPassword(page, `lang-${Date.now()}@example.com`, true);
  const reopened = await reopenBrowser(context);
  await reopened.goto("/letters");
  await expect(reopened).toHaveURL(/\/letters$/);
});

test("30 minutes without activity logs you out on the server", async ({ page }) => {
  const email = `stil-${Date.now()}@example.com`;
  await loginWithPassword(page, email, false);
  sql(
    `UPDATE "LoginSession" SET "lastSeenAt" = now() - interval '31 minutes' WHERE "userId" = (SELECT id FROM "User" WHERE email = '${email}');`,
  );
  await page.goto("/letters");
  await expect(page).toHaveURL(/\/login\?next=/);
  expect((await page.request.get("/api/letters")).status()).toBe(401);
});

test("warns two minutes before and lets you stay logged in", async ({ page }) => {
  await page.clock.install();
  await loginWithPassword(page, `waarschuwing-${Date.now()}@example.com`, false);
  await page.goto("/account");
  // The countdown starts once the page is fully loaded.
  await page.waitForLoadState("networkidle");
  const warning = page.getByRole("alertdialog", { name: "Je wordt zo uitgelogd" });
  await page.clock.fastForward("27:00");
  await expect(warning).toBeHidden();
  await page.clock.fastForward("01:30");
  await expect(warning).toBeVisible();
  await warning.getByRole("button", { name: "Ingelogd blijven" }).click();
  await expect(warning).toBeHidden();
  await page.clock.fastForward("27:00");
  await expect(page).toHaveURL(/\/account$/);
});

test("admins never stay logged in, even with the box ticked", async ({ page, context }) => {
  const email = "admin-later-e2e@example.com";
  await loginWithLink(page, email);
  await page.goto("/account");
  const form = page.locator("form", { hasText: "Wachtwoord wijzigen" });
  await form.getByLabel("Nieuw wachtwoord").fill(password);
  await form.getByRole("button", { name: "Wijzigen" }).click();
  await expect(form.getByRole("status")).toBeVisible();
  await context.clearCookies();

  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByLabel("Ingelogd blijven op dit apparaat").check();
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/letters$/);
  const reopened = await reopenBrowser(context);
  await reopened.goto("/admin");
  await expect(reopened).toHaveURL(/\/login\?next=/);
});
