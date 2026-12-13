import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "../../fixtures/test";

// Défaut connu de l'application, consigné dans docs/BUG_REPORTS.md (BUG-001)
const KNOWN_ISSUES = [{ rule: "button-name", target: ".oxd-main-menu-button" }];

test.describe("Accessibility", () => {
  test(
    "A11Y-01: Dashboard has no new critical violations",
    { tag: "@regression" },
    async ({ page }) => {
      await page.goto("/web/index.php/dashboard/index");
      await expect(page.locator(".oxd-topbar-header-breadcrumb")).toBeVisible();

      const results = await new AxeBuilder({ page }).analyze();

      const unexpected = results.violations
        .filter((v) => v.impact === "critical")
        .flatMap((v) =>
          v.nodes.map((n) => ({
            rule: v.id,
            target: n.target.join(" "),
            help: v.help,
          })),
        )
        .filter(
          (v) =>
            !KNOWN_ISSUES.some(
              (k) => k.rule === v.rule && k.target === v.target,
            ),
        );

      expect(
        unexpected,
        "critical violations other than the known ones",
      ).toEqual([]);
    },
  );
});
