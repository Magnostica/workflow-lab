---
name: ci-failure
description: Diagnose a red CI check on a pull request from its GitHub log, then fix it and push. Use when `gh pr checks` shows a failing check, or the user says CI failed on a PR.
---

The cause comes from the CI log on GitHub. A local run only confirms the fix.

1. **Find the PR**: the number given, or the current branch's (`gh pr view --json number,url`).
2. **Find the red run**: `gh pr checks <number> --json name,state,link`. The run id is the number after `/runs/` in
   the failing check's `link`. If checks are still pending, wait with `gh pr checks <number> --watch`.
   Done when: you have the run id of a failed check (or every check is green, in which case say so and stop).
3. **Read the log**: `gh run view <run-id> --log-failed`.
   Done when: you can name the failing step (`npm ci`, `npm run typecheck` or `npm test`, see
   `.github/workflows/ci.yml`) and quote the error lines that explain it.
4. **Fix it**: the smallest change that removes the cause. Reproduce the failure with the local command first,
   re-run it until it passes, then `npm run typecheck && npm test`, and commit locally (`fix: <cause>`).
   If the cause lies outside the repo (runner outage, network, GitHub), skip to step 6 without a fix.
5. **Push** the fix, then `gh pr checks <number> --watch`.
   Done when: `check` is green, or it is red again (then go back to step 2; after two fixes that stay red, go to step 6).
6. **Report**: the PR, the failing step, the quoted error lines, the cause in one or two sentences, and the fix as a diff
   (or why there is none).
