import { Page } from "@playwright/test";
import { test, expect } from "../../fixtures/test";

async function loginAs(page: Page, username: string, password: string) {
  await page.goto("/web/index.php/auth/login");
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/dashboard/);
}

test.describe("Session", () => {
  test(
    "LG-06: Logout returns to login and protects the dashboard",
    { tag: "@regression" },
    async ({ browser, systemUser }) => {
      const context = await browser.newContext({ storageState: undefined });
      try {
        const page = await context.newPage();
        await loginAs(page, systemUser.username, systemUser.password);

        await page.locator(".oxd-userdropdown-tab").click();
        await page.getByRole("menuitem", { name: "Logout" }).click();
        await expect(page).toHaveURL(/auth\/login/);

        await page.goto("/web/index.php/dashboard/index");
        await expect(page).toHaveURL(/auth\/login/);
      } finally {
        await context.close();
      }
    },
  );

  test(
    "LG-08: Session survives a page reload",
    { tag: "@regression" },
    async ({ browser, systemUser }) => {
      const context = await browser.newContext({ storageState: undefined });
      try {
        const page = await context.newPage();
        await loginAs(page, systemUser.username, systemUser.password);

        await page.reload();
        await expect(page).toHaveURL(/dashboard/);
      } finally {
        await context.close();
      }
    },
  );
});
