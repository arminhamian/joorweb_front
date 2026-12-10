# Agent guide

**وضعیت سند: Needs Review.** This label is not an approval. Nothing in this file is Approved.

A new agent can start here and continue from the working tree without an earlier chat. Deeper contracts stay in the files this guide links. If a fact is not in the tree or in a recorded publish note, it is Unknown or Needs Review. Do not invent endpoints, enums, samples, or product decisions.

## What Joorweb is

Joorweb (جوروب) is an AaaS platform. It is a business system that includes CRM and ERP. The store builder is one piece, not the product. The Persian product description is [joorweb.md](joorweb.md). The frontend in this repository is the company website, the platform panel, a separate admin shell that is not the live panel, and builder pieces. A customer storefront app is not in the tree.

## Goals of this tree

Ship one platform panel from the root Vite app, keep one shell, take permissions from the login payload, and call the HTTP API only through the central client. Shared UI stays headless. Pages own paint. Do not show success, money, or stock that the server did not confirm.

## Architecture in one pass

The target architecture is four apps (`website`, `admin`, `builder`, `storefront`) and four packages (`ui`, `design-tokens`, `page-schema`, `page-blocks`), pnpm workspaces, and Turborepo. That target is [../frontend-knowledge/architecture/project-structure.md](../frontend-knowledge/architecture/project-structure.md). It is not a description of this checkout.

The checkout that was published, and that this audit read on 9 Dec 2026, is:

- Root package `joorweb`: Vite + React + TypeScript. It mounts the marketing landing and the platform panel. This is the panel that was built with `pnpm build` (`tsc -b && vite build`).
- `apps/website`: Next.js company site, port 3100. A second landing, not the panel.
- `apps/admin`: a separate Vite shell on port 5174. It is not `panel.joorweb.com`.
- `apps/builder`: local editor components and a check script. Puck is not a dependency. There is no `dev` or `build` script.
- `apps/storefront`: absent. Planned.
- `packages/shared-ui`: the shared catalog. The target name `packages/ui` is not the folder name.
- `packages/design-tokens`: token source. Semantic color mappings are empty.
- `packages/shared-config`: a base tsconfig export only.
- `packages/page-schema` and `packages/page-blocks`: absent.
- `config/`: absent. Lint is root `.oxlintrc.json` (oxlint), not the ESLint/Tailwind config tree in the target doc.
- `checks/`: Node’s built-in test runner plus `happy-dom`. There is no root `test` script.
- `frontend-knowledge/`: standards, API catalog, and page docs. Page and API docs stay Needs Review.
- `docs/`: product text and these handoff docs.

`pnpm-workspace.yaml` includes `.`, `apps/*`, and `packages/*`. `turbo.json` defines `build`, `dev`, `lint`, and `typecheck`. The root `package.json` does not call Turbo. Turbo is a root devDependency.

## Stack that is actually installed

From the package manifests in this tree:

| Concern | In the rules | In this tree |
|---|---|---|
| UI | React | React 19 in root, website, admin, shared-ui |
| Language | TypeScript | TypeScript ~7.0.2 |
| Website | Next.js | `apps/website`, Next 16.4.6 |
| Panel | React + Vite | Root Vite app. `apps/admin` is a second Vite app and is not the live panel |
| Builder | React + Vite + Puck | Local components only. Puck is not installed. No Vite app |
| Styling | Tailwind and shadcn | Not dependencies. CSS files. Shared UI reads custom properties and does not ship a palette |
| Server state | TanStack Query | `@tanstack/react-query` on the root app, used by the stores and modules lists |
| Client state | Zustand | Not installed. Panel chrome and the sample database are React state |
| Forms | React Hook Form + Zod | Not installed. Forms are local |
| Monorepo | pnpm + Turborepo | Both present. Root scripts do not invoke Turbo |
| Tests | Vitest, Testing Library, Playwright | Not installed. `node:test` and `happy-dom` |

Node.js 16 is forbidden. `package.json` `engines.node` is `>=18`. `packageManager` is `pnpm@12.18.0`. The 8 Dec 2026 panel publish used Node v24.19.0 and pnpm 12.18.0. This audit’s OpenAPI parse ran on Node v24.22.3. That version is the machine that read the spec. It is not a second production pin.

## Repo layout that matters

