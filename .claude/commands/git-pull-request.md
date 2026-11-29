---
name: git-pull-request
description: >
  Generates a Pull Request by analyzing commits and diffs on the current branch.
  Use when the user says "PR 만들어줘", "write a PR", "summarize changes",
  "PR 내용 작성해줘", or when a branch is ready to merge into main.
allowed-tools: Bash(git log *), Bash(git diff *), Bash(git branch *), Bash(gh pr *)
---

## Branch Context

- Current branch: !`git branch --show-current`
- Commits vs main: !`git log --oneline main..HEAD`
- Changed files: !`git diff --name-status main..HEAD`
- Diff stats: !`git diff --stat main..HEAD`

# Pull Request Skill

Generate a PR from the current branch's commits and diffs, filling in
`.github/PULL_REQUEST_TEMPLATE.md`.

## Steps

### 1. Identify the target branch

Default target is `main`. If the user specifies a different base, use that instead.

### 2. Analyze commits

Use the branch context above. Categorize each commit by the types in `CLAUDE.md`:

- ✏️ Posts (`post`, files under `src/posts/`)
- ✨ Features (`feat`)
- 🐛 Fixes (`fix`)
- 💄 Design (`style`)
- ♻️ Refactoring (`refactor`)
- 🔧 Config (`config`), 📝 Docs (`docs`), chores (`chore`)

### 3. Generate PR content

Title format: `<gitmoji> <type>(<scope>): <short summary>`

- English, under 70 characters, no trailing period
- If the branch holds one commit, reuse its title
- If it holds several, pick the type of the main change

Body: follow `.github/PULL_REQUEST_TEMPLATE.md`.

- Summary explains why, not just what. Korean is fine in the body.
- Under Changes, list each change with its commit hash and tick it: `- [x] 설명 (abc1234)`
- Remove categories and sections that do not apply. Never leave an empty section.
- Add Screenshots only for UI or design changes; ask the user for the image.
- Tick a Test & Verification or Checklist item only if it was actually done in
  this session. Leave the rest unticked for the user.

### 4. Check before creating

- Scan the diff of `src/posts/` for company names, internal system names,
  figures, and leftover placeholder text such as `class="todo"`. If any appear,
  stop and tell the user before creating the PR.
- Never add `Co-Authored-By` lines.

### 5. Create the PR

```bash
gh pr create --title "<title>" --body "<body>"
```

Show the title and body to the user and wait for approval before running it.

## Guidelines

- Merge with Squash and merge so `main` keeps one commit per PR
- Always recommend the user review before merging
- Post-only changes (`✏️ post:`) may go straight to `main` without a PR
