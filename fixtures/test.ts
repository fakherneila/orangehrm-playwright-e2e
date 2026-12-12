import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";
import { ApiClient, CreatedEmployee } from "../api/ApiClient";
import { buildEmployee } from "../utils/dataFactory";

type Fixtures = {
  loginPage: LoginPage;
  pimPage: PimPage;
  api: ApiClient;
  employee: CreatedEmployee; // créé avant le test, supprimé après
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  },

  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  employee: async ({ api }, use) => {
    const created = await api.createEmployee(buildEmployee());
    await use(created);
    // Le test a pu supprimer l'employé lui-même : on ne fait pas échouer le nettoyage
    await api.deleteEmployees([created.empNumber]).catch(() => {});
  },
});

export { expect };
