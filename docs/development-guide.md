# Development guide

**وضعیت سند: Needs Review.** This label is not an approval.

Commands below are the scripts in the package manifests of this working tree. A script that is not listed does not exist. The root test command is Unknown.

## Prerequisites

- Node.js `>=18` (`package.json` `engines`). Never Node.js 16. The 8 Dec 2026 production panel build used Node v24.19.0.
- pnpm `12.18.0` (`packageManager`). The same version was used for that publish.
- The install is `pnpm install --frozen-lockfile` from the repository root.

There is no `.env` file in the tree. The Vite client reads `VITE_API_BASE_URL` when it is set. If it is absent, `src/api/config.ts` uses `https://api.joorweb.ir`. Do not invent other hosts. Do not commit a secret.

## Root Vite app (live panel and a landing)

| | |
|---|---|
| Responsibility | Platform panel, panel login, and a marketing landing on the same Vite server. This is the app that `pnpm build` publishes as the panel. |
| Belongs here | `src/platform-panel/`, `src/components/`, `src/login/`, `src/panel-login/`, `src/api/`, `src/landing/`, `src/styles/`. |
| Must not | A second HTTP client, a second panel shell, business numbers that the API did not return, shared-UI palette values. |
| Dependencies | `react`, `react-dom`, `react-router-dom`, `@tanstack/react-query`, `@joorweb/shared-ui`, `gsap`, `lenis`. |
| Entry | `index.html`, `src/App.tsx`. |
| Run alone | `pnpm dev` from the root. Vite’s default port is 5173. `vite.config.ts` sets the HMR websocket host to `[::1]` because of an IPv4 clash on 5173. Do not restart an existing server on 5173 unless the person asked. Dev login: `http://localhost:5173/login` only while `import.meta.env.DEV` is true. |
| Build | `pnpm build` (`tsc -b && vite build`). Output: `dist/`. |
| Typecheck and lint | `pnpm typecheck`, `pnpm lint` (oxlint). |
| Preview | `pnpm preview`. |
| Test | Files under `checks/` use `node:test` and `happy-dom`. Root `package.json` has no `test` script. The exact command line is not written in the repo. Unknown. |

`http://localhost:5173/` is the landing in dev, because `localhost` is not the production login host. `https://panel.joorweb.com/` resolves as the login context. Detail: [../frontend-knowledge/applications/unified-login.md](../frontend-knowledge/applications/unified-login.md).

## `apps/website` (`@joorweb/website`)

| | |
|---|---|
| Responsibility | Next.js company website. One Persian RTL landing. Record: [../frontend-knowledge/applications/website.md](../frontend-knowledge/applications/website.md). |
| Belongs here | Landing sections, landing CSS, landing copy. |
| Must not | Panel login, admin workflows, storefront rendering, Puck, the panel API session. |
| Dependencies | `next` 16.4.6, `react`, `react-dom`, `@joorweb/shared-ui`, `gsap`, `lenis`. |
| Entry | `apps/website/src/app/layout.tsx`, `apps/website/src/app/page.tsx`. |
| Run alone | `pnpm --filter @joorweb/website dev` → port 3100. |
| Build | `pnpm --filter @joorweb/website build` (`next build`). `next.config.ts` sets `output: 'standalone'`. There is no `start` script. |
| Test | No test script. |
| Typecheck and lint | `typecheck`, `lint`. |

The root Vite app also renders a landing. They are two implementations. Which one is the deployed `joorweb.com` tree was not re-checked on 9 Dec 2026. Unknown. Do not publish this app while publishing the panel.

## `apps/admin` (`@joorweb/admin`)

| | |
|---|---|
| Responsibility | A separate Vite shell with language and direction preferences. It is not the live platform panel. Record: [../frontend-knowledge/applications/admin.md](../frontend-knowledge/applications/admin.md). |
| Belongs here | That shell only, until a decision moves real panel work here. |
| Must not | Be described as `panel.joorweb.com`. Do not copy the root panel into this app without an explicit ask. |
| Dependencies | `react`, `react-dom`, `@joorweb/shared-ui`, `@joorweb/design-tokens`. No router package and no API client. |
| Entry | `apps/admin/src/main.tsx` → `apps/admin/src/app/App.tsx`. |
| Run alone | `pnpm --filter @joorweb/admin dev` → port 5174. |
| Build | `pnpm --filter @joorweb/admin build` (`tsc -b && vite build`). |
| Test | No test script. |
| Route | `/` only (`apps/admin/src/routes/routes.ts`). |

