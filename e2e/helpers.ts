import { expect, type Page } from "@playwright/test";

export const password = "geheim1234";
export const adminEmail = "admin-e2e@example.com";

export async function register(page: Page, email: string) {
  await page.request.post("/api/register", { data: { email, password } });
}

export async function login(page: Page, email: string) {
  await page.goto("/login");
  await page.locator("#login-email").fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("main").getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/letters$/);
}

export async function loginAsAdmin(page: Page) {
  await register(page, adminEmail);
  await login(page, adminEmail);
}
