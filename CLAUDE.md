# claude_one

A plain website: HTML, CSS and TypeScript built with Vite, no UI framework. This repository is public.

## Commands

- `npm ci`: install dependencies. Run this first in a fresh clone.
- `npm run check`: everything below, in order, stopping at the first failure. CI runs the same command.
- `npm run format`: fix formatting.
- `npm run test:unit`: unit tests only. To run one file: `npx vitest run tests/unit/copyright.test.ts`.
- `npm run test:browser`: build, then test the built site in a browser at desktop and phone sizes.

Cloud sessions already have the browser, so don't run `playwright install` there.

## What counts as done

- `npm run check` passes on the final commit.
- New behaviour has a test that fails without it. Logic goes in `tests/unit`, anything a visitor sees or does goes in `tests/browser`.
- For visible changes, you have looked at a screenshot at desktop and phone width.
- The PR follows `.github/pull_request_template.md` and names anything unfinished or uncertain.

Don't get to a passing check by weakening it: no skipped or deleted tests, loosened assertions, disabled lint or type rules, or edits to the check, CI or stop hook. If a test is wrong, fix it and explain why in the PR.

## Long tasks

- Work on a branch, never directly on `main`. Commit and push after each working step, because a cloud session's files are lost when it ends.
- Keep `PROGRESS.md` on the branch: the goal, what is done, what is next, and decisions made with reasons. Read it first when resuming. Before the PR is ready for review, move what matters into its description and delete the file.
- When a detail is unclear, choose the simplest reasonable option, record it in `PROGRESS.md` and carry on. Stop and ask only when a wrong guess would be costly to undo.
- When something is blocked (a host, a key, a permission), record it, continue with work that doesn't depend on it, and report it at the end. Don't present mocked or invented results as real.

## Constraints

- Keep `typescript` on 6.0.x until `typescript-eslint` supports 7.
- Keep `@playwright/test` at exactly 1.63.0, which matches the browser in cloud sessions.
- Never commit secrets or personal data.

## Stop hook

`.claude/hooks/check-before-stop.mjs` runs the check when you finish with files that differ from `main`, and sends you back if it fails. After three failed attempts in a row it lets you stop and warns the user.
