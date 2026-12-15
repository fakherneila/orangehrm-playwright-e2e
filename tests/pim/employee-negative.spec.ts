import { test, expect } from "../../fixtures/test";
import { buildEmployee } from "../../utils/dataFactory";

test.describe("PIM - Negative scenarios", () => {
  test("PIM-07: Duplicate employee ID is rejected", { tag: "@regression" }, async ({ api }) => {
    const employeeId = `Q${Date.now().toString(36).slice(-7)}`;
    const first = await api.createEmployeeRaw(buildEmployee(), employeeId);
    expect(first.ok(), "first creation").toBeTruthy();
    const firstEmpNumber = (await first.json()).data.empNumber as number;

    try {
      const second = await api.createEmployeeRaw(buildEmployee(), employeeId);
      expect(second.ok(), `duplicate must be rejected (got ${second.status()})`).toBeFalsy();
      // eslint-disable-next-line playwright/no-conditional-in-test -- cleanup only, not test logic
      if (second.ok()) {
        // Nettoyage si le serveur a accepté à tort le doublon
        const extra = (await second.json()).data.empNumber as number;
        await api.deleteEmployees([extra]).catch(() => {});
      }
    } finally {
      await api.deleteEmployees([firstEmpNumber]).catch(() => {});
    }
  });
});
