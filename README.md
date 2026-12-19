# OrangeHRM E2E Test Automation (Ore2E)

[![Playwright Tests](https://github.com/fakherneila/orangehrm-playwright-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/fakherneila/orangehrm-playwright-e2e/actions/workflows/playwright.yml)

An end-to-end test automation framework for [OrangeHRM](https://opensource-demo.orangehrmlive.com/), built with **Playwright**, **TypeScript**, and **Allure**.

The goal is a maintainable, reusable and reliable framework, not a collection of independent scripts: Page Object Model, fixtures, unique test data, API-assisted setup and cleanup, session reuse, reporting and CI.

**Live Allure report:** [fakherneila.github.io/orangehrm-playwright-e2e](https://fakherneila.github.io/orangehrm-playwright-e2e/)

[![Allure report](docs/images/allure-report.png)](https://fakherneila.github.io/orangehrm-playwright-e2e/)

## Results

| Metric | Value | Measured |
|---|---|---|
| Automated tests | 41 (42 entries with the authentication setup) | 20 Dec 2026 |
| Full suite, local (Chromium, 2 workers) | 3m12s, 42/42 passed | 20 Dec 2026 |
| Full suite, CI (test step) | 1.7 min, 42/42 passed (run #42) | 20 Dec 2026 |
| Smoke suite (`@smoke`, 6 entries) | 36 s, 6/6 passed | 20 Dec 2026 |
| Local repeat run (`--repeat-each=3`) | 103/103 passed | 15 Dec 2026 |
| Accessibility defects found | 3 (BUG-001 to BUG-003) | 15 Dec 2026 |

The pass rate over 10 CI runs is still to be measured. Details and the flaky-test history are in [`docs/STABILITY.md`](docs/STABILITY.md).

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation, E2E and API testing |
| TypeScript | Type-safe test development |
| Node.js | JavaScript runtime |
| Allure | Test reporting and results visualization |
| axe-core | Accessibility scanning |
| ESLint + Prettier | Linting and formatting |
| GitHub Actions | Continuous integration |
| GitHub Pages | Hosting of the Allure report |
| dotenv | Environment variable management |

## Project Structure

```text
orangehrm-playwright-e2e/
│
├── .auth/                     # Saved admin session (git-ignored)
├── .github/
│   └── workflows/
│       └── playwright.yml     # Lint, tests, Allure report publishing
│
├── api/
│   └── ApiClient.ts           # Employees and system users through OrangeHRM's internal API
│
├── docs/
│   ├── images/
│   │   └── allure-report.png  # Screenshot of the published Allure report
│   ├── TEST_PLAN.md           # Scope, approach, risks, exit criteria
│   ├── TEST_CASES.md          # Test case catalog with status
│   ├── BUG_REPORTS.md         # Defects found
│   └── STABILITY.md           # Timings, repeat runs, flaky tests
│
├── fixtures/
│   └── test.ts                # Fixtures: page objects, api, employee, systemUser
│
├── pages/
│   ├── LoginPage.ts
│   ├── PimPage.ts             # Employees
│   ├── AdminPage.ts           # System users and job titles
│   └── MyInfoPage.ts          # Contact details
│
├── scripts/
│   └── cleanup-demo.ts        # Removes leftover QA employees from the demo
│
├── tests/
│   ├── auth.setup.ts          # Logs in once and saves the session
│   ├── login/
│   │   ├── login.spec.ts
│   │   ├── login-ui.spec.ts   # Password masking, forgot-password link
│   │   └── session.spec.ts    # Logout and session reload
│   ├── navigation/
│   │   ├── menu.spec.ts
│   │   └── sidebar-search.spec.ts
│   ├── pim/
│   │   ├── employee.spec.ts
│   │   └── employee-negative.spec.ts
│   ├── admin/
│   │   ├── user-management.spec.ts
│   │   ├── user-lifecycle.spec.ts   # UI user creation, password rules, job titles, disabled user
│   │   └── user-validation.spec.ts  # Required fields and duplicate username
│   ├── my-info/
│   │   ├── profile.spec.ts
│   │   └── profile-picture.spec.ts
│   ├── api/
│   │   ├── employees.api.spec.ts
│   │   └── employees-negative.api.spec.ts  # Rejected requests
│   └── a11y/
│       ├── accessibility.spec.ts
│       └── login-accessibility.spec.ts
│
├── utils/
│   └── dataFactory.ts         # Unique employee data generator
│
├── .env                       # Local credentials (git-ignored)
├── .env.example               # Environment template
├── eslint.config.mjs
├── playwright.config.ts
├── package.json
└── README.md
```

## Architecture

```mermaid
flowchart LR
    subgraph Local["Local machine / GitHub Actions runner"]
        CFG["playwright.config.ts<br/>projects: setup, chromium"]
        SETUP["tests/auth.setup.ts<br/>logs in once"]
        AUTH[(".auth/admin.json<br/>saved session")]
        SPECS["tests/*.spec.ts<br/>behavior and assertions"]
        FIX["fixtures/test.ts<br/>pages, api, employee, systemUser"]
        POM["pages/*.ts<br/>Page Objects"]
        API["api/ApiClient.ts<br/>setup and cleanup"]
        DATA["utils/dataFactory.ts<br/>unique QA data"]
    end

    DEMO["OrangeHRM public demo<br/>UI and internal API"]

    subgraph Reporting["Reporting"]
        ALLURE["Allure results"]
        PAGES["GitHub Pages<br/>Allure report"]
    end

    CFG --> SETUP
    SETUP --> AUTH
    AUTH --> SPECS
    SPECS --> FIX
    FIX --> POM
    FIX --> API
    FIX --> DATA
    POM -->|"browser actions"| DEMO
    API -->|"create and delete records"| DEMO
    SPECS --> ALLURE
    ALLURE --> PAGES
```

### Test structure

```mermaid
flowchart TD
    subgraph Tests["Test suites (tests/)"]
        LOGIN["login/<br/>login, login-ui, session"]
        NAV["navigation/<br/>menu, sidebar-search"]
        PIM["pim/<br/>employee, employee-negative"]
        ADMIN["admin/<br/>user-management, user-lifecycle,<br/>user-validation"]
        MYINFO["my-info/<br/>profile, profile-picture"]
        APIT["api/<br/>employees, employees-negative"]
        A11Y["a11y/<br/>dashboard, login"]
    end

    subgraph Support["Test support"]
        SETUP["auth.setup.ts<br/>logs in once"]
        FIX["fixtures/test.ts<br/>pages, api, employee, systemUser"]
        DATA["utils/dataFactory.ts<br/>unique QA data"]
    end

    subgraph POs["Page objects (pages/)"]
        LP["LoginPage"]
        PP["PimPage"]
        AP["AdminPage"]
        MP["MyInfoPage"]
    end

    CLIENT["api/ApiClient.ts"]
    DEMO["OrangeHRM public demo"]

    SETUP -->|"saves .auth/admin.json"| Tests
    LOGIN -.->|"starts without the saved session"| LP
    LOGIN -.->|"fresh context as ESS user"| FIX
    NAV --> FIX
    PIM --> PP
    ADMIN --> AP
    MYINFO --> MP
    MYINFO -.->|"fresh context as ESS user"| FIX
    APIT --> CLIENT
    A11Y --> FIX

    PIM --> FIX
    ADMIN --> FIX
    FIX --> CLIENT
    FIX --> DATA
    PP --> DEMO
    AP --> DEMO
    MP --> DEMO
    LP --> DEMO
    CLIENT --> DEMO
```

Solid arrows are direct use. Dashed arrows mark special handling: the login specs run without the Admin session, and several specs open a second browser context to act as a freshly created ESS user, so the shared Admin session is never touched.

Tests never talk to the application directly. They use fixtures, which hand out page objects (UI actions) and the API client (fast setup and cleanup).

| Layer | Responsibility |
|---|---|
| Tests (`tests/`) | Describe behavior and assertions |
| Fixtures (`fixtures/`) | Provide page objects, the API client and pre-created data, with automatic teardown |
| Page objects (`pages/`) | Locators and user actions for one page or functional area |
| API client (`api/`) | Fast data setup and cleanup, bypassing the UI. Never used for the feature under test |
| Utils (`utils/`) | Test data generation |
| Scripts (`scripts/`) | Maintenance tools, not part of the test run |
| Config | Browsers, timeouts, reporters and projects in `playwright.config.ts` |

### Design decisions

- **Log in once.** A `setup` project authenticates as Admin and saves the session to `.auth/admin.json`. The `chromium` project depends on it.
- **Unique data.** Every employee gets a generated first name (`QA` prefix plus a short unique id), so tests never depend on records that already exist on the shared demo.
- **API setup, UI verification.** When data is only a precondition, the `employee` and `systemUser` fixtures create it through the API and delete it after the test. When the UI flow is the feature under test (AD-01), the UI creates the data and the test cleans it up through the API.
- **Ordered teardown.** The `systemUser` fixture deletes the user before its employee. AD-01 deletes its UI-created user before the `employee` fixture removes the employee.
- **Cross-user checks.** AD-03, AD-07, MI-01, MI-02, LG-06 and LG-08 open a second browser context without the admin session and log in as a freshly created ESS user. This keeps the shared Admin account and its saved session untouched, so logout and profile edits never disturb parallel tests.
- **Disabled accounts.** AD-07 creates a disabled user through the API and asserts the application answers `Account disabled`, which is distinct from `Invalid credentials`.
- **Save before navigating.** `addEmployee()` waits for the Personal Details page, so the employee is persisted before any follow-up navigation.
- **Read responses before navigating.** `createUserViaUi()` reads the POST response body immediately; after the redirect, Playwright no longer exposes it.
- **Hydration-aware forms.** OrangeHRM renders headers before forms are filled. Page objects wait for the data response (`gotoContactDetails()`) or the real field values (`gotoDetails()`, `editJobTitle()`) before editing. Without this, MI-01 was flaky: the late response overwrote the typed value.
- **Autocomplete handling.** The Employee Name suggestion text contains a double space, so suggestions are matched on the unique first name and rows on first name and last name separately.
- **Labels not bound to inputs.** Fields are located from the `.oxd-input-group` that contains the label text.
- **Safe deletion.** `deleteEmployee()`, `deleteUser()` and `deleteJobTitle()` assert that exactly one row matches before clicking the trash icon.
- **Validation checks assert presence, not wording.** AD-08, AD-09 and AD-10 check that an error is shown and that the form was not submitted, not the exact message text.
- **Known defects are explicit.** A11Y-01 excludes only the documented defects (BUG-001 to BUG-003) and fails on any other critical violation. The scan waits for dashboard loaders first, otherwise it sees a varying set of widgets.
- **No fixed waits.** The suite relies on Playwright auto-waiting and web-first assertions. No `waitForTimeout`.

## Why Playwright

| Topic | Playwright (this project) | Selenium (Java + TestNG) | Robot Framework |
|---|---|---|---|
| Waiting | Auto-waits before actions; web-first assertions retry | Explicit waits written by hand (`WebDriverWait`) | Waits come from the underlying library (often SeleniumLibrary) |
| Setup | One package installs the runner and browsers | Separate driver and test-runner setup | Framework plus a browser library |
| Session reuse | Built in: `storageState` saved once by a `setup` project | Cookies must be handled manually | Depends on the library used |
| Parallelism | Built in (`workers`) | Needs TestNG or a grid, with one driver per thread | Needs an extra tool for parallel runs |
| API and UI in one tool | Yes: `request` fixture used for setup and cleanup | Needs a separate HTTP library | Possible with a library |
| Debugging | Trace viewer, video, screenshots, codegen | Logs and screenshots, mostly custom | Logs and reports |
| Test style | TypeScript code, Page Objects, fixtures | Java code, Page Objects | Keyword-driven, readable by non-programmers |

**Why it fit this project.** The demo is a single-page application with spinners and slow responses, so auto-waiting removed most timing code. Fixtures made the API-assisted setup and automatic cleanup simple, and the shared `storageState` kept the full suite at about 3 minutes. One real flaky test (MI-01) was a late response overwriting a typed value, and the fix was waiting for the specific data response rather than adding a delay.

**Where the others are stronger.** Selenium has the widest language and browser-vendor support and a large existing ecosystem. Robot Framework lets non-programmers read and write tests through keywords. Neither was needed here, because the goal was a code-based, maintainable framework with API-assisted data setup.

## Implemented Test Scenarios

| ID | Scenario | Tag |
|---|---|---|
| LG-01 | Valid credentials reach the dashboard | @smoke |
| LG-02 | Invalid username is rejected | @regression |
| LG-03 | Invalid password is rejected | @regression |
| LG-04 | Empty fields show required errors | @regression |
| LG-05 | Password field masks typed characters | @regression |
| LG-06 | Logout returns to login and protects the dashboard | @regression |
| LG-07 | Forgot password link opens the reset page | @regression |
| LG-08 | Session survives a page reload | @regression |
| NV-01 | Sidebar shows the main modules for Admin | @smoke |
| NV-02 | Admin, PIM, Leave and Directory menus open the right page (4 tests) | @regression |
| NV-03 | Sidebar search filters the menu | @regression |
| PIM-01 | Add an employee with required fields | @smoke |
| PIM-03 | First name and last name are required | @regression |
| PIM-04 | Search for a newly created employee | @regression |
| PIM-05 | Edited middle name persists after reload | @regression |
| PIM-06 | Deleting an employee removes it from the list | @regression |
| PIM-07 | Duplicate employee ID is rejected | @regression |
| AD-00 | Add User form shows its main controls | @smoke |
| AD-01 | Create an ESS system user through the UI | @regression |
| AD-02 | Search a system user by username | @regression |
| AD-03 | A new ESS user can log in | @regression |
| AD-04 | Delete a system user | @regression |
| AD-05 | Password rules are enforced on the form | @regression |
| AD-06 | Create, edit and delete a job title | @regression |
| AD-07 | A disabled user cannot log in | @regression |
| AD-08 | Job title name is required | @regression |
| AD-09 | Add User requires its mandatory fields | @regression |
| AD-10 | Duplicate username is flagged on the form | @regression |
| MI-01 | ESS user edits own contact details and they persist | @regression |
| MI-02 | ESS user uploads a profile picture | @regression |
| API-01 | Listing employees returns 200 and a data array | @smoke |
| API-02 | Creating an employee returns an empNumber | @regression |
| API-03 | Unauthenticated request is rejected | @regression |
| API-04 | Created employee appears in the list | @regression |
| API-06 | Creating an employee without a first name is rejected | @regression |
| API-07 | Unauthenticated create is rejected | @regression |
| A11Y-01 | Dashboard has no new critical accessibility violations | @regression |
| A11Y-02 | Login page has no critical accessibility violations | @regression |

**41 automated tests** (the Playwright run lists 42 entries, including the authentication setup). The full catalog, including planned scenarios, is in [`docs/TEST_CASES.md`](docs/TEST_CASES.md).

## Documentation

- [Test plan](docs/TEST_PLAN.md)
- [Test case catalog](docs/TEST_CASES.md)
- [Bug reports](docs/BUG_REPORTS.md)
- [Stability log](docs/STABILITY.md)

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- Allure CLI (only for the Allure commands)

### 1. Clone the repository

```bash
git clone https://github.com/fakherneila/orangehrm-playwright-e2e.git
cd orangehrm-playwright-e2e
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ADMIN_USER=Admin
ADMIN_PASS=admin123
```

These are the public demo credentials. Never commit `.env`.

GitHub Actions uses the same public demo values when the repository secrets (`BASE_URL`, `ADMIN_USER`, `ADMIN_PASS`) are not set. Configure those secrets to run the workflow against another environment.

### 4. Install the browser

```bash
npx playwright install chromium
```

### 5. Run the tests

```bash
npx playwright test --project=chromium
```

The `setup` project runs automatically first and saves the admin session.

### 6. Reports

Allure:

```bash
npm run report:serve
```

or generate, then open:

```bash
npm run report:generate
npm run report:open
```

Playwright HTML report:

```bash
npx playwright show-report
```

Open Allure reports through these commands rather than double-clicking `index.html`, because browsers restrict data loading on `file://`. If results from older runs show up, clear them first: `rm -rf allure-results allure-report`.

## Test Execution Commands

| Command | Description |
|---|---|
| `npx playwright test --project=chromium` | Run the full Chromium suite |
| `npm run test:smoke` | Run the `@smoke` tests |
| `npm run test:regression` | Run the `@regression` tests |
| `npx playwright test tests/pim --project=chromium` | Run the PIM tests |
| `npx playwright test tests/admin --project=chromium` | Run the Admin tests |
| `npx playwright test tests/api --project=chromium` | Run the API tests |
| `npx playwright test tests/my-info --project=chromium` | Run the My Info tests |
| `npx playwright test tests/login --project=chromium` | Run the login and session tests |
| `npx playwright test tests/navigation --project=chromium` | Run the navigation tests |
| `npx playwright test tests/a11y --project=chromium` | Run the accessibility tests |
| `npx playwright test --project=chromium --grep "PIM-04" --workers=1` | Run a single test |
| `npx playwright test --repeat-each=3` | Repeat tests to expose flakiness |
| `npx playwright test --headed` | Run with a visible browser |
| `npx playwright test --ui` | Open UI mode |
| `npx playwright test --debug` | Step through with the Inspector |
| `npx playwright show-report` | Open the Playwright HTML report |
| `npm run report:serve` | Generate and serve the Allure report |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check formatting with Prettier |
| `npm run cleanup` | Dry run: list leftover `QA` employees on the demo |
| `npm run cleanup:apply` | Delete the leftover `QA` employees (needs `.auth/admin.json`) |

## Continuous Integration

```mermaid
flowchart LR
    T["Trigger<br/>push, pull request,<br/>nightly 03:00 UTC, manual"] --> L["Lint"]
    L --> R["Playwright tests<br/>chromium"]
    R --> G["Generate Allure report"]
    G --> U["Upload artifacts<br/>playwright-report, allure-results"]
    G --> D["Deploy to GitHub Pages<br/>main only, even if tests fail"]
```

The workflow in `.github/workflows/playwright.yml` runs lint and the full suite on every push and pull request, and nightly at 03:00 UTC. On `main`, it also generates the Allure report and publishes it to GitHub Pages, even when tests fail. The Pages artifact is named per run attempt (`github-pages-<attempt>`), so re-running a workflow does not create duplicate artifacts.

**Latest Allure report:** [fakherneila.github.io/orangehrm-playwright-e2e](https://fakherneila.github.io/orangehrm-playwright-e2e/)

Playwright and raw Allure results are also uploaded as workflow artifacts.

## Roadmap

- [x] Playwright with TypeScript, environment variables, Allure.
- [x] Page Object Model, Admin authentication and storage state.
- [x] Unique test data generation.
- [x] GitHub Actions workflow running lint and the suite, with a nightly schedule.
- [x] Allure report generated in CI and published to GitHub Pages.
- [x] API client with `employee` and `systemUser` fixtures and automatic cleanup.
- [x] Login, logout and session scenarios (LG-01 to LG-08).
- [x] Navigation (NV-01 to NV-03).
- [x] PIM add, validation, search, edit, delete, duplicate ID.
- [x] Admin: form, search, UI creation, delete, password rules, job titles, new-user login, disabled user.
- [x] Admin and API validation and negative cases (AD-08 to AD-10, API-06, API-07).
- [x] My Info: contact details and profile picture (MI-01, MI-02).
- [x] API tests (API-01 to API-04, API-06, API-07).
- [x] `@smoke` / `@regression` tags and npm scripts.
- [x] Accessibility checks on dashboard and login, with documented defects (BUG-001 to BUG-003).
- [x] Test plan, test case catalog, bug reports and stability log.
- [x] Expand the suite to at least 30 automated tests (41 so far).
- [x] Linting and formatting (ESLint, Prettier).
- [x] Local stability evaluation: 103/103 over 3 repeats, new tests stable over 5 repeats.
- [x] Demo cleanup script for leftover employees.
- [x] Architecture and CI diagrams, Allure report screenshot.
- [ ] Leave workflow tests, including a cross-user flow.
- [ ] Remaining PIM scenarios: PIM-02 (login details at creation), PIM-08 (list filters).
- [ ] Pass rate over 10 CI runs.
- [ ] Firefox run.

## Test Automation Principles

- **Maintainability:** page interactions live in page objects, not in specs.
- **Independence:** each test creates its own data and can run alone.
- **Reliability:** auto-waiting and explicit assertions instead of fixed delays.
- **Reusability:** shared fixtures and utilities.
- **Data isolation:** unique data per test, removed after use when possible.
- **Security:** credentials and authentication state stay out of version control.
- **Reporting:** Allure results to make failures easy to analyze.

## Known Limitations

- **Shared public demo.** Data can be modified or reset by other users, and the site can be slow or unavailable. A failure on a single CI run does not always mean a code bug.
- **Session loss.** One local run lost the Admin session mid-run (cause not confirmed, not reproduced). Deleting `.auth` and re-running fixed it.
- **Internal API.** `ApiClient` uses OrangeHRM's internal API (`/api/v2/pim/employees`, `/api/v2/admin/users`), which is not a documented public contract and may change. It is used for setup and cleanup, and to read the id of a user created through the UI.
- **Best-effort cleanup.** Teardown ignores deletion errors so a cleanup problem never hides the real test result. A test that fails midway can leave records behind: employees (first names starting with `QA`), system users (`qa...`) or job titles (`QA Title ...`). `npm run cleanup` handles employees only, and only matches a `QA...` first name with last name `TestEmployee`.
- **Unauthenticated create (API-07).** The test expects the server to reject the request. If the server ever accepted it, a `QAnoauth` employee would be created; `npm run cleanup:apply` does not match that name, so it would be removed by hand.
- **ESS role only.** Users created through the API use role id 2 (ESS). Other roles have not been verified.
- **Known accessibility defects.** BUG-001 to BUG-003 are excluded from A11Y-01 on purpose. The exclusion is by CSS class, so it cannot tell apart two elements sharing a class.
- **Profile picture.** MI-02 asserts that the upload is accepted (success toast), not that the new picture is displayed.
- **Validation messages.** AD-08 to AD-10 and API-06 assert that an error is shown or the request is rejected, not the exact wording.
- **GitHub Pages deployment.** Re-running all jobs of a run once produced duplicate Pages artifacts; the per-attempt artifact name fixes it.
- **Browser coverage.** Chromium only for now.

## Application Under Test

**OrangeHRM – Open Source HR Management Software**

https://opensource-demo.orangehrmlive.com/

## Author

**Fakher Neila**

Software Engineering Student | QA Automation & Full-Stack Development

- GitHub: https://github.com/fakherneila
- LinkedIn: https://www.linkedin.com/in/neïla-fakher-a00901247/

---

*This project is under active development.*