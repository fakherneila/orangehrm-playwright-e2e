import { test, expect } from "../../fixtures/test";

test.describe("API - negative cases", () => {
  test(
    "API-06: Creating an employee without a first name is rejected",
    {
      tag: "@regression",
    },
    async ({ request }) => {
      const res = await request.post("/web/index.php/api/v2/pim/employees", {
        data: { firstName: "", middleName: "", lastName: "TestEmployee", empPicture: null },
      });

      expect(res.ok(), `expected a rejection, got ${res.status()}`).toBeFalsy();
    },
  );

  test.describe("unauthenticated", () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test(
      "API-07: Unauthenticated create is rejected",
      { tag: "@regression" },
      async ({ request }) => {
        const res = await request.post("/web/index.php/api/v2/pim/employees", {
          data: {
            firstName: "QAnoauth",
            middleName: "",
            lastName: "TestEmployee",
            empPicture: null,
          },
          maxRedirects: 0,
        });

        expect(res.ok()).toBeFalsy();
      },
    );
  });
});
