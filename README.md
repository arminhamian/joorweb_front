# جوروب — frontend

This repository is the Joorweb frontend working tree. The live platform panel is the root Vite app in this tree, not `master` alone and not `apps/admin`. Read this page first, then the files in the order below. Product terms stay in Persian where the existing docs already use them.

**Document status: Needs Review.** This label is not an approval.

## Reading order

| Asked name | Where it actually lives |
|---|---|
| README | this file |
| PROJECT_OVERVIEW | [docs/joorweb.md](docs/joorweb.md) |
| ARCHITECTURE | [frontend-knowledge/architecture/frontend-architecture.md](frontend-knowledge/architecture/frontend-architecture.md) and [frontend-knowledge/architecture/project-structure.md](frontend-knowledge/architecture/project-structure.md). The working-tree difference is in those files and in [docs/agent-guide.md](docs/agent-guide.md). |
| DEVELOPMENT_GUIDE | [docs/development-guide.md](docs/development-guide.md) |
| AGENT_GUIDE | [docs/agent-guide.md](docs/agent-guide.md) |
| IMPLEMENTATION_STATUS | [docs/implementation-status.md](docs/implementation-status.md) |
| API_INDEX | [frontend-knowledge/api/api-catalog.md](frontend-knowledge/api/api-catalog.md) and [frontend-knowledge/api/README.md](frontend-knowledge/api/README.md) |
| DEPLOYMENT | [docs/deployment.md](docs/deployment.md) |
| DECISIONS | [frontend-knowledge/api/decisions/README.md](frontend-knowledge/api/decisions/README.md) |

Page docs stay under [frontend-knowledge/applications/pages/](frontend-knowledge/applications/pages/). Shared UI rules and the component inventory stay under [frontend-knowledge/design-system/](frontend-knowledge/design-system/). Engineering rules stay in [frontend-knowledge/frontend-rules.md](frontend-knowledge/frontend-rules.md). Those rules describe the target stack. Where the working tree differs, the agent guide and the architecture working-tree notes win for what to run and what not to invent.

## What to run

From this directory, with Node.js 18 or newer (Node.js 16 is forbidden) and pnpm `12.18.0`:

- `pnpm install --frozen-lockfile`
- `pnpm dev` — root Vite app. The dev login path is `http://localhost:5173/login`. Do not restart a server that is already on port 5173 unless the person asked.
- `pnpm build` — `tsc -b && vite build`. This is the panel build that was published. It is not the Next.js website build.
- `pnpm typecheck` and `pnpm lint`

Per-app commands, tests, and the hard limits are in [docs/development-guide.md](docs/development-guide.md) and [docs/agent-guide.md](docs/agent-guide.md).
