import { test, expect } from "../../fixtures/test";

// Ces tests partent sans session authentifiée
test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login page UI", () => {
  test(
    "LG-05: Password field masks typed characters",
    { tag: "@regression" },
    async ({ loginPage }) => {
      await loginPage.goto();

      await loginPage.password.fill("SomeSecret123");

      await expect(loginPage.password).toHaveAttribute("type", "password");
      await expect(loginPage.password).toHaveValue("SomeSecret123");
    },
  );

  test(
    "LG-07: Forgot password link opens the reset page",
    { tag: "@regression" },
    async ({ page, loginPage }) => {
      await loginPage.goto();

      await page.getByText("Forgot your password?").click();

      await expect(page).toHaveURL(/requestPasswordResetCode/);
      await expect(
        page.getByRole("heading", { name: "Reset Password" }),
      ).toBeVisible();
    },
  );
});
