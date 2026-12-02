---
name: ci-failure
description: Diagnose a red CI check on a pull request from its GitHub log, then propose a fix. Use when `gh pr checks` shows a failing check, or the user says CI failed on a PR.
---

The cause comes from the CI log on GitHub. A local run only confirms the fix.

1. **Find the PR**: the number given, or the current branch's (`gh pr view --json number,url`).
2. **Find the red run**: `gh pr checks <number> --json name,state,link`. The run id is the number after `/runs/` in
   the failing check's `link`. If checks are still pending, wait with `gh pr checks <number> --watch`.
   Done when: you have the run id of a failed check (or every check is green, in which case say so and stop).
3. **Read the log**: `gh run view <run-id> --log-failed`.
   Done when: you can name the failing step (`npm ci`, `npm run typecheck` or `npm test`, see
   `.github/workflows/ci.yml`) and quote the error lines that explain it.
4. **Report**: the PR and the check (`check`), the failing step, the quoted error lines, and the cause in one or two sentences.
5. **Propose a fix**: the files and the change, as a diff, and the local command that reproduces the failure. Then wait.
6. **On my OK to fix**: apply it, re-run the failing command locally until it passes, then `npm run typecheck && npm test`,
   and commit locally.
7. **Stop before pushing.** Ask for my OK to `git push`. After the push, `gh pr checks <number> --watch` until `check` is green.
   Done when: the check is green, or it is red again (then go back to step 2).
