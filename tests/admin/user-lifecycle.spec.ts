import { test, expect } from "../../fixtures/test";

const STRONG_PASSWORD = "Qa@12345678";
const uniqueSuffix = () => Date.now().toString(36);

test.describe("Admin - user lifecycle and job titles", () => {
  test(
    "AD-01: Create an ESS system user through the UI",
    { tag: "@regression" },
    async ({ adminPage, api, employee }) => {
      const username = `qa${uniqueSuffix()}`;

      await adminPage.gotoAddUser();
      const userId = await adminPage.createUserViaUi({
        role: "ESS",
        status: "Enabled",
        employee,
        username,
        password: STRONG_PASSWORD,
      });

      try {
        await adminPage.searchByUsername(username);
        await expect(adminPage.userRow(username)).toHaveCount(1);
      } finally {
        // L'utilisateur est supprimé avant l'employé (teardown de la fixture)
        await api.deleteUsers([userId]).catch(() => {});
      }
    },
  );

  test(
    "AD-05: Password rules are enforced on the form",
    { tag: "@regression" },
    async ({ adminPage }) => {
      await adminPage.gotoAddUser();

      const password = adminPage.group("Password").locator("input");
      const confirm = adminPage.group("Confirm Password").locator("input");

      // Mot de passe trop court : une erreur apparaît
      await password.fill("abc");
      await password.press("Tab");
      await expect(adminPage.fieldError("Password")).toBeVisible();

      // Confirmation différente : message de non-correspondance
      await confirm.fill("different");
      await confirm.press("Tab");
      await expect(adminPage.fieldError("Confirm Password")).toContainText(/do not match/i);

      // Mot de passe conforme et confirmation identique : plus d'erreur
      await password.fill(STRONG_PASSWORD);
      await confirm.fill(STRONG_PASSWORD);
      await confirm.press("Tab");
      await expect(adminPage.fieldError("Password")).toHaveCount(0);
      await expect(adminPage.fieldError("Confirm Password")).toHaveCount(0);
    },
  );

  test(
    "AD-06: Create, edit and delete a job title",
    { tag: "@regression" },
    async ({ adminPage }) => {
      const title = `QA Title ${uniqueSuffix()}`;
      const edited = `${title} Edited`;
      let current: string | null = title;

      try {
        await adminPage.createJobTitle(title);
        await expect(adminPage.jobTitleRow(title)).toHaveCount(1);

        await adminPage.editJobTitle(title, edited);
        current = edited;
        await expect(adminPage.jobTitleRow(edited)).toHaveCount(1);

        await adminPage.deleteJobTitle(edited);
        current = null;
        await expect(adminPage.jobTitleRow(edited)).toHaveCount(0);
      } finally {
        // Nettoyage au mieux si le test a échoué en cours de route
        // eslint-disable-next-line playwright/no-conditional-in-test -- cleanup only, not test logic
        if (current) await adminPage.deleteJobTitle(current).catch(() => {});
      }
    },
  );

  test(
    "AD-07: A disabled user cannot log in",
    { tag: "@regression" },
    async ({ browser, api, employee }) => {
      const user = await api.createUser(employee.empNumber, false);
      const context = await browser.newContext({ storageState: undefined });

      try {
        const page = await context.newPage();
        await page.goto("/web/index.php/auth/login");
        await page.getByPlaceholder("Username").fill(user.username);
        await page.getByPlaceholder("Password").fill(user.password);
        await page.getByRole("button", { name: "Login" }).click();

        const alert = page.locator(".oxd-alert-content-text");
        await expect(alert).toBeVisible();
        // On n'affirme pas le texte exact : on l'affiche pour le documenter
        console.log("Disabled-user message:", await alert.textContent());

        await expect(page).toHaveURL(/auth\/login/);
      } finally {
        await context.close();
        await api.deleteUsers([user.id]).catch(() => {});
      }
    },
  );
});
