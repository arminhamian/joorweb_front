# Builder application

**Document status: Needs Review.** This label is not an approval.

This file was empty. It records `apps/builder` as it is. The target architecture names Puck. This package does not depend on Puck.

## Responsibility

Local editor chrome for a visual builder that is not a running application yet. Package name `@joorweb/builder`.

## What belongs

`src/editor-toolbar/`, `src/block-inspector/`, `src/block-navigator/`, `src/block-placeholder/`, `src/canvas-overlay/`, `src/drag-handle/`, `src/viewport-switcher/`, `src/selection-outline/`, plus `src/checks.ts` and `src/run-checks.mjs`.

## What must not

Public website rendering, storefront rendering, panel data, API calls, and a Puck dependency added without an explicit ask. The check script rejects hex colors and `px` lengths in its own `.ts` and `.tsx` sources.

## Dependencies

`package.json` has no `dependencies` and no `devDependencies`. The check loads rolldown from the root `node_modules/.pnpm` tree. That coupling is observed. Needs Review.

## Entry

There is no `main`, no `index.html`, and no router.

## Run, build, test

| Script | Command |
|---|---|
| typecheck | `tsc -p tsconfig.json --noEmit` |
| check | `node ./src/run-checks.mjs` |

There is no `dev` script and no `build` script. The app cannot be run alone.

## Limits

Page schema and page blocks packages are not in the repo. Builder editor controls are not shared page blocks. Status of the product editor: Partially Implemented as these pieces, Planned as a Puck editor. See [../../docs/implementation-status.md](../../docs/implementation-status.md).
