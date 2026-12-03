
# OrangeHRM — Test Case Catalog

Priority:
- P1: Critical
- P2: Important
- P3: Optional

Types:
- S: Smoke
- R: Regression
- N: Negative
- V: Validation
- X: Cross-user workflow

## 1. Login and Session

| ID | Scenario | Type | Priority |
|---|---|---|---|
| LG-01 | Valid credentials open dashboard | S | P1 |
| LG-02 | Invalid username shows error | N | P1 |
| LG-03 | Invalid password shows error | N | P1 |
| LG-04 | Empty credentials show validation | V | P1 |
| LG-05 | Password field masks characters | R | P3 |
| LG-06 | Logout redirects to login | R | P1 |
| LG-07 | Forgot password opens reset page | R | P3 |
| LG-08 | Session survives page reload | R | P2 |

## 2. Navigation and Dashboard

| ID | Scenario | Type | Priority |
|---|---|---|---|
| NV-01 | Admin sees expected modules | S | P2 |
| NV-02 | Menu items open correct pages | R | P2 |
| NV-03 | Sidebar search filters menu | R | P3 |

## 3. PIM — Employees

| ID | Scenario | Type | Priority |
|---|---|---|---|
| PIM-01 | Add employee with required fields | S | P1 |
| PIM-02 | Add employee with login details | R | P2 |
| PIM-03 | First and last name are required | V | P1 |
| PIM-04 | Search finds newly created employee | R | P1 |
| PIM-05 | Edited details persist after reload | R | P1 |
| PIM-06 | Deleted employee disappears from list | R | P1 |
| PIM-07 | Duplicate employee ID is rejected | N | P2 |
| PIM-08 | Filter employees by status or job title | R | P3 |

## 4. Admin — System Users

| ID | Scenario | Type | Priority |
|---|---|---|---|
| AD-01 | Create system user with ESS role | R | P1 |
| AD-02 | Search system user by username | R | P2 |
| AD-03 | Disabled user cannot log in | X | P1 |
| AD-04 | Delete system user | R | P2 |
| AD-05 | Password rules are enforced | V | P2 |
| AD-06 | Create, edit and delete job title | R | P3 |

## 5. Leave

| ID | Scenario | Type | Priority |
|---|---|---|---|
| LV-01 | Admin adds leave entitlement | R | P1 |
| LV-02 | Employee applies for leave | X | P1 |
| LV-03 | Admin approves leave request | X | P1 |
| LV-04 | Employee cancels leave request | R | P2 |
| LV-05 | Applying beyond balance is rejected | N | P2 |
| LV-06 | Filter leave requests | R | P3 |

## 6. My Info

| ID | Scenario | Type | Priority |
|---|---|---|---|
| MI-01 | Employee edits contact details | R | P2 |
| MI-02 | Employee uploads profile picture | R | P3 |

## 7. API

| ID | Scenario | Type | Priority |
|---|---|---|---|
| API-01 | List employees returns expected response | S | P1 |
| API-02 | API-created employee appears in UI | R | P1 |
| API-03 | Unauthenticated API request is rejected | N | P2 |

## 8. Accessibility

| ID | Scenario | Type | Priority |
|---|---|---|---|
| A11Y-01 | No critical accessibility violations on login and dashboard | R | P3 |
