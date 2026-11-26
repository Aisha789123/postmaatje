import { execSync } from "node:child_process";
import { expect, type Page } from "@playwright/test";
import { testEnv } from "./test-env";

export const password = "geheim1234";
export const adminEmail = "admin-e2e@example.com";
const mailpit = "http://localhost:8025/api/v1";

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

// Logs in through the e-mail link, which also confirms the address. The mail is read from
// Mailpit (docker-compose) and removed afterwards.
export async function loginWithLink(page: Page, email: string) {
  // Mails from earlier runs hold links that no longer work after the test database was reset.
  await page.request.delete(`${mailpit}/search?query=${encodeURIComponent(`to:"${email}"`)}`);
  await page.goto("/login");
  await page.locator("#link-email").fill(email);
  await page.getByRole("button", { name: "Stuur mij een link" }).click();
  await expect(page.getByText("Kijk in je e-mail")).toBeVisible({ timeout: 30_000 });

  let id: string | undefined;
  await expect
    .poll(async () => {
      const search = await page.request.get(
        `${mailpit}/search?query=${encodeURIComponent(`to:"${email}"`)}`,
      );
      id = (await search.json()).messages?.[0]?.ID;
      return id;
    })
    .toBeTruthy();
  const message = await (await page.request.get(`${mailpit}/message/${id}`)).json();
  await page.request.delete(`${mailpit}/messages`, { data: { IDs: [id] } });

  const link = (message.Text as string).match(/http\S+callback\/nodemailer\S+/)![0];
  await page.goto(link);
  await expect(page).toHaveURL(/\/letters$/);
}

export async function loginAsAdmin(page: Page) {
  await loginWithLink(page, adminEmail);
}

// Runs SQL on the test database, for situations a test cannot wait for (such as 30 minutes).
export function sql(statement: string) {
  execSync("npx prisma db execute --stdin", {
    env: { ...process.env, ...testEnv },
    input: statement,
    stdio: ["pipe", "ignore", "inherit"],
  });
}
