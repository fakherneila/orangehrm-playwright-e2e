import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";

type Fixtures = {
  loginPage: LoginPage;
  pimPage: PimPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  },
});

export { expect };
