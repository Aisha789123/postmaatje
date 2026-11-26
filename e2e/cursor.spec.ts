import { expect, test, type Page } from "@playwright/test";
import { loginAsAdmin } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

// Every visible clickable element must show a hand; disabled ones show "not allowed".
async function wrongCursors(page: Page) {
  return page.evaluate(() => {
    const clickable = document.querySelectorAll(
      'a[href], button, [role="button"], summary, label:has(input, select, textarea), label[for], select, input[type="checkbox"]',
    );
    return [...clickable]
      .filter((element) => {
        const box = element.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) return false;
        const disabled = element.matches(":disabled, [aria-disabled=true]");
        return getComputedStyle(element).cursor !== (disabled ? "not-allowed" : "pointer");
      })
      .map((element) => element.outerHTML.slice(0, 100));
  });
}

const publicPages = ["/", "/upload", "/login", "/register", "/faq", "/contact", "/privacy"];
const privatePages = ["/letters", "/account", "/admin", "/admin/users", "/admin/messages"];

test("every clickable thing shows a hand, on every page", async ({ page }) => {
  for (const path of publicPages) {
    await page.goto(path);
    expect(await wrongCursors(page), path).toEqual([]);
  }

  await page.goto("/");
  await page.getByRole("button", { name: /Taal:/ }).click();
  expect(await wrongCursors(page), "language menu").toEqual([]);

  await loginAsAdmin(page);
  await page.goto("/upload");
  await page.getByText("Of plak de tekst van de brief").click();
  await page.getByLabel("Tekst van de brief").fill("Brief");
  await page.getByRole("button", { name: "Leg mijn brief uit" }).click();
  await expect(page).toHaveURL(/\/letters\/\w+/, { timeout: 30_000 });
  expect(await wrongCursors(page), "letter").toEqual([]);

  for (const path of privatePages) {
    await page.goto(path);
    expect(await wrongCursors(page), path).toEqual([]);
  }
  await page.getByRole("button", { name: /Accountmenu/ }).click();
  expect(await wrongCursors(page), "account menu").toEqual([]);
});

test("disabled buttons show that they cannot be used", async ({ page }) => {
  await page.goto("/upload");
  const cursor = await page.evaluate(() => {
    const button = document.createElement("button");
    button.disabled = true;
    button.textContent = "x";
    document.querySelector("main")!.append(button);
    return getComputedStyle(button).cursor;
  });
  expect(cursor).toBe("not-allowed");
});
