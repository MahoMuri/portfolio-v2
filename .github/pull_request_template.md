<!--
  Guide for filling out this template:

  - Keep it tight and scannable: bullets over paragraphs.
  - Group Highlights by area (e.g. "### Home" / "### Toolchain").
  - Be specific in How to test: list steps or scenarios a reviewer
    can actually run.
  - Mention anything the reviewer needs to know in Notes (env vars,
    data files to fill in, noise in the diff, etc.).
  - Delete this guide and any empty sections before opening the PR.
-->

## Summary

<One or two sentences: what this PR changes and why. Reference the issue if applicable.>

- Branch: `<head> -> <base>`
- Commits: `<n> commits, +<x> / -<y> lines`

## Highlights

### <Area>

- <What changed and why>
- <Behavior or files affected>

### <Area>

- <…>

## Why

<The problem this PR solves and why this approach. 2–3 sentences max.>

## How to test

<Copy-paste runnable commands. Example:>

```bash
corepack enable
yarn install
yarn dev   # serves on http://localhost:3300
```

- [ ] <Step 1 — what to check>
- [ ] <Step 2 — what to check>
- [ ] <Step 3 — what to check>

Quality gates:

```bash
yarn lint
yarn format:check
yarn build && yarn start
```

## Notes

- <Anything the reviewer needs to know>