```text
joorweb/
├── src/                      root Vite app: landing, login, panel, src/api
├── apps/website/             Next.js landing
├── apps/admin/               unused-by-production Vite shell
├── apps/builder/             editor pieces, check script
├── packages/shared-ui/
├── packages/design-tokens/
├── packages/shared-config/
├── checks/                   node:test files
├── frontend-knowledge/
├── docs/
├── package.json              root scripts: dev, build, lint, preview, typecheck
├── pnpm-workspace.yaml
├── turbo.json
└── vite.config.ts
```

Entry of the root app: `index.html` → Vite → `src/App.tsx` → `PanelRoutes` in `src/platform-panel/panelAppRoutes.tsx`.

## How to work

1. Read the page or API doc that already exists. Extend it. Do not open a second doc for the same subject.
2. Confirm the feature in the working tree before changing code.
3. Dependencies: reuse a shared component before adding a parallel one. Add a package only when the person asked and the existing rule for new dependencies is followed. Tailwind, shadcn, Zustand, Zod, React Hook Form, Puck, and Vitest are named in the rules and are not installed. Do not install them as part of an unrelated fix.
4. Record a decision in the existing decisions file. Do not mark it Approved.
5. Implement only a feature whose contract is already in OpenAPI or an existing Needs Review API doc. No guessed body, no fake success, no fake business numbers.
6. Run the check that belongs to the change. The root test command is Unknown: `package.json` has no `test` script.
7. Update the page doc and [implementation-status.md](implementation-status.md). Leave Needs Review in place.

## Rules that the code already follows

- One panel shell for the live panel: `PlatformPanel`. `apps/admin` has a different `AdminLayout`. Do not treat that as the production shell.
- Permissions come from the selected login area (`Area.modules`). Menu nodes are display, not execution permission. Frontend hiding is not backend authorization. `src/platform-panel/permissionResolution.ts`.
- Module registry: `src/platform-panel/moduleRegistry.tsx`. A registry row is not a permission. The visible title comes from the area.
- Super admin in this panel is `username === 'super_admin'` (`src/platform-panel/superAdmin.ts`). It is not `users.id = 1`. Some API descriptions still say platform user 1. That wording is the spec text. The panel gate in this tree is the username check. Needs Review. Do not switch the code to `users.id` unless a new decision says so.
- Session: `localStorage` key `joorweb.panel.session.v1`. Logout clears that key and navigates to `/login`. Cookie and BFF remain pending in the API decisions. Do not delete the key as if BFF had shipped.
- One API class per resource, methods on that class, central client in `src/api`. Pages call `StoresApi`, `ModulesApi`, or `authLogin`. They do not call `fetch` themselves. `StoreCatalogSelectionsApi` exists and no page calls it.
- `authLogin` is a function, not a class. That is a mismatch with the class rule. Do not add a second login path to “fix” the shape unless the person asked.
- Types follow the OpenAPI docs already in `frontend-knowledge/api/`. The public spec moved on 9 Dec 2026. See the catalog note before trusting a 7 Dec field list.
- Shared UI: no default color, size, radius, font, or shadow in the component. The consumer owns style. No CSS leak of a brand palette into the package. Reuse before a parallel component. Accessibility is part of the component, not a later coat. A search of `packages/shared-ui/src/**/*.css` on 9 Dec 2026 found no hex color, no `px` length, no `font-family`, no `box-shadow`, and no `border-radius`. `Spinner.css` sets `animation-duration: var(--jw-spinner-duration, 0.8s)`. That is a time fallback, not a color.

## Routes

Router: `src/platform-panel/panelAppRoutes.tsx`. Paths: `src/platform-panel/panelPaths.ts`.

| Path | What it is |
|---|---|
| `/login` | Login route. On `http://localhost:5173/login` in Vite dev, the form can mount. On `panel.joorweb.com`, the production registry path is `/`, and `/login` is an invalid path for that host. Detail: [../frontend-knowledge/applications/unified-login.md](../frontend-knowledge/applications/unified-login.md). |
| `/` | Landing when the host is unknown. On `panel.joorweb.com` the same resolver treats `/` as the login context. |
| `/dashboard` | Panel shell, dashboard page. Sample numbers. Contract still open. |
| `/dashboard/stores` | Store list. Cursor `afterId` is kept when a store is opened and Back is used. |
| `/dashboard/stores/:storeId` | Store detail. `storeId` is a string. Optional `store_type_code` query. |
| `/dashboard/modules` | Module catalog. Add is a dialog, not its own route. |
| `/dashboard/users` | Sample users. |
| `/dashboard/users/:userId` | Sample user. The id must match `^[1-9][0-9]{0,18}$`. |
| `/dashboard/accounting` | Sample accounting. |
| `/dashboard/assignments` | Sample assignments. Not `moduleGrant`. |
| `/dashboard/attributes` | Sample attributes. |
| `/dashboard/notifications` | Sample notifications. |
| `/dashboard/settings` | Sample settings. Not persisted. |
| `/dashboard/*` other | Not Found inside the shell. |
| `?sample-panel=1` | Dev only. Not a session and not a login call. |

