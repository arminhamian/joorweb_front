# Admin application

**Document status: Needs Review.** This label is not an approval.

This file was empty. It now records only what `apps/admin` contains. It does not move the live panel here.

## Responsibility

`apps/admin` is a Vite React shell for language and direction preferences. The package name is `@joorweb/admin`. The live platform panel is the root Vite app (`src/platform-panel/`), not this package.

## What belongs

`apps/admin/src/app/App.tsx`, `layouts/AdminLayout.tsx`, `features/preferences/`, `routes/routes.ts`, `modules/index.ts`, and `shared/`. The only route is `/` (`shellPath`). Navigation uses `history.pushState`. There is no `react-router` dependency in this package.

## What must not

Panel login, `src/api`, store or module workflows, and any claim that this app is `panel.joorweb.com`. Do not import `apps/website` or `apps/builder`.

## Dependencies

`react`, `react-dom`, `@joorweb/shared-ui`, `@joorweb/design-tokens`. Dev: Vite 8, TypeScript ~7, oxlint.

## Entry

`apps/admin/src/main.tsx`.

## Run, build, test

| Script | Command |
|---|---|
| dev | `vite` on port 5174 (`apps/admin/vite.config.ts`) |
| build | `tsc -b && vite build` |
| lint | `oxlint` |
| typecheck | `tsc -b` |

From the repo root: `pnpm --filter @joorweb/admin <script>`. There is no test script.

## Limits

The shell marks its style as temporary (`temporary-style.ts`). Business modules in `modules/index.ts` were not re-audited as a product map. Needs Review. No API class lives in this app.
