import { test, expect } from "../../fixtures/test";

test.describe("Admin - System Users", () => {
  test(
    "AD-00: Add User form shows its main controls",
    { tag: "@smoke" },
    async ({ adminPage }) => {
      await adminPage.gotoAddUser();

      for (const label of [
        "User Role",
        "Employee Name",
        "Username",
        "Password",
      ]) {
        await expect(
          adminPage.fieldControl(label),
          `field ${label}`,
        ).toBeVisible();
      }
    },
  );

  test(
    "AD-02: Search a system user by username",
    { tag: "@regression" },
    async ({ adminPage }) => {
      // "Admin" est le compte de connexion de la démo : il existe toujours
      await adminPage.searchByUsername(process.env.ADMIN_USER!);

      await expect(
        adminPage.userRow(process.env.ADMIN_USER!).first(),
      ).toBeVisible();
    },
  );
    test(
      "AD-04: Delete a system user",
      { tag: "@regression" },
      async ({ adminPage, systemUser }) => {
        await adminPage.deleteUser(systemUser.username);

        await adminPage.searchByUsername(systemUser.username);
        await expect(adminPage.userRow(systemUser.username)).toHaveCount(0);
      },
    );

    test(
      "AD-03: A new ESS user can log in",
      { tag: "@regression" },
      async ({ browser, systemUser }) => {
        const context = await browser.newContext({ storageState: undefined });
        try {
          const page = await context.newPage();
          await page.goto("/web/index.php/auth/login");
          await page.getByPlaceholder("Username").fill(systemUser.username);
          await page.getByPlaceholder("Password").fill(systemUser.password);
          await page.getByRole("button", { name: "Login" }).click();

          await expect(page).toHaveURL(/dashboard/);
        } finally {
          await context.close();
        }
      },
    );
    

  test(
    "NV-01: Sidebar shows the main modules for Admin",
    { tag: "@smoke" },
    async ({ adminPage }) => {
      await adminPage.gotoUsers();

      for (const menu of [
        "Admin",
        "PIM",
        "Leave",
        "Time",
        "Recruitment",
        "My Info",
      ]) {
        await expect(
          adminPage.sidebarItems.filter({ hasText: menu }).first(),
          `menu ${menu}`,
        ).toBeVisible();
      }
    },
  );
});
