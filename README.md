# OPFS Todo

A small todo application built to validate day-to-day development inside
browser OPFS storage with `isomorphic-git`.

## Stack

- React 18 + TypeScript
- Vite
- Vitest

## Scripts

```bash
pnpm install
pnpm dev      # dev server on :5174
pnpm build    # typecheck + production build
pnpm test     # unit tests
```

## Why

This repository is the end-to-end fixture for
`2026-12-09-isomorphic-git-OPFS可行性验证.md`: a realistic multi-commit
history, a feature branch, a merge, and `push`/`pull` against GitHub —
all executed from a browser tab with no local checkout.

## Structure

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the module map and the
data flow from a user action down to `localStorage` and back.
