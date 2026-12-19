# Stability Log

## Timings (local, Chromium, 2 workers)

| Date | Run | Entries | Duration |
|---|---|---|---|
| 15 Dec 2026 | Full suite | 35 | 2m54 |
| 15 Dec 2026 | Smoke (`@smoke`) | 6 | 33 s |
| 17 Dec 2026 | Full suite | 37 | 2.0 min |
| 20 Dec 2026 | Full suite | 42 | 3m12s |
| 20 Dec 2026 | Smoke (`@smoke`) | 6 | 36 s |

## Local repeat runs

| Date | Command | Entries | Passed | Failed | Notes |
|---|---|---|---|---|---|
| 15 Dec 2026 | `--repeat-each=3 --workers=2` (before the A11Y-01 fix) | 103 | 101 | 2 | Both failures were A11Y-01 |
| 15 Dec 2026 | `A11Y-01 --repeat-each=10 --workers=2` (after waiting for loaders, before listing the defects) | 11 | 1 | 10 | All 10 failed: the now-deterministic scan exposed BUG-002 and BUG-003 |
| 15 Dec 2026 | `--repeat-each=3 --workers=2` (after A11Y-01 fix) | 103 | 103 | 0 | 100% pass rate, 7.8 min |
| 17 Dec 2026 | `--project=chromium` | 37 | 21 | 16 | Admin session lost mid-run (see flaky table). Not counted as a product failure |
| 17 Dec 2026 | `--project=chromium` after `rm -rf .auth` | 37 | 37 | 0 | 2.0 min |
| 17 Dec 2026 | `NV-03` and `MI-02` with `--repeat-each=5 --workers=2` | 11 | 11 | 0 | Both new tests stable |
| 17 Dec 2026 | `AD-08` to `AD-10`, `API-06`, `API-07` with `--repeat-each=5 --workers=2` | 26 | 26 | 0 | 1.1 min. All new validation and negative tests stable |
| 20 Dec 2026 | `--project=chromium` | 42 | 42 | 0 | 3m12s. Full suite after adding the validation and API negative tests |

## Flaky tests found

| Test | Symptom | Root cause | Fix | Status |
|---|---|---|---|---|
| MI-01 | Street 1 empty after reload | Form hydration response overwrote the typed value | Wait for the GET data response before editing | Fixed, 3/3 stable |
| A11Y-01 | Failed 2 of 3 runs, then 10 of 10 after waiting for loaders (before listing the defects) | The scan ran while dashboard widgets were loading, so it saw a varying set of real defects (BUG-002, BUG-003) | Wait for loaders; document the defects as known issues | Fixed, 10/10 stable |
| (suite-wide) | 17 Dec 2026: from test 10 of 37 onward, API calls returned 401 and authenticated UI elements were missing. Tests not needing the Admin session still passed | Admin session lost mid-run. Cause not confirmed (not reproduced; failure screenshots not inspected) | Deleted `.auth` and re-ran: 37/37 passed | Monitor. If it recurs, run `--workers=1` to find the preceding test |

## CI runs

| # | Date | Result | Duration | Failure cause (if any) |
|---|---|---|---|---|
| | | | | |

**Pass rate over the last 10 CI runs:** _ / 10 (to fill from the Actions tab)