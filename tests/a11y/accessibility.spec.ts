import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "../../fixtures/test";

// Défauts connus de l'application, détaillés dans docs/BUG_REPORTS.md.
// Toute autre violation critique fait échouer le test.
const KNOWN_ISSUES = [
  { rule: "button-name", target: ".oxd-main-menu-button", bug: "BUG-001" },
  {
    rule: "button-name",
    target: ".oxd-icon-button--solid-main",
    bug: "BUG-002",
  },
  { rule: "button-name", target: ".oxd-icon-button--danger", bug: "BUG-002" },
  { rule: "button-name", target: ".oxd-icon-button--info", bug: "BUG-002" },
  {
    rule: "image-alt",
    target: ".orangehrm-buzz-widget-picture",
    bug: "BUG-003",
  },
];

test.describe("Accessibility", () => {
  test(
    "A11Y-01: Dashboard has no new critical violations",
    { tag: "@regression" },
    async ({ page }) => {
      await page.goto("/web/index.php/dashboard/index");
      await expect(page.locator(".oxd-topbar-header-breadcrumb")).toBeVisible();
      // Les widgets doivent avoir fini de charger : sinon le scan est non déterministe
      await expect(page.locator(".oxd-loading-spinner")).toHaveCount(0);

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
