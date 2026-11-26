import { defineConfig, devices } from "@playwright/test";
import { testEnv } from "./e2e/test-env";

const port = 3100;
export const mailDownPort = 3101;

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: false,
  // One at a time: several tests log in as the same admin through e-mail links.
  workers: 1,
  globalSetup: "./e2e/global-setup.ts",
  use: {
    ...devices["Pixel 5"],
    baseURL: `http://localhost:${port}`,
    locale: "nl-NL",
  },
  // Always separate servers on the test database, never the development server. The second
  // one has no reachable mail server, to test what people see when sending mail fails.
  webServer: [
    {
      command: `npx next dev -p ${port}`,
      url: `http://localhost:${port}`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: { ...testEnv, NEXT_DIST_DIR: ".next-test" },
    },
    {
      command: `npx next dev -p ${mailDownPort}`,
      url: `http://localhost:${mailDownPort}`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: { ...testEnv, NEXT_DIST_DIR: ".next-test-maildown", SMTP_URL: "smtp://127.0.0.1:9" },
    },
  ],
});
