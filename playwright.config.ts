import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: false,
  use: {
    ...devices["Pixel 5"],
    baseURL: "http://localhost:3000",
    locale: "nl-NL",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
    env: { AI_PROVIDER: "mock", ADMIN_EMAILS: "admin-e2e@example.com" },
  },
});
