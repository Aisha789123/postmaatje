import { expect, test } from "@playwright/test";

// A service worker in development kept serving old scripts and styles. In development none
// may be active, and one left over from before must be removed.
test("no service worker serves pages during development", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.register("/sw.js"));
  await page.reload();
  await expect
    .poll(() =>
      page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length),
    )
    .toBe(0);
  await page.reload();
  expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
});
