import { Locator, Page, expect } from "@playwright/test";
import { EmployeeData } from "../utils/dataFactory";

export class PimPage {
  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;
  readonly saveButton: Locator;
  readonly requiredErrors: Locator;
  readonly employeeNameSearch: Locator;
  readonly searchButton: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByPlaceholder("First Name");
    this.middleName = page.getByPlaceholder("Middle Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.requiredErrors = page.getByText("Required", { exact: true });
    this.employeeNameSearch = page
      .getByPlaceholder("Type for hints...")
      .first();
    this.searchButton = page.getByRole("button", { name: "Search" });
  }

  async gotoAdd() {
    await this.page.goto("/web/index.php/pim/addEmployee");
  }

  async gotoList() {
    await this.page.goto("/web/index.php/pim/viewEmployeeList");
  }

  async addEmployee(employee: EmployeeData) {
    await this.gotoAdd();
    await this.firstName.fill(employee.firstName);
    await this.lastName.fill(employee.lastName);
    await this.saveButton.click();
    await expect(this.page).toHaveURL(/viewPersonalDetails/);
  }

  // .../viewPersonalDetails/empNumber/184 -> 184
  currentEmpNumber(): number {
    const match = this.page.url().match(/empNumber\/(\d+)/);
    if (!match) {
      throw new Error(`empNumber introuvable dans l'URL : ${this.page.url()}`);
    }
    return Number(match[1]);
  }

  async gotoDetails(empNumber: number, employee: EmployeeData) {
    await this.page.goto(
      `/web/index.php/pim/viewPersonalDetails/empNumber/${empNumber}`,
    );
    // Le titre s'affiche avant que le formulaire soit rempli : on attend les vraies valeurs
    await expect(this.firstName).toHaveValue(employee.firstName);
    await expect(this.lastName).toHaveValue(employee.lastName);
  }

  async saveDetails() {
    const saved = this.page.waitForResponse(
      (r) =>
        r.url().includes("/personal-details") &&
        r.request().method() === "PUT" &&
        r.status() === 200,
    );
    await this.saveButton.first().click(); // la page a plusieurs boutons Save
    await saved;
  }

  async searchByName(employee: EmployeeData) {
    await this.gotoList();

    await this.employeeNameSearch.fill(employee.firstName);

    // Le texte de l'option contient un double espace : on filtre sur le prénom unique
    const suggestion = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasText: employee.firstName });
    await suggestion.first().click();

    const listLoaded = this.page.waitForResponse(
      (r) =>
        r.url().includes("/api/v2/pim/employees") &&
        r.url().includes("nameOrId") === false &&
        r.request().method() === "GET" &&
        r.status() === 200,
    );
    await this.searchButton.click();
    await listLoaded;
  }

  async deleteEmployee(employee: EmployeeData) {
    await this.searchByName(employee);
    const row = this.employeeRow(employee);
    await expect(row).toHaveCount(1); // garde : on ne supprime jamais plusieurs lignes

    await row.locator("button:has(.bi-trash)").click();
    await this.page.getByRole("button", { name: "Yes, Delete" }).click();
  }

  employeeRow(employee: EmployeeData): Locator {
    return this.page
      .getByRole("row")
      .filter({ hasText: employee.firstName })
      .filter({ hasText: employee.lastName });
  }
}
