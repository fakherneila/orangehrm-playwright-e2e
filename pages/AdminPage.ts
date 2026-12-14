import { Locator, Page, expect } from "@playwright/test";
import { EmployeeData } from "../utils/dataFactory";

export interface NewUserInput {
  role: string; // "ESS" ou "Admin"
  status: string; // "Enabled" ou "Disabled"
  employee: EmployeeData;
  username: string;
  password: string;
}

export class AdminPage {
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly saveButton: Locator;
  readonly sidebarItems: Locator;

  constructor(private readonly page: Page) {
    this.addButton = page.getByRole("button", { name: "Add" });
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.sidebarItems = page.locator("aside .oxd-main-menu-item--name");
  }

  // ---------- System users ----------

  async gotoUsers() {
    await this.page.goto("/web/index.php/admin/viewSystemUsers");
    await expect(this.addButton).toBeVisible();
  }

  async gotoAddUser() {
    await this.gotoUsers();
    await this.addButton.click();
    await expect(this.page).toHaveURL(/saveSystemUser/);
  }

  // Les labels ne sont pas liés aux inputs : on part du groupe qui contient le label
  group(label: string): Locator {
    return this.page
      .locator(".oxd-input-group")
      .filter({ has: this.page.getByText(label, { exact: true }) });
  }

  fieldControl(label: string): Locator {
    return this.group(label).locator("input, .oxd-select-text").first();
  }

  fieldError(label: string): Locator {
    return this.group(label).locator(".oxd-input-field-error-message");
  }

  async selectOption(label: string, option: string) {
    await this.group(label).locator(".oxd-select-text").click();
    await this.page.getByRole("option", { name: option, exact: true }).click();
  }

  // Remplit et enregistre le formulaire Add User. Retourne l'id de l'utilisateur créé,
  // lu dans la réponse du POST (même endpoint que celui confirmé par le probe).
  async createUserViaUi(user: NewUserInput): Promise<number> {
    await this.selectOption("User Role", user.role);
    await this.selectOption("Status", user.status);

    await this.group("Employee Name")
      .locator("input")
      .fill(user.employee.firstName);
    // Le texte de l'option contient un double espace : on filtre sur le prénom unique
    await this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasText: user.employee.firstName })
      .first()
      .click();

    await this.group("Username").locator("input").fill(user.username);
    await this.group("Password").locator("input").fill(user.password);
    await this.group("Confirm Password").locator("input").fill(user.password);

    const created = this.page.waitForResponse(
      (r) =>
        r.url().includes("/api/v2/admin/users") &&
        r.request().method() === "POST" &&
        r.status() === 200,
    );
    await this.saveButton.click();
    const response = await created;

    // On lit le corps tout de suite : après la redirection, il n'est plus disponible
    const userId = (await response.json()).data.id as number;

    await expect(this.page).toHaveURL(/viewSystemUsers/);
    return userId;
  }

  async searchByUsername(username: string) {
    await this.gotoUsers();
    await this.group("Username").locator("input").fill(username);
    await this.searchButton.click();
  }

  userRow(username: string): Locator {
    return this.page.getByRole("row").filter({ hasText: username });
  }

  async deleteUser(username: string) {
    await this.searchByUsername(username);
    const row = this.userRow(username);
    await expect(row).toHaveCount(1); // garde : jamais plus d'une ligne
    await row.locator("button:has(.bi-trash)").click();
    await this.page.getByRole("button", { name: "Yes, Delete" }).click();
  }

  // ---------- Job titles ----------

  async gotoJobTitles() {
    await this.page.goto("/web/index.php/admin/viewJobTitleList");
    await expect(this.addButton).toBeVisible();
  }

  jobTitleRow(title: string): Locator {
    return this.page.getByRole("row").filter({ hasText: title });
  }

  async createJobTitle(title: string) {
    await this.gotoJobTitles();
    await this.addButton.click();
    await expect(this.page).toHaveURL(/saveJobTitle/);
    await this.group("Job Title").locator("input").fill(title);
    await this.saveButton.click();
    await expect(this.page).toHaveURL(/viewJobTitleList/);
  }

  async editJobTitle(oldTitle: string, newTitle: string) {
    await this.gotoJobTitles();
    const row = this.jobTitleRow(oldTitle);
    await expect(row).toHaveCount(1);
    await row.locator("button:has(.bi-pencil-fill)").click();
    await expect(this.page).toHaveURL(/saveJobTitle/);

    const input = this.group("Job Title").locator("input");
    await expect(input).toHaveValue(oldTitle); // attend que le formulaire soit rempli
    await input.fill(newTitle);
    await this.saveButton.click();
    await expect(this.page).toHaveURL(/viewJobTitleList/);
  }

  async deleteJobTitle(title: string) {
    await this.gotoJobTitles();
    const row = this.jobTitleRow(title);
    await expect(row).toHaveCount(1); // garde : jamais plus d'une ligne
    await row.locator("button:has(.bi-trash)").click();
    await this.page.getByRole("button", { name: "Yes, Delete" }).click();
  }
}
