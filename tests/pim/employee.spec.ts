import { test, expect } from "../../fixtures/test";
import { buildEmployee } from "../../utils/dataFactory";

test.describe("PIM - Employee Management", () => {
  test("PIM-01: Add an employee with required fields", async ({
    pimPage,
    api,
    page,
  }) => {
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
  });

  test("PIM-03: First name and last name are required", async ({ pimPage }) => {
    await pimPage.gotoAdd();

    await pimPage.saveButton.click();

    await expect(pimPage.requiredErrors).toHaveCount(2);
  });

  test("PIM-04: Search for a newly created employee", async ({
    pimPage,
    employee,
  }) => {
    // L'employé est créé par l'API (fixture) : ce test ne vérifie que la recherche
    await pimPage.searchByName(employee);

    await expect(pimPage.employeeRow(employee)).toBeVisible();
  });
});
