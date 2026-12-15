# Stability Log

## Timings (local, Chromium, 2 workers, 15 Dec 2026)

| Run | Entries | Duration |
|---|---|---|
| Full suite | 35 | 2m54 |
| Smoke (`@smoke`) | 6 | 33 s |

## Local repeat runs

| Date | Command | Entries | Passed | Failed | Notes |
|---|---|---|---|---|---|
| 15 Dec 2026 | `--repeat-each=3 --workers=2` (after A11Y-01 fix) | 103 | 103 | 0 | 100% pass rate, 7.8 min |

## Flaky tests found

| Test | Symptom | Root cause | Fix | Status |
|---|---|---|---|---|
| MI-01 | Street 1 empty after reload | Form hydration response overwrote the typed value | Wait for the GET data response before editing | Fixed, 3/3 stable |
| A11Y-01 | Failed 2 of 3 runs, then 10 of 10 after waiting for loaders (before listing the defects) | The scan ran while dashboard widgets were loading, so it saw a varying set of real defects (BUG-002, BUG-003) | Wait for loaders; document the defects as known issues | Fixed, 10/10 stable |

## CI runs

| # | Date | Result | Duration | Failure cause (if any) |
|---|---|---|---|---|
| | | | | |

**Pass rate over the last 10 CI runs:** _ / 10 (to fill from the Actions tab)