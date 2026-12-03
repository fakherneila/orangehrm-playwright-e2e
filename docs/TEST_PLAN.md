
# OrangeHRM — End-to-End Test Plan

## 1. Project Overview

This project aims to build a maintainable End-to-End test automation
framework for OrangeHRM using Playwright and TypeScript.

The framework will validate important HR management workflows
through automated browser tests.

## 2. Objectives

- Validate critical application functionality.
- Detect regressions.
- Verify form validations and error handling.
- Validate user permissions and authentication.
- Generate professional Allure test reports.
- Execute automated tests through GitHub Actions.

## 3. Application Under Test

- Application: OrangeHRM Open Source Demo
- URL: https://opensource-demo.orangehrmlive.com
- Automation: Playwright
- Language: TypeScript
- Test reporting: Allure

## 4. Scope

### In Scope

- Login and logout
- Employee management (PIM)
- Admin user management
- Leave management
- My Info
- Internal API checks for test setup
- Basic accessibility checks

### Out of Scope

- Load and performance testing on the public demo
- Security penetration testing
- Email and notification delivery
- Mobile application testing
- Paid-edition features

## 5. Test Approach

- Functional testing
- Positive and negative testing
- Boundary and field validation
- Regression testing
- Cross-user workflow testing
- API testing
- Basic accessibility testing

## 6. Test Environment

- Operating System: Linux
- Browser: Chromium initially
- Additional browsers: Firefox and WebKit later
- Framework: Playwright + TypeScript
- Reports: Allure

## 7. Entry Criteria

- OrangeHRM demo is accessible.
- Valid test credentials are available.
- Playwright environment is configured.
- Test scenarios are documented.

## 8. Exit Criteria

- At least 30 automated tests.
- Target pass rate of 95% or higher over 10 CI runs.
- No unexplained flaky tests.
- Smoke tests execute in under 3 minutes.
- Full suite executes in under 15 minutes.
- Documentation and CI pipeline are complete.

## 9. Risks

- Public demo downtime.
- Shared application data.
- Application changes affecting locators.
- Slow responses and temporary network failures.
- Periodic demo database resets.

## 10. Reporting

Allure will be used to display:
- Passed tests
- Failed tests
- Skipped tests
- Execution details
- Failure attachments and evidence
