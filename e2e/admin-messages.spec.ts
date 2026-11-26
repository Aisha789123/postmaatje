import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers";

test("filters, answers and handles contact messages", async ({ page }) => {
  const email = `vraag-${Date.now()}@example.com`;
  await page.request.post("/api/messages", {
    data: { kind: "CONTACT", name: "Test Persoon", email, message: "Waar vind ik mijn brieven?" },
  });
  await loginAsAdmin(page);

  await page.goto("/admin/messages");
  await expect(page.getByRole("link", { name: "Open", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  const card = page.getByRole("listitem").filter({ hasText: email });
  await expect(card.getByRole("link", { name: "Beantwoorden" })).toHaveAttribute(
    "href",
    `mailto:${email}?subject=Je%20bericht%20aan%20PostMaatje`,
  );

  await card.getByRole("button", { name: "Markeer als afgehandeld" }).click();
  await expect(card).toHaveCount(0);

  await page.getByRole("link", { name: "Afgehandeld", exact: true }).click();
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: "Zet terug op open" }).click();
  await expect(card).toHaveCount(0);

  await page.getByRole("link", { name: "Alles", exact: true }).click();
  await expect(card).toContainText("Open");
});
