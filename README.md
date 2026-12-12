# OrangeHRM E2E Test Automation (Ore2E)

[![Playwright Tests](https://github.com/fakherneila/orangehrm-playwright-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/fakherneila/orangehrm-playwright-e2e/actions/workflows/playwright.yml)

An end-to-end test automation framework for [OrangeHRM](https://opensource-demo.orangehrmlive.com/), built with **Playwright**, **TypeScript**, and **Allure**.

The goal is a maintainable, reusable and reliable framework, not a collection of independent scripts: Page Object Model, fixtures, unique test data, API-assisted setup and cleanup, session reuse, reporting and CI.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation, E2E and API testing |
| TypeScript | Type-safe test development |
| Node.js | JavaScript runtime |
| Allure | Test reporting and results visualization |
| GitHub Actions | Continuous integration |
| dotenv | Environment variable management |

## Project Structure

```text
orangehrm-playwright-e2e/
│
├── .auth/                     # Saved admin session (git-ignored)
├── .github/
│   └── workflows/
│       └── playwright.yml     # CI pipeline
│
├── api/
│   └── ApiClient.ts           # Create/delete employees through OrangeHRM's internal API
│
├── fixtures/
│   └── test.ts                # Custom fixtures: page objects, api, employee (auto-cleanup)
│
├── pages/
│   ├── LoginPage.ts           # Login page object
│   └── PimPage.ts             # PIM (employee) page object
│
├── tests/
│   ├── auth.setup.ts          # Logs in once and saves the session
│   ├── login/
│   │   └── login.spec.ts      # Authentication scenarios
│   └── pim/
│       └── employee.spec.ts   # Employee management scenarios
│
├── utils/
│   └── dataFactory.ts         # Unique employee data generator
│
├── .env                       # Local credentials (git-ignored)
├── .env.example               # Environment template
├── playwright.config.ts
├── package.json
└── README.md
```

## Architecture

| Layer | Responsibility |
|---|---|
| Tests (`tests/`) | Describe behavior and assertions |
| Fixtures (`fixtures/`) | Provide page objects, the API client and pre-created data to tests, with automatic teardown |
| Page objects (`pages/`) | Locators and user actions for one page or functional area |
| API client (`api/`) | Fast data setup and cleanup, bypassing the UI. Never used for the feature under test |
| Utils (`utils/`) | Test data generation |
| Config | Browsers, timeouts, reporters and projects in `playwright.config.ts` |

### Design decisions

- **Log in once.** A `setup` project authenticates as Admin and saves the session to `.auth/admin.json`. The `chromium` project depends on it.
- **Unique data.** Every employee gets a generated first name (`QA` prefix plus a short unique id), so tests never depend on records that already exist on the shared demo.
- **API setup, UI verification.** When an employee is only a precondition (for example PIM-04), the `employee` fixture creates it through the API and deletes it after the test. The UI is used only for the behavior under test.
- **Save before navigating.** `addEmployee()` waits for the Personal Details page, so the employee is persisted before any follow-up navigation.
- **Autocomplete handling.** The Employee Name suggestion text contains a double space, so suggestions are matched on the unique first name and rows on first name and last name separately.
- **No fixed waits.** The suite relies on Playwright auto-waiting and web-first assertions. No `waitForTimeout`.

## Implemented Test Scenarios

| ID | Scenario | Status |
|---|---|---|
| LG-01 | Valid credentials reach the dashboard | Passed |
| LG-02 | Invalid username is rejected | Passed |
| LG-03 | Invalid password is rejected | Passed |
| LG-04 | Empty fields show required errors | Passed |
| PIM-01 | Add an employee with required fields | Passed |
| PIM-03 | First name and last name are required | Passed |
| PIM-04 | Search for a newly created employee | Passed |

**Latest local execution: 8/8 passed** (7 tests plus the authentication setup), on Chromium with 2 workers. The same suite passes in GitHub Actions.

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
| `npx playwright test tests/pim/employee.spec.ts --project=chromium` | Run the PIM tests |
| `npx playwright test --project=chromium --grep "PIM-04" --workers=1` | Run a single test |
| `npx playwright test --headed` | Run with a visible browser |
| `npx playwright test --ui` | Open UI mode |
| `npx playwright test --debug` | Step through with the Inspector |
| `npx playwright show-report` | Open the Playwright HTML report |
| `npm run report:serve` | Generate and serve the Allure report |

## Continuous Integration

The workflow in `.github/workflows/playwright.yml` runs the suite on every push. The latest runs are green.

## Roadmap

- [x] Initialize Playwright with TypeScript.
- [x] Configure environment variables.
- [x] Integrate Allure reporting.
- [x] Page Object Model foundation.
- [x] Admin authentication and storage state.
- [x] Login scenarios (LG-01 to LG-04).
- [x] Unique test data generation.
- [x] GitHub Actions workflow running the suite.
- [x] API client and `employee` fixture with automatic cleanup.
- [x] PIM add, validation and search (PIM-01, PIM-03, PIM-04).
- [ ] Remaining PIM scenarios: edit (PIM-05), delete (PIM-06), duplicate ID, filters.
- [ ] Admin user management tests.
- [ ] Leave workflow tests, including a cross-user flow.
- [ ] My Info profile tests.
- [ ] API tests (list, create, unauthenticated request).
- [ ] Accessibility checks.
- [ ] `@smoke` / `@regression` tags and npm scripts.
- [ ] Linting and formatting (ESLint, Prettier).
- [ ] Allure results published from CI.
- [ ] Stability evaluation over repeated runs.
- [ ] Documentation: test plan, test case catalog, bug reports, architecture diagram.
- [ ] Expand the suite to at least 30 automated tests.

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
- **Internal API.** `ApiClient` uses OrangeHRM's internal API (`/api/v2/pim/employees`), which is not a documented public contract and may change. It is used only for setup and cleanup.
- **Best-effort cleanup.** Teardown ignores deletion errors so a cleanup problem never hides the real test result. Employees created by earlier runs, before cleanup existed, may remain on the demo (look for first names starting with `QA`).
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