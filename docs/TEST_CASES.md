# OrangeHRM — Test Case Catalog

Last updated: 17 December 2026. **41 automated tests**, 8 scenarios planned.

Priority: P1 = critical, P2 = important, P3 = optional.
Types: S = smoke, R = regression, N = negative, V = validation, X = cross-user workflow.
Status: Automated, Planned, Covered.

## 1. Login and Session

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| LG-01 | Valid credentials open the dashboard | S | P1 | @smoke | Automated |
| LG-02 | Invalid username shows an error | N | P1 | @regression | Automated |
| LG-03 | Invalid password shows an error | N | P1 | @regression | Automated |
| LG-04 | Empty credentials show required errors | V | P1 | @regression | Automated |
| LG-05 | Password field masks characters | R | P3 | @regression | Automated |
| LG-06 | Logout redirects to login, protected URL redirects back | R | P1 | @regression | Automated |
| LG-07 | Forgot password opens the reset page | R | P3 | @regression | Automated |
| LG-08 | Session survives a page reload | R | P2 | @regression | Automated |

## 2. Navigation and Dashboard

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| NV-01 | Admin sees the main modules in the sidebar | S | P2 | @smoke | Automated |
| NV-02 | Admin, PIM, Leave and Directory menus open the correct pages (4 tests) | R | P2 | @regression | Automated |
| NV-03 | Sidebar search filters the menu | R | P3 | @regression | Automated |

## 3. PIM — Employees

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| PIM-01 | Add an employee with required fields | S | P1 | @smoke | Automated |
| PIM-02 | Add an employee with login details | R | P2 | | Planned |
| PIM-03 | First and last name are required | V | P1 | @regression | Automated |
| PIM-04 | Search finds a newly created employee | R | P1 | @regression | Automated |
| PIM-05 | Edited middle name persists after reload | R | P1 | @regression | Automated |
| PIM-06 | Deleted employee disappears from the list | R | P1 | @regression | Automated |
| PIM-07 | Duplicate employee ID is rejected (API level) | N | P2 | @regression | Automated |
| PIM-08 | Filter employees by status or job title | R | P3 | | Planned |

## 4. Admin — System Users

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| AD-00 | Add User form shows its main controls | S | P2 | @smoke | Automated |
| AD-01 | Create a system user with the ESS role through the UI | R | P1 | @regression | Automated |
| AD-02 | Search a system user by username | R | P2 | @regression | Automated |
| AD-03 | A new ESS user can log in | X | P1 | @regression | Automated |
| AD-04 | Delete a system user | R | P2 | @regression | Automated |
| AD-05 | Password rules are enforced on the form | V | P2 | @regression | Automated |
| AD-06 | Create, edit and delete a job title | R | P3 | @regression | Automated |
| AD-07 | A disabled user cannot log in (message: "Account disabled") | X | P1 | @regression | Automated |
| AD-08 | Job title name is required | V | P3 | @regression | Automated |
| AD-09 | Add User requires its mandatory fields | V | P2 | @regression | Automated |
| AD-10 | Duplicate username is flagged on the form | N | P2 | @regression | Automated |

## 5. Leave

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| LV-01 | Admin adds a leave entitlement | R | P1 | | Planned |
| LV-02 | Employee applies for leave and sees it as pending | X | P1 | | Planned |
| LV-03 | Admin approves the request, employee sees it as scheduled | X | P1 | | Planned |
| LV-04 | Employee cancels a leave request | R | P2 | | Planned |
| LV-05 | Applying beyond the balance is rejected | N | P2 | | Planned |
| LV-06 | Filter leave requests by date and status | R | P3 | | Planned |

## 6. My Info

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| MI-01 | ESS user edits own contact details and they persist | R | P2 | @regression | Automated |
| MI-02 | ESS user uploads a profile picture (upload accepted, success toast) | R | P3 | @regression | Automated |

## 7. API

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| API-01 | Listing employees returns 200 and a data array | S | P1 | @smoke | Automated |
| API-02 | Creating an employee returns an empNumber | R | P1 | @regression | Automated |
| API-03 | Unauthenticated request is rejected | N | P2 | @regression | Automated |
| API-04 | A created employee appears in the filtered list | R | P1 | @regression | Automated |
| API-05 | An API-created employee appears in the UI | R | P2 | | Covered by PIM-04 |
| API-06 | Creating an employee without a first name is rejected | N | P2 | @regression | Automated |
| API-07 | Unauthenticated create is rejected | N | P2 | @regression | Automated |

## 8. Accessibility

| ID | Scenario | Type | Pri | Tag | Status |
|---|---|---|---|---|---|
| A11Y-01 | No new critical violations on the dashboard (BUG-001 to BUG-003 excluded) | R | P3 | @regression | Automated |
| A11Y-02 | No critical violations on the login page | R | P3 | @regression | Automated |

## Summary

| Module | Automated | Planned |
|---|---|---|
| Login | 8 | 0 |
| Navigation | 6 | 0 |
| PIM | 6 | 2 |
| Admin | 11 | 0 |
| Leave | 0 | 6 |
| My Info | 2 | 0 |
| API | 6 | 0 |
| Accessibility | 2 | 0 |
| **Total** | **41** | **8** |

Navigation counts NV-01, the four NV-02 tests and NV-03. API-05 is covered by PIM-04 (employee created through the API, found through the UI). The Playwright run reports 42 entries: these 41 tests plus the authentication setup project.