import { expect, test } from "@playwright/test";

// Nothing may take up space on the upload form without showing something: no empty notices,
// bars or status boxes between the controls.
test("the upload form has no empty blocks", async ({ page }) => {
  await page.goto("/upload");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const empty = await page.locator("form > *").evaluateAll((children) =>
    children
      .filter((child) => {
        const box = child.getBoundingClientRect();
        const style = getComputedStyle(child);
        const visible = box.height > 0 && style.position !== "absolute";
        const hasContent =
          child.textContent!.trim().length > 0 || child.querySelector("input, select, button");
        return visible && !hasContent;
      })
      .map((child) => child.outerHTML.slice(0, 120)),
  );
  expect(empty).toEqual([]);
  await expect(page.locator("form .notice")).toHaveCount(0);
});

test("the upload page uses the narrow column", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/upload");
  const box = await page.locator("main > div").first().boundingBox();
  expect(box!.width).toBeLessThanOrEqual(720);
});
