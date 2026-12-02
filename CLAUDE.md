# workflow-lab

A practice repo for learning the Claude Code + GitHub + VS Code workflow.
It is a **kata collection**: small, independent TypeScript exercises, each with its own tests.
The owner is learning — explain new tools/concepts briefly when they come up.

## Kata conventions
- Each kata lives in `katas/<kata-name>/` (kebab-case) with `<kata-name>.ts`,
  `<kata-name>.test.ts` and a `README.md` holding the task description.
- Named exports only.
- Katas never import from each other.

## Commands
- `npm test`            — run all tests once
- `npm run test:watch`  — re-run tests on save
- `npm run typecheck`   — `tsc --noEmit`
- Run a single kata: `npx vitest run katas/<kata-name>`

Before saying work is done: `npm run typecheck` and `npm test` both pass.

## Workflow
- Never commit to `main`. Branch per change: `<type>/<short-description>`
  (types: `kata`, `docs`, `chore`, `fix`), e.g. `kata/fizzbuzz`.
- One kata (or one concern) per branch and PR.
- Changes reach `main` only via pull request. **The user merges — never run `gh pr merge`.**
- A PR is only ready when CI is green. CI (`.github/workflows/ci.yml`) runs
  `npm ci`, typecheck and tests; the required check is named `check`.
  - Wait for it: `gh pr checks <number> --watch`
  - If it fails, read the CI log (don't guess from local runs):
    `gh run view <run-id> --log-failed`
  - Fix, push, and check again before calling the PR ready.
- After the user says a PR is merged: verify it, `git switch main`,
  `git pull --ff-only`, `git branch -d <branch>` (never `-D`).

## Ask first (explicit OK required)
Risk rungs: 1 look · 2 local · 3 shared · 4 hard to undo.
- Every rung 3 command: anything that touches GitHub or is visible to others
  (`git push`, `gh pr create`, `gh pr comment`, …)
- Every rung 4 command: `reset --hard`, `push --force`, `branch -D`, `rebase`,
  `clean -f`, discarding uncommitted changes
- Installing or removing packages (`npm install <pkg>`, `npm uninstall`)
Rung 1–2 (reading, local commits, tests, typecheck) need no approval.