`apps/website` has one Next route, the landing. `apps/admin` has one path, `/`, on its own server. Builder has no router.

## Product facts already in the tree

- Stores: `afterId` survives opening a store and Back. `store_id` on the list is a string. `total_count` stays a digit string. Search, status, and plan on the stores toolbar are visual only and API Required. Clicking the module count opens the names from that list row. `active` is shown as فعال. The response value is not rewritten.
- Modules: `ModulesApi.get`. The table shows 10 of the rows already loaded. Status filter sends `active` or `inactive` only. The name search is visual only. Description comes from the list item. Edit, deactivate, and delete open API Required dialogs and do not send a request. Add is the real `moduleAdd` form. The success sentence is shown only after HTTP 201. The add dialog is portaled to `.platform-panel`, outside `main`.
- Dashboard: still sample data. `platformDashboardGet` must not be wired just because a schema appeared. The contract is open. Needs Review.

## API

Catalog and standards: [../frontend-knowledge/api/README.md](../frontend-knowledge/api/README.md). Inventory: [../frontend-knowledge/api/api-catalog.md](../frontend-knowledge/api/api-catalog.md).

Calls from pages and login:

| operationId | Method and path | Frontend | Who calls it |
|---|---|---|---|
| `authLogin` | POST `/api/v1/auth/login` | `authLogin` | panel login |
| `platformStoresGet` | POST `/api/v1/platform/stores/get` | `StoresApi.get` | stores list and store detail |
| `storeCreate` | POST `/api/v1/stores` | `StoresApi.create` | create dialog, continues only after 201 |
| `moduleCatalogGet` | POST `/api/v1/modules/get` | `ModulesApi.get` | modules page and the add dialog’s parent list |
| `moduleAdd` | POST `/api/v1/modules/add` | `ModulesApi.add` | add dialog |
| `platformModuleFormOptionsGet` | POST `/api/v1/platform/modules/form-options/get` | `ModulesApi.formOptions` | add dialog |

`StoreCatalogSelectionsApi.get` and `.add` match `platformStoreCatalogSelectionGet` and `platformStoreCatalogSelectionAdd`. Tests call them. No page does.

Base URL: `https://api.joorweb.ir`, overridable by `VITE_API_BASE_URL` on the Vite client. No `.env` file is in the tree. Do not print a real token or password.

On 9 Dec 2026 a read-only GET of `https://api.joorweb.ir/openapi.json` returned `openapi` 3.1.1, `info.version` `1.30.0-platform-stores-v12`, 88 paths, 88 operations, every method POST. The catalog text still describes `1.29.0-phase1-order-state-cod-module-catalog-a1` and a 7 Dec count of 87 paths. The HTTP `Date` of the 9 Dec GET was not captured. Field-level equality of every operation was not re-audited. The store summary schema did change. See the catalog and [../frontend-knowledge/api/platform-stores-get.md](../frontend-knowledge/api/platform-stores-get.md).

## Hard limits

- No git commit, push, merge, checkout, reset, stash, or clean unless the person explicitly asks. Keep this working tree. It is dirty on purpose.
- No guessed API, no fake success, no sample data presented as a server result.
- Backend, database, SSL, Apache, and Certbot are out of scope unless the person explicitly asks.
- No production change unless the person explicitly asks. Publishing the panel replaces static files under `/var/www/panel` only, by the steps in [deployment.md](deployment.md). Do not touch `joorweb.com` or `www.joorweb.com` during a panel publish.
- Do not SSH or call a mutating API while documenting.
- Do not restart port 5173 unless the person asked.
- Do not mark a document Approved. Needs Review stays Needs Review.

## Git snapshot at the start of the 9 Dec 2026 audit

Branch `feat/stores-return-cursor`. HEAD `58b6cbdc3c1fadbe938e64754982a601518d2c64`. 0 staged, 51 unstaged, 27 untracked. That is the same snapshot the 8 Dec 2026 publish recorded.

Unstaged names:

