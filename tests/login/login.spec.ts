import { test, expect } from "../../fixtures/test";

// Login tests must start without an authenticated session.
test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

test.describe("Login", () => {
  test(
    "LG-01 - Valid credentials reach the dashboard",
    { tag: "@smoke" },
    async ({ page, loginPage }) => {
      await loginPage.goto();

      await loginPage.login(process.env.ADMIN_USER!, process.env.ADMIN_PASS!);

      await expect(page).toHaveURL(/dashboard/);
    },
  );

  test(
    "LG-02 - Invalid username is rejected",
    { tag: "@regression" },
    async ({ page, loginPage }) => {
      await loginPage.goto();

      await loginPage.login("wrong-user", process.env.ADMIN_PASS!);

      await expect(loginPage.alert).toContainText("Invalid credentials");

      await expect(page).toHaveURL(/login/);
    },
  );

  test(
    "LG-03 - Invalid password is rejected",
    { tag: "@regression" },
    async ({ page, loginPage }) => {
      await loginPage.goto();

      await loginPage.login(process.env.ADMIN_USER!, "WrongPassword123");

      await expect(loginPage.alert).toContainText("Invalid credentials");

      await expect(page).toHaveURL(/login/);
    },
  );

  test(
    "LG-04 - Empty fields show required errors",
    { tag: "@regression" },
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.submit.click();

      await expect(loginPage.requiredErrors()).toHaveCount(2);
    },
  );
});
