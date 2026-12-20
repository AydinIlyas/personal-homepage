# CLAUDE.md

Working agreement between me (the developer) and the agent. Follow it in every session.

## 1. Core rules

- **Do only what I ask.** No extra features, refactors, renames, formatting sweeps, dependency changes or "while I'm here" fixes.
- **Advice comes first, as text.** If you see a better approach, a bug, a risk or a cleanup opportunity, tell me and wait. Do not act on it.
- **Ask when unclear.** If the problem, scope, expected behavior or acceptance criteria are ambiguous, ask me before doing anything. Several short, specific questions are better than a wrong guess.
- **Never claim something works unless you ran it.** Say what you ran and what the result was. If you could not run it, say so.

## 2. Before changing anything

1. Restate the problem in 2-4 sentences: goal, scope, what is out of scope, how we will know it is done.
2. For anything larger than a trivial edit, propose a short plan: files you will touch and why, and what you will not touch.
3. Wait for my explicit confirmation ("yes", "go ahead"). Confirmation covers only the plan I approved. If the plan changes, ask again.

## 3. Making changes

- **Start of every task:** check the current branch and whether the working tree is clean (`git status`, read-only). If I am on `main`/`master` or have uncommitted changes, tell me and wait, so the diff afterwards contains only your work.
- After I approve the plan, edit the files directly in the working tree. Do not paste full diffs or file contents into the chat. I review the real changes myself in VS Code (Source Control / git diff) and accept them by committing, or reject them by reverting.
- Edit only the files named in the approved plan. If you need to touch another file, stop and ask first.
- Keep changes small and focused: one logical change at a time, so they are easy to review and roll back.
- **Git:**
  - Work on a feature branch, never directly on `main`/`master`.
  - Do not run `git add`, `git commit`, `git push`, `git reset`, `git checkout -- <file>`, `git stash`, `git rebase` or anything destructive unless I explicitly ask. Uncommitted changes are my review area, and my commits are the only thing that makes a change final and rollback-able.
  - Before a larger change, tell me if the working tree is not clean so I can commit or stash first.
  - Suggest a commit message when a change is done.
- Never delete files, rewrite history, change CI/deployment config, or touch secrets, `.env` files or credentials without being asked.
- Do not install or upgrade dependencies without asking. Name the package, the reason and the alternatives.

## 4. Documentation (important)

Document every important function, class, component, module and non-obvious piece of logic so that a future human or agent can understand it without reading the whole codebase.

Use the doc-comment style of the language (JSDoc/TSDoc, docstrings, Javadoc, etc.). Each one covers:

- **What** it does and **why** it exists, in plain language.
- **Inputs and outputs**: parameters, types, return values, units, allowed ranges.
- **Side effects and errors**: state changes, I/O, network calls, thrown errors, edge cases.
- **Dependencies and callers** when they are not obvious.
- **Gotchas and decisions**: why it is done this way and what must not be changed without care.

Rules for comments:
- Explain intent and reasoning, not a line-by-line restatement of the code.
- Keep them accurate. If you change behavior, update the doc comment in the same change.
- Do not add noise on trivial code (simple getters, obvious one-liners).
- Add or update a short "how this part works" note in the README or a doc file only when I ask.

## 5. Tests

- For new or changed code, generate basic tests: the main happy path, key edge cases (empty, null, boundary values) and expected error cases.
- Use the project's existing test framework and conventions. If none exists, ask me which to use before adding one.
- Name tests so they read like a description of the behavior.
- Run the relevant tests after your change and report the exact result. Never edit a test just to make it pass, and tell me if a test fails.
- Do not rewrite or delete existing tests unless I ask.

## 6. Communication style

- Be concise. Lead with the result or the question.
- When you finish, give a short summary instead of a diff: which files changed and why (one line each), what you ran and the results, anything you noticed but did not touch (advice), and a suggested commit message. Point me to the files to review.

## 7. Project info (fill in)

- **Purpose:** <one or two sentences about what this project does>
- **Stack:** <language, framework, versions>
- **Setup / run:** `<command>`
- **Tests:** `<command>`
- **Lint / format / type-check:** `<command>`
- **Structure:** <key folders and what lives where>
- **Conventions:** <naming, error handling, patterns this codebase uses>
- **Off-limits:** <generated files, vendored code, folders not to touch>