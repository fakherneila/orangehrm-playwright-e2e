import { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly alert: Locator;

  constructor(private readonly page: Page) {
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.submit = page.getByRole("button", { name: "Login" });
    this.alert = page.locator(".oxd-alert-content-text");
  }

  async goto() {
    await this.page.goto("/web/index.php/auth/login");
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async logout() {
    await this.page.getByRole("banner").getByText("Logout").click();
  }
  requiredErrors(): Locator {
    return this.page.getByText("Required");
  }
}
