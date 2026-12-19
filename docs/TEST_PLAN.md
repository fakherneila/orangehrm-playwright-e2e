# OrangeHRM — End-to-End Test Plan

Last updated: 20 December 2026.

## 1. Project Overview

Ore2E is a maintainable End-to-End test automation framework for OrangeHRM, built with Playwright and TypeScript. It validates important HR management workflows through automated browser and API tests.

## 2. Objectives

- Validate critical application functionality.
- Detect regressions.
- Verify form validations and error handling.
- Validate authentication and cross-user behavior.
- Generate Allure test reports.
- Execute the suite automatically through GitHub Actions.

## 3. Application Under Test

- Application: OrangeHRM open-source demo (5.x web UI)
- URL: https://opensource-demo.orangehrmlive.com
- Automation: Playwright with TypeScript
- Reporting: Allure and the Playwright HTML report

## 4. Scope

### In scope

- Login and session behavior
- Employee management (PIM)
- Admin system user and job title management
- Leave management (planned)
- My Info
- Internal API calls used for test setup, plus API checks
- Basic accessibility checks (axe-core)

### Out of scope

- Load and performance testing on the public demo
- Security penetration testing
- Email and notification delivery
- Mobile application testing
- Paid-edition features

## 5. Test Approach

- Manual exploration first, then automation.
- Functional, positive, negative and validation testing.
- Regression testing, tagged `@smoke` and `@regression`.
- Cross-user workflows using a second browser context.
- API-assisted setup: data is created and deleted through the internal API, and behavior is verified through the UI.
- Basic accessibility scanning.

## 6. Test Environment

| Item | Value |
|---|---|
| Operating system | CachyOS (Arch Linux based) |
| Node.js / Playwright | Node.js and Playwright as listed in `package.json` |
| Browser | Chromium (Firefox and WebKit planned) |
| Workers | 2, to stay polite on the shared demo |
| CI | GitHub Actions: lint and tests on every push and pull request, nightly at 03:00 UTC, manual runs |

## 7. Test Data Strategy

- Every employee is generated with a `QA` prefix and a short unique id.
- System user names are generated per test.
- Tests create their own data through the API and delete it afterwards.
- Cleanup is best effort, so a teardown problem never hides the real test result.
- Shared accounts (the demo `Admin`) are never modified.
- Job titles created by tests are named `QA Title <id>` and deleted by the test itself.
- Leftover employees from failed runs can be removed with `npm run cleanup` (dry run) and `npm run cleanup:apply`. The script only matches a `QA...` first name with last name `TestEmployee`. System users and job titles are removed by hand.

## 8. Entry Criteria

- The OrangeHRM demo is accessible.
- Valid demo credentials are available in `.env` or CI variables.
- The Playwright environment is configured.
- Test scenarios are documented in `TEST_CASES.md`.

## 9. Exit Criteria and Current Status

| Criterion | Target | Status (20 Dec 2026) |
|---|---|---|
| Automated tests | 30 or more | 41 |
| Pass rate | 95% or higher over 10 CI runs | 100% locally (103/103 over 3 repeats on 15 Dec, 37/37 on 17 Dec, 26/26 over 5 repeats of the new validation and API negative tests). CI runs still to be counted |
| Flaky tests | None unexplained | Two found and fixed (MI-01 race, A11Y-01 loader timing). One unexplained session loss on 17 Dec, not reproduced |
| Smoke suite | Under 3 minutes | 36 s (6 entries, 2 workers, 20 Dec) |
| Full suite | Under 15 minutes | 3m12s (42 entries, 2 workers, 20 Dec). Was 2.0 min with 37 entries on 17 Dec |
| No hard sleeps | Zero `waitForTimeout` | Met |
| Documentation | Plan, catalog, bug reports, README | In place, to be kept up to date |

## 10. Risks

| Risk | Mitigation |
|---|---|
| Public demo downtime or slowness | Retry a failed CI run once before concluding it is a code bug |
| Shared data, changed by other users | Unique data per test, never rely on existing records |
| Periodic demo database resets | Each test creates what it needs |
| Locator changes in new UI versions | Semantic locators, page objects, labels located through their input group |
| Internal API is not a public contract | Used only for setup and cleanup, confirmed with real calls |
| Leftover `QA` records after failed cleanup | Naming prefix makes them easy to find and remove |
| A test that fails midway leaves records behind (users, job titles) | `QA` / `qa` naming prefixes make them easy to find and remove by hand |
| Admin session lost mid-run | Delete `.auth` and re-run; if it recurs, run with `--workers=1` to find the preceding test |
| API-07 would create a record if the server accepted an unauthenticated request | Records use a `QAnoauth` first name and are removed by hand |

## 11. Defects

| ID | Summary | Severity |
|---|---|---|
| BUG-001 | Sidebar collapse button has no accessible name | Major (axe: critical) |
| BUG-002 | Dashboard icon buttons have no accessible name | Major (axe: critical) |
| BUG-003 | Dashboard widget image has no alternative text | Major (axe: critical) |

Details are in `BUG_REPORTS.md`. The automated test A11Y-01 excludes these known issues and fails on any other critical violation.

## 12. Deliverables and Schedule

| Phase | Content | Status |
|---|---|---|
| Foundation | Setup, config, storage state, fixtures | Done |
| Core suites | Login and PIM | Done |
| Admin and My Info | Users (UI and API), job titles, disabled user, cross-user login, contact details, profile picture | Done |
| Data and API layer | `ApiClient`, `employee` and `systemUser` fixtures, API tests, negative cases | Done |
| Quality | Tags, a11y checks, lint and format, local stability runs | Done. CI pass rate over 10 runs pending |
| Leave workflow | Entitlement, apply, approve, cancel | Planned |
| CI and reporting | Lint, nightly schedule, Allure published | Done. Firefox planned |
| Documentation | Plan, catalog, bug reports, stability log, architecture diagrams | Done. Comparison with other tools in the README |

## 13. Reporting

Allure and the Playwright HTML report show passed and failed tests, durations, error messages, screenshots, videos and traces on failure. The Allure report is published to GitHub Pages from `main`.