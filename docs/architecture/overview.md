# Architecture overview

KryomLabs Platform v0.1.0 foundation: an npm workspaces monorepo with one
React frontend, a shared design system package, one reserved package, and
documentation. Backend and research services arrive in later milestones.

## Layout

- `apps/web` — primary React frontend (Vite, Tailwind CSS, React Router).
- `packages/ui` — shared design system (tokens, theme, primitives, layout).
- `packages/core` — reserved for shared domain logic.
- `docs/architecture` — this documentation.
- `docs/design` — design system documentation.

## Product surfaces

- `/` — Command Center: platform home, module navigation, and status.
- `/research/*` — Research Workspace: overview plus questions, sources,
  evidence, notes, hypotheses, investigations, and briefs. These pages are
  frontend UI with local component state only; no backend, retrieval, or AI
  services back them. The global `/briefs` module route is separate from
  `/research/briefs` and remains a placeholder.
- Route configuration is centralized: module navigation in
  `apps/web/src/app/navigation.ts`, research sections and domain types in
  `apps/web/src/app/research.ts`, route tree in `apps/web/src/App.tsx`.

## Toolchain

- Node.js 24 with npm workspaces (see `.nvmrc` and root `engines`).
- React 19 + TypeScript + Vite 8 in `apps/web`.
- Tailwind CSS v4 via the `@tailwindcss/vite` plugin (CSS-first, no config file).
- React Router for routing, Lucide for icons.
- Vitest with jsdom and Testing Library for frontend tests.
- One ESLint flat config and one Prettier config at the repository root.

## Decisions

- TypeScript stays on 5.9 because the current typescript-eslint release only
  supports TypeScript below 6.1. Revisit when typescript-eslint supports newer
  TypeScript majors.
- Linting is ESLint (template default oxlint was replaced) to match the
  approved technical direction.
- `@kryomlabs/ui` ships source-first with no build step: components resolve
  through package `exports` to TypeScript sources, and `styles.css` carries
  the token layer. `@kryomlabs/core` remains a reserved placeholder.
- `jsdom` is declared in both the root and `apps/web` manifests so npm keeps
  one copy at the top level, where the hoisted Vitest runner resolves the
  test environment from. Without the root declaration, npm nests it under
  `apps/web` because its `lru-cache` major conflicts with the ESLint
  toolchain's transitive `@babel` dependency.
- No environment variables are required yet, so there is no `.env.example`.
