---
name: new-kata
description: "Start a new kata on its own branch: README, tests, implementation, local commit."
argument-hint: <kata-name> [task description]
disable-model-invocation: true
---

Arguments: `$ARGUMENTS`. The first word is the kata name. Anything after it is the task.

Follow the kata conventions in `CLAUDE.md`. Each step ends on its **done when**.

1. **Check the name.** It is kebab-case and starts with a letter (`^[a-z][a-z0-9]*(-[a-z0-9]+)*$`),
   `katas/<name>/` does not exist, and no branch `kata/<name>` exists locally or on `origin`
   (`git branch -a --list '*kata/<name>'`).
   Done when: all three hold. If one fails, say which one and stop.
2. **Branch from an up-to-date main.** `git status --porcelain` must be empty. If it isn't, show it and stop.
   Then: `git switch main`, `git pull --ff-only`, `git switch -c kata/<name>`.
   Done when: `git branch --show-current` prints `kata/<name>` and `main` matches `origin/main`.
3. **Get the task.** If the arguments held no task, ask me for it and wait for my answer.
   Done when: you have a task you can turn into concrete input → output examples.
4. **Write `README.md`**: a `# <name>` heading, the rules as bullets, at least one example
   (same shape as `katas/slugify/README.md`).
5. **Write the tests first** in `<name>.test.ts`: one `it` per rule and edge case in the README,
   importing from `./<name>`. The export name is the camelCase of the kata name (`roman-numerals` → `romanNumerals`).
   Run `npx vitest run katas/<name>`.
   Done when: the tests are **red**, failing for the right reason (missing behaviour, not a typo).
6. **Implement** `<name>.ts` with a named export.
   Done when: `npx vitest run katas/<name>`, `npm run typecheck` and `npm test` are all green.
7. **Commit locally**: `git add katas/<name>`, then `git commit -m "kata: add <name>"`.
   Done when: `git status --porcelain` is empty.
8. **Push and open the PR** without asking: I review the kata on the PR.
   `git push -u origin kata/<name>`, then `gh pr create --base main` with title `kata: add <name>` and a body
   holding the rules, the red → green evidence and the test count.
   Then `gh pr checks <number> --watch`; when it's red, use the `ci-failure` skill.
   Done when: `check` is green. Report the PR link and any choices you made beyond the task (e.g. edge-case rules).
   The PR is mine to merge.
