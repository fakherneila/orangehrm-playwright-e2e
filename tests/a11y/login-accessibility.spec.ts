import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "../../fixtures/test";

test.use({ storageState: { cookies: [], origins: [] } });

test(
  "A11Y-02: Login page has no critical violations",
  { tag: "@regression" },
  async ({ page }) => {
    await page.goto("/web/index.php/auth/login");
    await expect(page.getByPlaceholder("Username")).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    const critical = results.violations
      .filter((v) => v.impact === "critical")
      .flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(" ")}`));

    expect(critical, "critical violations on the login page").toEqual([]);
  },
);
