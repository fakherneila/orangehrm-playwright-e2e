# Stability Log

## Timings (local, Chromium, 2 workers, 15 Dec 2026)

| Run | Entries | Duration |
|---|---|---|
| Full suite | 35 | 2m54 |
| Smoke (`@smoke`) | 6 | 33 s |

## Local repeat runs

| Date | Command | Entries | Passed | Failed | Notes |
|---|---|---|---|---|---|
| 17 Dec 2026 | `npx playwright test --project=chromium` (after `rm -rf .auth`) | 37 | 37 | 0 | 2.0 min |
| 17 Dec 2026 | `--project=chromium` after `rm -rf .auth` | 37 | 37 | 0 | 2.0 min. Preceded by one run that lost the Admin session mid-run (see below) |
| 17 Dec 2026 | `NV-03` and `MI-02` with `--repeat-each=5 --workers=2` | 11 | 11 | 0 | Both new tests stable |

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