## Summary

Adds a default GitHub pull request template and finishes housekeeping left
over from the homepage rebuild: removed create-next-app placeholder SVGs and
replaced the default favicon.

## Highlights

### PR template

- New `.github/pull_request_template.md` pre-fills every PR with Summary /
  Highlights / Why / How to test / Notes sections.
- Includes hidden guidance comments (tone, section grouping, checklist usage,
  quality gates) and repo-accurate commands — `yarn dev` on port 3300,
  `yarn lint`, `yarn format:check`, `yarn build`.
- Formatting verified with the repo's Prettier config.

### Asset cleanup

- Deleted unused boilerplate SVGs from `public/`: file, globe, next, vercel,
  window.
- Replaced the default Next.js favicon with a custom 16/32px site icon.

## Why

PRs previously opened with an empty body. Standardizing the format makes
reviews faster and forces contributors to state how to test. The asset
cleanup removes dead files that shipped only with create-next-app.

## How to test

This branch has no runtime changes — the build should be unaffected:

```bash
yarn lint
yarn format:check
yarn build && yarn start
```

Checklist:

- [ ] Template renders with correct sections and guidance when opening a PR
- [ ] Site favicon still appears in the browser tab and is crisp at 16px
- [ ] No references to the removed SVGs anywhere in the codebase
- [ ] Build passes

## Notes

- `.github/pull_request_template.md` applies to the default branch (`main`)
  once merged; until then only PRs opened on this branch preview it.
- Nothing was committed — the commit message is ready to use.
