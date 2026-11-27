# Folio · Portfolio Builder

A professional portfolio builder and publishing platform, starting with a dark, responsive workspace. **Phase 1: Project Foundation** is the current scope.

## Run locally

Use Node.js **24.x**, matching `.nvmrc`, `package.json`, and the intended Vercel runtime.

```bash
nvm use
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Phase 1 requires no environment variables or external services.

```bash
npm run lint       # ESLint, with zero warnings allowed
npm run typecheck  # Generate Next.js route types, then check TypeScript
npm run build     # Production build with Turbopack
npm start         # Serve the production build
```

Run type generation and production builds after stopping the development server. Next.js 16 does not run ESLint during `next build`, so lint is a separate check.

## Stack

- Next.js 16.4.6 with App Router and Server Components
- TypeScript with strict checking and the `@/*` source alias
- Tailwind CSS 4 with the existing `@tailwindcss/turbopack` integration
- Lucide React icons
- Locally hosted variable Geist font with its bundled license
- Vercel deployment target

Supabase is reserved for a later phase; its SDK is not installed.

## Folder structure

```text
src/
├── app/
│   ├── layout.tsx            Root font, metadata, and global styles
│   ├── globals.css           Semantic design tokens and Tailwind theme
│   ├── icon.svg              Application icon
│   ├── not-found.tsx         Branded 404 screen
│   ├── (workspace)/          Shared dashboard shell and workspace routes
│   ├── (auth)/               Reserved authentication boundary, documentation only
│   └── (public)/             Reserved public portfolio boundary, documentation only
├── assets/fonts/             Self-hosted Geist and OFL license
├── components/
│   ├── brand.tsx             Shared brand mark
│   ├── layout/               Shell, sidebar, breadcrumb, and mobile navigation
│   └── ui/                   Buttons, cards, badges, page headers, empty states
├── config/                   Site metadata and typed navigation definitions
├── features/
│   ├── dashboard/            Overview, workspace statistics, getting started
│   ├── portfolios/           Initial portfolio empty state
│   ├── templates/            Static design concepts, artwork, and gallery
│   └── editor/               Reserved editor boundary, documentation only
└── lib/
    ├── utils.ts              Small shared helpers
    └── supabase/             Reserved integration boundary, documentation only
docs/
└── architecture.md           Component boundaries, design system, extension points
```

## Current screens

| Route | Phase 1 behavior |
| --- | --- |
| `/` | Dashboard, empty workspace metrics, getting started checklist, design inspiration |
| `/portfolios` | Honest empty state with links to inspiration and guidance |
| `/templates` | Six decorative design concepts, with working category filters |
| `/analytics` | Coming soon screen with no fabricated visitor data |
| `/settings` | Read-only workspace defaults |
| `/help` | Getting started tips and native expandable FAQs |

Desktop uses a fixed sidebar. Tablet and mobile use a modal navigation drawer with keyboard focus trapping, Escape dismissal, and automatic closing after navigation. All screens use responsive layouts, visible focus states, and reduced-motion support.

## Architecture

Pages, layouts, dashboard content, sidebar content, and template cards are Server Components. Client Components handle only active-route indication, the breadcrumb, the mobile drawer, and gallery filtering. Server-rendered content is passed into interactive wrappers as React children.

Route groups keep the workspace shell and its `noindex` policy separate from future authentication and public portfolio pages. Reusable presentation belongs in `components`; domain-specific UI, data, and types belong in `features`. Shared branding and navigation live in `config`.

See [the architecture guide](docs/architecture.md) for design tokens and guidance for future work.

## Vercel

Import the repository as a **Next.js** project, use Node.js **24.x**, and keep the standard build command (`npm run build`) and automatic output directory. No custom Vercel configuration or environment variables are needed for Phase 1. This repository is prepared for deployment; no deployment is performed as part of the foundation work.

Authentication, database integration, portfolio forms, live preview, and publishing are deferred. Phase 1 stores no user data and exposes no portfolio creation or publishing workflow.