`apps/website/src/components/Header/Header.tsx`, `checks/api/authLogin.test.ts`, `checks/login-context/passwordVisibility.test.ts`, `checks/login-context/submitPanelLogin.test.ts`, `checks/platform-panel/panelCatalog.test.ts`, `checks/platform-panel/recordForms.test.ts`, `frontend-knowledge/api/README.md`, `frontend-knowledge/api/api-catalog.md`, `frontend-knowledge/api/api-client-standards.md`, `frontend-knowledge/api/architecture.md`, `frontend-knowledge/api/auth-login.md`, `frontend-knowledge/api/authentication-security.md`, `frontend-knowledge/api/decisions/README.md`, `frontend-knowledge/api/module-catalog-get.md`, `frontend-knowledge/api/module-grant.md`, `frontend-knowledge/api/module-revoke.md`, `frontend-knowledge/api/platform-stores-get.md`, `frontend-knowledge/api/request-response-standards.md`, `frontend-knowledge/applications/pages/store-detail.md`, `frontend-knowledge/applications/pages/stores.md`, `frontend-knowledge/applications/unified-login.md`, `frontend-knowledge/architecture/frontend-architecture.md`, `frontend-knowledge/design-system/component-specs/data/chart-container.md`, `frontend-knowledge/design-system/component-specs/data/data-table.md`, `frontend-knowledge/design-system/component-specs/data/metric-card.md`, `frontend-knowledge/design-system/component-specs/feedback/popover.md`, `frontend-knowledge/design-system/component-specs/feedback/toast.md`, `frontend-knowledge/design-system/component-specs/forms/currency-input.md`, `frontend-knowledge/design-system/component-specs/forms/search-field.md`, `frontend-knowledge/design-system/component-specs/foundations/button.md`, `frontend-knowledge/design-system/component-specs/foundations/icon-button.md`, `frontend-knowledge/design-system/component-specs/layout/page-header.md`, `frontend-knowledge/design-system/component-specs/navigation/breadcrumbs.md`, `frontend-knowledge/design-system/component-specs/navigation/navigation-menu.md`, `frontend-knowledge/design-system/component-specs/navigation/pagination.md`, `frontend-knowledge/design-system/component-specs/navigation/sidebar-navigation.md`, `frontend-knowledge/design-system/component-specs/navigation/tabs.md`, `frontend-knowledge/design-system/components.md`, `package.json`, `packages/shared-ui/README.md`, `pnpm-lock.yaml`, `src/App.tsx`, `src/api/index.ts`, `src/api/platformStoresGet.ts`, `src/components/PanelLogin/PanelLogin.tsx`, `src/login/resolveLoginContext.ts`, `src/platform-panel/PanelViews.tsx`, `src/platform-panel/PlatformPanel.tsx`, `src/platform-panel/platform-panel.css`, `src/platform-panel/sourcePages.ts`, `vite.config.ts`.

Untracked names at the start:

`checks/login-context/loginSurface.test.ts`, `checks/navigation-menu/headerMenu.test.ts`, `checks/platform-panel/attributeColor.test.ts`, `checks/platform-panel/dashboardCharts.test.ts`, `checks/platform-panel/menuChrome.test.ts`, `checks/platform-panel/menuChromeBrowser.test.ts`, `checks/platform-panel/moduleAccess.test.ts`, `checks/platform-panel/modulesList.test.ts`, `checks/platform-panel/panelAfterLogin.test.ts`, `checks/platform-panel/panelFixes.test.ts`, `checks/platform-panel/panelMenu.test.ts`, `checks/platform-panel/panelRoutes.test.ts`, `checks/platform-panel/panelViewer.test.ts`, `checks/platform-panel/sampleActions.test.ts`, `checks/platform-panel/selectLoginArea.test.ts`, `checks/shared-ui/activation.test.ts`, `frontend-knowledge/api/module-add.md`, `frontend-knowledge/api/module-form-options.md`, `frontend-knowledge/applications/page-documentation-template.md`, `frontend-knowledge/applications/pages/dashboard.md`, `frontend-knowledge/applications/pages/modules.md`, `frontend-knowledge/audits/panel-modules.xlsx`, `frontend-knowledge/audits/panel-permissions.xlsx`, `src/api/modulesApi.ts`, `src/platform-panel/moduleAddDialog.tsx`, `src/platform-panel/panelAppRoutes.tsx`, `src/platform-panel/panelPaths.ts`.

Master on the remote at publish time was `0907db0a7e283f655a42d00153abe28b57ac9b32` (modules commit only). The live panel is this dirty tree, not that commit. Do not reset the tree to master.

## Status

Capability table: [implementation-status.md](implementation-status.md). Publish limits: [deployment.md](deployment.md).
