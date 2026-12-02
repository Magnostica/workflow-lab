# workflow-lab

A practice repo for learning the Claude Code + GitHub + VS Code workflow.
It is a **kata collection**: small, independent TypeScript exercises, each with its own tests.
The owner is learning — explain new tools/concepts briefly when they come up.

## Kata conventions
- Each kata lives in `katas/<kata-name>/` (kebab-case) with `<kata-name>.ts`,
  `<kata-name>.test.ts` and a `README.md` holding the task description.
- Named exports only.
- Katas never import from each other.
- The user starts a new kata with `/new-kata <kata-name>`.

## Workflow
- One branch and PR per kata or concern, named `<type>/<short-description>`
  (types: `kata`, `docs`, `chore`, `fix`), e.g. `kata/fizzbuzz`. Never commit to `main`.
- **The user merges — never run `gh pr merge`.**
- Work is done when `npm run typecheck` and `npm test` pass.
  A PR is ready when CI is green: wait with `gh pr checks <number> --watch`.
- After the user says a PR is merged: verify it, `git switch main`,
  `git pull --ff-only`, `git branch -d <branch>` (never `-D`).

## Ask first (explicit OK required)
Risk rungs: 1 look · 2 local · 3 shared · 4 hard to undo.
- Every rung 3 command: anything that touches GitHub or is visible to others
  (`gh pr comment`, `gh issue create`, …). Exception: `git push` of a feature
  branch and `gh pr create` need no OK; the user reviews on the PR.
- Every rung 4 command: `reset --hard`, `push --force`, `branch -D`, `rebase`,
  `clean -f`, discarding uncommitted changes
- Installing or removing packages (`npm install <pkg>`, `npm uninstall`)
Rung 1–2 (reading, local commits, tests, typecheck) need no approval.
