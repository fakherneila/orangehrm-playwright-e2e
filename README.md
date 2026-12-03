# OrangeHRM E2E Test Automation

An end-to-end test automation project for [OrangeHRM](https://opensource-demo.orangehrmlive.com/), built with **Playwright**, **TypeScript**, and **Allure**.

The objective is to develop a maintainable and reliable automated testing framework that validates the main functionalities of an HR management application.

## Project Overview

This project focuses on automating real user workflows on OrangeHRM, including authentication, employee management, administration, leave management, and personal information.

The framework follows the **Page Object Model (POM)** design pattern to separate page interactions from test logic and make the test suite easier to maintain.

The long-term objective is to build a comprehensive suite of at least 30 automated tests covering the main application modules.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation and E2E testing |
| TypeScript | Type-safe test development |
| Node.js | JavaScript runtime |
| Allure | Test reporting and results visualization |
| dotenv | Environment variable management |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
orangehrm-playwright-e2e/
│
├── .auth/                     # Local authentication state (ignored)
├── .github/
│   └── workflows/             # CI/CD workflows (planned)
│
├── fixtures/
│   └── test.ts                # Custom Playwright fixtures
│
├── pages/
│   └── LoginPage.ts           # Login page object
│
├── tests/
│   ├── auth.setup.ts          # Admin authentication setup
│   │
│   ├── login/
│   │   └── login.spec.ts      # Authentication test scenarios
│   │
│   ├── pim/
│   │   └── employee.spec.ts   # Employee management tests
│   │
│   ├── admin/
│   │   └── user-management.spec.ts
│   │
│   ├── leave/
│   │   └── leave-workflow.spec.ts
│   │
│   ├── my-info/
│   │   └── profile.spec.ts
│   │
│   └── api/
│       ├── ApiClient.ts
│       └── employees.api.spec.ts
│
├── .env                       # Local credentials (ignored)
├── .env.example               # Environment configuration template
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

Some module test files and directories are currently placeholders for upcoming implementation.

## Current Progress

### 1. Project Foundation

- Initialized the Playwright project with TypeScript.
- Configured Chromium as the initial browser target.
- Established the project directory structure.
- Installed and configured Allure reporting.
- Added environment variable management using dotenv.
- Configured Playwright timeouts, workers, retries, traces, screenshots, and videos.

### 2. Authentication

Implemented the initial authentication workflow.

- Created the `LoginPage` Page Object.
- Implemented a dedicated Admin authentication setup.
- Configured storage state to reuse the authenticated session.
- Separated login tests from authenticated test execution.

### 3. Implemented Test Scenarios

| ID | Scenario | Status |
|---|---|---|
| LG-01 | Login with valid credentials | Passed |
| LG-02 | Login with an invalid username | Passed |
| LG-03 | Login with an invalid password | Passed |
| LG-04 | Submit login form with empty fields | Passed |

**Latest execution result: 5/5 tests passed**, including the authentication setup.

The tests were executed using the Chromium project.

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/orangehrm-playwright-e2e.git
cd orangehrm-playwright-e2e
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your local environment file:

```bash
cp .env.example .env
```

Configure the required values:

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ADMIN_USER=Admin
ADMIN_PASS=admin123
```

Use valid credentials for the target OrangeHRM environment. Never commit your `.env` file.

GitHub Actions uses these public demo values when the corresponding repository secrets (`BASE_URL`, `ADMIN_USER`, and `ADMIN_PASS`) are not set. Configure those secrets to run the workflow against a different environment.

### 4. Install Playwright browsers

```bash
npx playwright install chromium
```

### 5. Run the authentication setup

```bash
npx playwright test --project=setup
```

This authenticates the Admin account and generates the local storage state used by subsequent authenticated tests.

### 6. Run the Chromium test suite

```bash
npx playwright test --project=chromium
```

### 7. Generate and open the Allure report

```bash
npm run report:generate
npm run report:open
```

Alternatively, generate and serve the results directly:

```bash
npm run report:serve
```

## Test Execution Commands

| Command | Description |
|---|---|
| `npx playwright test` | Run the configured test suite |
| `npx playwright test --project=setup` | Run authentication setup |
| `npx playwright test --project=chromium` | Run Chromium tests |
| `npx playwright test --headed` | Run tests with a visible browser |
| `npx playwright test --ui` | Open Playwright UI mode |
| `npx playwright show-report` | Open the Playwright HTML report |
| `npm run report:generate` | Generate the Allure report |
| `npm run report:open` | Open the generated Allure report |

## Roadmap

The project will be developed incrementally, with a focus on test reliability, maintainability, and meaningful coverage.

- [x] Initialize Playwright with TypeScript.
- [x] Configure environment variables.
- [x] Integrate Allure reporting.
- [x] Implement the Page Object Model foundation.
- [x] Configure Admin authentication and storage state.
- [x] Implement and validate initial login scenarios.
- [ ] Implement PIM employee management tests.
- [ ] Implement Admin user management tests.
- [ ] Implement Leave workflow tests.
- [ ] Implement My Info profile tests.
- [ ] Develop reusable API testing utilities.
- [ ] Add employee API test scenarios.
- [ ] Introduce accessibility testing.
- [ ] Improve test data generation and cleanup.
- [ ] Add CI/CD execution with GitHub Actions.
- [ ] Complete test documentation and architecture diagrams.
- [ ] Expand the suite to at least 30 automated tests.
- [ ] Evaluate stability and execution performance across repeated runs.

## Test Automation Principles

The framework follows a set of principles to keep the test suite reliable:

- **Maintainability:** Use Page Object Model to centralize page interactions.
- **Independence:** Tests should be executable without depending on the execution order of other tests.
- **Reliability:** Prefer Playwright's auto-waiting and explicit assertions over fixed delays.
- **Reusability:** Use fixtures and shared utilities where appropriate.
- **Data isolation:** Generate unique test data and clean up created records when possible.
- **Security:** Keep credentials and authentication state outside version control.
- **Reporting:** Use Allure to make execution results easier to analyze.

## Application Under Test

**OrangeHRM – Open Source HR Management Software**

https://opensource-demo.orangehrmlive.com/

The application is a public demonstration environment. Its data may be shared, modified, or reset, so tests should avoid depending on a specific initial database state.

## Author

**Fakher Neila**

Software Engineering Student | QA Automation & Full-Stack Development

- GitHub: https://github.com/fakherneila
- LinkedIn: https://www.linkedin.com/in/neïla-fakher-a00901247/

---

*This project is under active development.*