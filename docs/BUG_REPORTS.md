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

## BUG-002: Dashboard icon buttons have no accessible name

| Field | Content |
|---|---|
| Environment | https://opensource-demo.orangehrmlive.com, Chromium (Playwright), axe-core 4.14, Admin role, 15 Dec 2026 |
| Severity | Major (axe impact: critical) |

**Steps to reproduce**
1. Log in as Admin.
2. Open the Dashboard and wait for all widgets to load.
3. Run an axe-core scan (rule `button-name`).

**Expected result**
Every button has discernible text, an `aria-label`, or a `title`.

**Actual result**
Icon-only buttons matching `.oxd-icon-button--danger`, `.oxd-icon-button--info` and `.oxd-icon-button--solid-main` expose no accessible name, so screen readers cannot announce their purpose. The dashboard widget they belong to has not been identified yet. Before the widgets finished loading, the scan reported only some of them, which made the first version of A11Y-01 intermittent.

**Evidence**
axe-core output, rule `button-name`, selectors above. Covered by A11Y-01, which lists them as known issues.

## BUG-003: Dashboard widget image has no alternative text

| Field | Content |
|---|---|
| Environment | https://opensource-demo.orangehrmlive.com, Chromium (Playwright), axe-core 4.14, Admin role, 15 Dec 2026 |
| Severity | Major (axe impact: critical) |

**Steps to reproduce**
1. Log in as Admin.
2. Open the Dashboard and wait for all widgets to load.
3. Run an axe-core scan (rule `image-alt`).

**Expected result**
Every meaningful image has alternative text (or is marked decorative).

**Actual result**
The image matching `.orangehrm-buzz-widget-picture` has no `alt` attribute. The class name suggests it belongs to the Buzz widget; this is inferred from the name and has not been confirmed in the page.

**Evidence**
axe-core output, rule `image-alt`, selector `.orangehrm-buzz-widget-picture`. Covered by A11Y-01, which lists it as a known issue.