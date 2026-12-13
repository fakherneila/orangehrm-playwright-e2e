import { test, expect } from "../../fixtures/test";

const MENUS = [
  { name: "Admin", url: /admin\/viewSystemUsers/ },
  { name: "PIM", url: /pim\/viewEmployeeList/ },
  { name: "Leave", url: /leave\/viewLeaveList/ },
  { name: "Directory", url: /directory\/viewDirectory/ },
];

test.describe("Navigation", () => {
  for (const menu of MENUS) {
    test(
      `NV-02: ${menu.name} menu opens the right page`,
      { tag: "@regression" },
      async ({ page }) => {
        await page.goto("/web/index.php/dashboard/index");
        await page
          .locator("aside")
          .getByRole("link", { name: menu.name, exact: true })
          .click();
        await expect(page).toHaveURL(menu.url);
      },
    );
  }
});
