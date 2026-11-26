import { defineConfig, devices } from "@playwright/test";
import { testEnv } from "./e2e/test-env";

const port = 3100;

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
  // Always a separate server on the test database, never the development server.
  webServer: {
    command: `npx next dev -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: { ...testEnv, NEXT_DIST_DIR: ".next-test" },
  },
});
