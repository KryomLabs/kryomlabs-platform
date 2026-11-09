# KryomLabs Research Platform

Organization: KryomLabs
Target release: v0.1.0
Remote: https://github.com/KryomLabs/kryomlabs-platform.git
Default branch: `main`

## Overview

Monorepo foundation for the KryomLabs Research Platform: a React + TypeScript
frontend, reserved shared packages, and architecture/design documentation.
Backend and research services arrive in later milestones.

## Architecture

- `apps/web` — primary React frontend (Vite, Tailwind CSS, React Router).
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
