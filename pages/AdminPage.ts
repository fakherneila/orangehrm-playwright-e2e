import { Locator, Page, expect } from "@playwright/test";

export class AdminPage {
  readonly addButton: Locator;
  readonly searchButton: Locator;
  readonly sidebarItems: Locator;

  constructor(private readonly page: Page) {
    this.addButton = page.getByRole("button", { name: "Add" });
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.sidebarItems = page.locator("aside .oxd-main-menu-item--name");
  }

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
}
