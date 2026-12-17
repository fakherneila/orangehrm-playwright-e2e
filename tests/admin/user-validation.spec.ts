import { test, expect } from "../../fixtures/test";

test.describe("Admin - validation", () => {
  test("AD-08: Job title name is required", { tag: "@regression" }, async ({ adminPage, page }) => {
    await adminPage.gotoJobTitles();
    await adminPage.addButton.click();
    await expect(page).toHaveURL(/saveJobTitle/);

    await adminPage.saveButton.click();

    await expect(adminPage.fieldError("Job Title")).toBeVisible();
    await expect(page).toHaveURL(/saveJobTitle/);
  });

  test(
    "AD-09: Add User requires its mandatory fields",
    { tag: "@regression" },
    async ({ adminPage, page }) => {
      await adminPage.gotoAddUser();

      await adminPage.saveButton.click();

      for (const label of ["User Role", "Employee Name", "Username", "Password"]) {
        await expect(adminPage.fieldError(label), `error for ${label}`).toBeVisible();
      }
      await expect(page).toHaveURL(/saveSystemUser/);
    },
  );

  test(
    "AD-10: Duplicate username is flagged on the form",
    { tag: "@regression" },
    async ({ adminPage, systemUser }) => {
      await adminPage.gotoAddUser();

      const username = adminPage.group("Username").locator("input");
      await username.fill(systemUser.username);
      await username.press("Tab");

      await expect(adminPage.fieldError("Username")).toBeVisible();
    },
  );
});
