import { test, expect } from "../../fixtures/test";

test("NV-03: Sidebar search filters the menu", { tag: "@regression" }, async ({ page }) => {
  await page.goto("/web/index.php/dashboard/index");

  const items = page.locator("aside .oxd-main-menu-item--name");
  await expect(items.filter({ hasText: "PIM" })).toHaveCount(1);

  await page.locator("aside").getByPlaceholder("Search").fill("Admin");

  await expect(items.filter({ hasText: "Admin" })).toHaveCount(1);
  await expect(items.filter({ hasText: "PIM" })).toHaveCount(0);
});
