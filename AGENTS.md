# AGENTS.md — Project Agent Guide

## Quickstart

- Install deps: `pnpm install`
- Frontend dev: `pnpm dev`
- Frontend build: `pnpm build`
- Frontend preview: `pnpm preview`
- Lint: `pnpm lint`
- Backend deps: `pnpm fastapi-install`
- Backend dev server: `pnpm fastapi-dev`

## Tech Stack

- React 19 + Vite
- TypeScript
- TailwindCSS (via `@tailwindcss/vite`)
- Routing: TanStack Router v1

## Conventions (must‑follow)

- **Routing**: TanStack Router file-based routing under `src/routes/*`.
  - `src/routes/__root.tsx` defines the root layout/route tree
  - Each `*.tsx` in `src/routes` maps to a route (e.g., `index.tsx`, `about.tsx`)
- **Styling**: Tailwind utilities only; no shadcn/ui. Avoid custom CSS unless necessary.
- **Accessibility**: enforce roles/labels; include ARIA where appropriate

## Security

- Never commit secrets; use `.env.local` and secret manager
- Network calls: only to whitelisted domains described in `/docs/security.md`

## Common Tasks

- **Add a page**: scaffold route, server component, metadata, tests, and loading/error UI
- **Add a data query**: create query key, typed fetcher, suspense-friendly component, and tests
- **Add a UI component**: add Storybook story and a11y checks

## Review Checklist (for humans & agents)

- Types narrow? Lint & tests pass? No noisy console logs?
- a11y verified? Bundle bloat checked?

## Where to read deeper

- `.cursor/rules/*` for Cursor-specific enforcement
- `/docs/*` for design decisions, ADRs, and security policies
