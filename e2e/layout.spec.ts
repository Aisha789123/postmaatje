import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

async function width(page: Page, selector: string) {
  return (await page.locator(selector).first().boundingBox())!.width;
}

test("uses the three container widths", async ({ page }) => {
  await page.goto("/");
  expect(await width(page, "header > div")).toBe(1280);
  await page.goto("/upload");
  expect(await width(page, "main > div")).toBe(720);
  await page.goto("/faq");
  expect(await width(page, "main > div")).toBe(720);
});

test("home sections are full width with 80px spacing and round 48px step numbers", async ({
  page,
}) => {
  await page.goto("/");
  const sections = await page.locator("main > section").evaluateAll((elements) =>
    elements.map((element) => ({
      width: element.getBoundingClientRect().width,
      bottom: getComputedStyle(element).paddingBottom,
    })),
  );
  for (const section of sections) {
    expect(section.width).toBe(1440);
    expect(section.bottom).toBe("80px");
  }
  const numbers = page.locator("section[aria-labelledby=steps-title] li > span");
  await expect(numbers).toHaveCount(3);
  const boxes = await numbers.evaluateAll((elements) =>
    elements.map((element) => element.getBoundingClientRect()),
  );
  for (const box of boxes) {
    expect([box.width, box.height]).toEqual([48, 48]);
    expect(box.y).toBe(boxes[0].y);
  }
});

test("the footer has four columns next to each other and a bottom line", async ({ page }) => {
  await page.goto("/");
  const columns = await page
    .locator("footer > div:first-child > *")
    .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().y));
  expect(columns).toHaveLength(4);
  expect(new Set(columns).size).toBe(1);
  await expect(page.getByRole("contentinfo")).toContainText(
    `© ${new Date().getFullYear()} PostMaatje`,
  );
});
