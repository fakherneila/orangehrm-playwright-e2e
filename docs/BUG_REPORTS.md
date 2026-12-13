# Bug Reports

## BUG-001: Sidebar collapse button has no accessible name

| Field | Content |
|---|---|
| Environment | https://opensource-demo.orangehrmlive.com, Chromium (Playwright), axe-core 4.14, Admin role, 13 Dec 2026 |
| Severity | Major (axe impact: critical) |

**Steps to reproduce**
1. Log in as Admin.
2. Open the Dashboard.
3. Run an axe-core scan (rule `button-name`).

**Expected result**
Every button has discernible text, an `aria-label`, or a `title`.

**Actual result**
`<button class="oxd-icon-button oxd-main-menu-button" type="button" role="none">` contains only an icon (`bi-chevron-left`). Screen readers cannot announce its purpose. The `role="none"` is ignored because the button is focusable.

**Evidence**
axe-core output for rule `button-name`, selector `.oxd-main-menu-button`, 1 node. Covered by the automated test A11Y-01, which excludes this known issue.