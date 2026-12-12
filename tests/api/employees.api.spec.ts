import { test, expect } from "../../fixtures/test";
import { buildEmployee } from "../../utils/dataFactory";

test.describe("API - Employees", () => {
  test(
    "API-01: Listing employees returns 200 and a data array",
    { tag: "@smoke" },
    async ({ request }) => {
      const res = await request.get(
        "/web/index.php/api/v2/pim/employees?limit=5&offset=0",
      );
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(Array.isArray(body.data)).toBeTruthy();
    },
  );

  test(
    "API-02: Creating an employee returns an empNumber",
    { tag: "@regression" },
    async ({ api }) => {
      const created = await api.createEmployee(buildEmployee());
      try {
        expect(typeof created.empNumber).toBe("number");
      } finally {
        await api.deleteEmployees([created.empNumber]).catch(() => {});
      }
    },
  );

  test.describe("unauthenticated", () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test(
      "API-03: Unauthenticated request is rejected",
      { tag: "@regression" },
      async ({ request }) => {
        const res = await request.get(
          "/web/index.php/api/v2/pim/employees?limit=5&offset=0",
          {
            maxRedirects: 0,
          },
        );
        expect(res.ok()).toBeFalsy();
      },
    );
  });
});