## `apps/builder` (`@joorweb/builder`)

| | |
|---|---|
| Responsibility | Local editor chrome (toolbar, inspector, navigator, overlay, drag handle, viewport switcher, selection outline, placeholders). Record: [../frontend-knowledge/applications/builder.md](../frontend-knowledge/applications/builder.md). |
| Belongs here | Editor-only controls. |
| Must not | Public page rendering, Puck imports (Puck is not installed), panel business data. |
| Dependencies | None in `package.json`. The check script uses rolldown from the root install. |
| Entry | There is no application entry and no dev server. |
| Run alone | Cannot. No `dev` script. |
| Build | No `build` script. |
| Test | `pnpm --filter @joorweb/builder check` runs `node ./src/run-checks.mjs`. |

## `packages/shared-ui` (`@joorweb/shared-ui`)

| | |
|---|---|
| Responsibility | Headless catalog components. The consumer owns color, size, radius, font, and shadow. |
| Belongs here | One behavior per folder, with that folder’s CSS. |
| Must not | Brand hex, a page workflow, an API call, a default palette. |
| Dependencies | `@joorweb/design-tokens`. Peer: `react`, `react-dom`. |
| Entry | `packages/shared-ui/src/index.ts`, which re-exports `src/components/index.ts`. |
| Run alone | No dev server. |
| Build | No `build` script. |
| Test | `pnpm --filter @joorweb/shared-ui check`. |
| Typecheck | `pnpm --filter @joorweb/shared-ui typecheck`. |

Inventory and the stale “not implemented” sentences: [../frontend-knowledge/design-system/components.md](../frontend-knowledge/design-system/components.md). Package readme: [../packages/shared-ui/README.md](../packages/shared-ui/README.md).

## `packages/design-tokens` (`@joorweb/design-tokens`)

| | |
|---|---|
| Responsibility | Token ids and theme checks. Semantic mappings are empty, so shared UI does not paint from a semantic color. |
| Belongs here | Registry, theme checks, CSS build of tokens. |
| Must not | React, a second brand palette, an application import. |
| Entry | `packages/design-tokens/src/index.ts`. |
| Run alone | No UI. |
| Build | `pnpm --filter @joorweb/design-tokens build` (typecheck, theme checks, registry checks, CSS build). |
| Test | `check:themes` and `check:registry`. No test-framework script. |

Detail: [../packages/design-tokens/README.md](../packages/design-tokens/README.md).

## `packages/shared-config` (`@joorweb/shared-config`)

Exports `./tsconfig.base.json` only. No scripts. It is not an application and not a component library.

## Turborepo

`turbo.json` knows `build`, `dev`, `lint`, and `typecheck`. Root scripts do not call `turbo`. Whether `pnpm exec turbo run build` is the supported entry was not recorded as a team command. Needs Review. Prefer the package scripts above until that is decided.

## Tests that exist

| Place | What runs |
|---|---|
| `checks/**/*.test.ts` | `node:test` + `happy-dom`. No root script. Command Unknown. |
| `@joorweb/shared-ui` | `check` |
| `@joorweb/builder` | `check` |
| `@joorweb/design-tokens` | `check:themes`, `check:registry` |

Do not add Vitest because the rules list it. It is Proposed there and it is not installed.

## Work method

Docs first when the behavior is not already written. Then code, only for a confirmed contract. Then the dependency check. Then record the decision without an Approved label. Then the relevant check. Then update the page doc and [implementation-status.md](implementation-status.md).

## Hard limits

Same list as [agent-guide.md](agent-guide.md): no git write without an explicit ask, keep the dirty working tree, no guessed API, no fake success, backend and server config out of scope unless explicitly requested, no production change without an explicit ask.
