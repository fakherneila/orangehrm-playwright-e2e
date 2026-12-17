**Title: Stale Copilot contributor displayed on repository homepage despite clean Insights graph and REST API**

Hello,

Repository: https://github.com/fakherneila/orangehrm-playwright-e2e

I previously removed Copilot's co-author attribution from my repository's Git history and force-pushed the cleaned history to `main`.

I verified the following:

1. `git log --all` contains no Copilot references.
2. The REST contributors endpoint returns only `fakherneila`.
3. The REST contributor statistics endpoint returns only `fakherneila`.
4. Insights → Contributors displays only `fakherneila`.
5. However, the repository homepage Contributors sidebar still displays `Copilot`.

The discrepancy is also reproducible through the public homepage sidebar endpoint:

`https://github.com/fakherneila/orangehrm-playwright-e2e/contributors_list?current_repository=orangehrm-playwright-e2e&deferred=true`

Could someone from GitHub investigate and refresh/rebuild the repository homepage contributor list?

It appears that the homepage sidebar is retaining outdated contributor information independently of the actual contributor statistics.

Thank you.
