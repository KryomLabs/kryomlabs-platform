# KryomLabs Research Platform

Organization: KryomLabs
Target release: v0.1.0
Remote: https://github.com/KryomLabs/kryomlabs-platform.git
Default branch: `main`

## Overview

Monorepo for the KryomLabs Research Platform: a React + TypeScript + Vite
frontend, shared workspace packages, and architecture/design documentation.

## Implemented

- Command Center UI: application shell, sidebar navigation, top header,
  13 routes, module placeholders, and not-found handling.
- Design system foundation (`@kryomlabs/ui`): theme-aware tokens, dark
  and light themes, 18 accessible primitives, and layout shells.
- Official KryomLabs brand mark in the sidebar and favicon.

## Planned (not operational)

- Research workspaces, programs, knowledge base, and computational lab
  implementations behind the current placeholders.
- Backend services, databases, and authentication.
- AI integrations and USIS engines.
- Computational infrastructure and experiment execution.

## Architecture

- `apps/web` — React frontend (Vite, Tailwind CSS, React Router).
- `packages/ui` — shared design system (tokens, theme, primitives, layout).
- `packages/core` — reserved for shared domain logic.
- `docs/architecture` — architecture documentation.
- `docs/design` — design system documentation.

See [docs/architecture/overview.md](docs/architecture/overview.md) and
[docs/design/README.md](docs/design/README.md).

## Prerequisites

- Node.js 24 with npm 11 (`nvm use` reads `.nvmrc`).
- Git.

## Development

```bash
git clone https://github.com/KryomLabs/kryomlabs-platform.git
cd kryomlabs-platform
npm install
npm run dev
```

| Command             | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the web dev server            |
| `npm run build`     | Typecheck and build workspaces      |
| `npm run typecheck` | Typecheck all workspaces            |
| `npm run lint`      | Lint the repository with ESLint     |
| `npm run test`      | Run workspace tests with Vitest     |
| `npm run format`    | Format the repository with Prettier |

## Security

Never commit credentials, tokens, private keys, `.env` files, or local
secrets. See `.gitignore` for the excluded paths. No environment variables
are required yet, so there is no `.env.example`.
