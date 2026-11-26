import { expect, test } from "@playwright/test";

// The Next.js dev indicator is turned off; no badge or issue counter may cover the page.
test("shows no Next.js dev indicator or issue badge", async ({ page }) => {
  for (const path of ["/", "/upload", "/faq"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const visible = await page.evaluate(() => {
      const root = document.querySelector("nextjs-portal")?.shadowRoot;
      return [...(root?.querySelectorAll("button") ?? [])].filter((button) => {
        const box = button.getBoundingClientRect();
        return box.width > 0 && box.height > 0;
      }).length;
    });
    expect(visible, path).toBe(0);
  }
});
