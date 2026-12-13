import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";
import { AdminPage } from "../pages/AdminPage";
import { ApiClient, CreatedEmployee, CreatedUser } from "../api/ApiClient";
import { buildEmployee } from "../utils/dataFactory";
import { MyInfoPage } from "../pages/MyInfoPage";

type Fixtures = {
  loginPage: LoginPage;
  pimPage: PimPage;
  adminPage: AdminPage;
  api: ApiClient;
  employee: CreatedEmployee; // créé avant le test, supprimé après
  systemUser: CreatedUser; // employé + utilisateur ESS, supprimés après
  myInfoPage: MyInfoPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  },

  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },

  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  employee: async ({ api }, use) => {
    const created = await api.createEmployee(buildEmployee());
    await use(created);
    await api.deleteEmployees([created.empNumber]).catch(() => {});
  },

  systemUser: async ({ api }, use) => {
    const emp = await api.createEmployee(buildEmployee());
    const user = await api.createUser(emp.empNumber);
    await use(user);
    await api.deleteUsers([user.id]).catch(() => {});
    await api.deleteEmployees([emp.empNumber]).catch(() => {});
  },
  myInfoPage: async ({ page }, use) => {
    await use(new MyInfoPage(page));
  },
  
});

export { expect };
