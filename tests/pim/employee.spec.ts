import { test, expect } from "../../fixtures/test";
import { buildEmployee } from "../../utils/dataFactory";

test.describe("PIM - Employee Management", () => {
  test(
    "PIM-01: Add an employee with required fields",
    { tag: "@smoke" },
    async ({ pimPage, api, page }) => {
      const employee = buildEmployee();

      await pimPage.addEmployee(employee);
      const empNumber = pimPage.currentEmpNumber();

      try {
        await expect(page).toHaveURL(/viewPersonalDetails/);
        await expect(
          page.getByRole("heading", { name: "Personal Details" }),
        ).toBeVisible();
      } finally {
        await api.deleteEmployees([empNumber]).catch(() => {});
      }
    },
  );

  test(
    "PIM-03: First name and last name are required",
    { tag: "@regression" },
    async ({ pimPage }) => {
      await pimPage.gotoAdd();
      await pimPage.saveButton.click();
      await expect(pimPage.requiredErrors).toHaveCount(2);
    },
  );

  test(
    "PIM-04: Search for a newly created employee",
    { tag: "@regression" },
    async ({ pimPage, employee }) => {
      await pimPage.searchByName(employee);
      await expect(pimPage.employeeRow(employee)).toBeVisible();
    },
  );

  test(
    "PIM-05: Edited middle name persists after reload",
    { tag: "@regression" },
    async ({ pimPage, page, employee }) => {
      await pimPage.gotoDetails(employee.empNumber, employee);

      await pimPage.middleName.fill("Edited");
      await pimPage.saveDetails();

      await page.reload();
      await expect(pimPage.middleName).toHaveValue("Edited");
    },
  );

  test(
    "PIM-06: Deleting an employee removes it from the list",
    { tag: "@regression" },
    async ({ pimPage, employee }) => {
      await pimPage.deleteEmployee(employee);

      await expect(pimPage.employeeRow(employee)).toHaveCount(0);
    },
  );
});
