import { Locator, Page, Response, expect } from "@playwright/test";

export class MyInfoPage {
  readonly saveButton: Locator;
  readonly formLoader: Locator;

  constructor(private readonly page: Page) {
    this.saveButton = page.getByRole("button", { name: "Save" }).first();
    this.formLoader = page.locator(".oxd-form-loader");
  }

  async login(username: string, password: string) {
    await this.page.goto("/web/index.php/auth/login");
    await this.page.getByPlaceholder("Username").fill(username);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
    await expect(this.page).toHaveURL(/dashboard/);
  }

  private contactDetailsLoaded() {
    return this.page.waitForResponse(
      (r) =>
        r.url().includes("/contact-details") &&
        r.request().method() === "GET" &&
        r.status() === 200,
    );
  }

  // On attend la réponse GET des données avant de toucher au formulaire
  async gotoContactDetails(empNumber: number) {
    const loaded = this.contactDetailsLoaded();
    await this.page.goto(
      `/web/index.php/pim/contactDetails/empNumber/${empNumber}`,
    );
    await loaded;
    await expect(this.formLoader).toHaveCount(0);
  }

  async reloadContactDetails() {
    const loaded = this.contactDetailsLoaded();
    await this.page.reload();
    await loaded;
    await expect(this.formLoader).toHaveCount(0);
  }

  // Les labels ne sont pas liés aux inputs : on part du groupe qui contient le label
  field(label: string): Locator {
    return this.page
      .locator(".oxd-input-group")
      .filter({ has: this.page.getByText(label, { exact: true }) })
      .locator("input")
      .first();
  }

  async save(): Promise<Response> {
    const saved = this.page.waitForResponse(
      (r) =>
        r.url().includes("/contact-details") &&
        r.request().method() === "PUT" &&
        r.status() === 200,
    );
    await this.saveButton.click();
    return saved;
  }
}
