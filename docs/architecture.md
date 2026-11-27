# Phase 1 architecture

## Routing and layouts

`src/app/layout.tsx` owns the document, self-hosted font, global styles, and shared application metadata. It does not render the workspace navigation. The workspace shell is applied only by `src/app/(workspace)/layout.tsx`.

Route group names are organizational and do not appear in URLs. The overview therefore lives at `/`, and `(workspace)/templates/page.tsx` resolves to `/templates`. Reserved `(auth)` and `(public)` directories contain documentation and expose no routes.

Workspace metadata sets `robots: { index: false, follow: false }`. Future public portfolios can define their own layout and metadata without inheriting that policy. A planned `/p/[slug]` prefix avoids collisions with workspace and authentication URLs. A public layout can supply its own theme tokens and typography when that phase is authorized.

`typedRoutes: true` enables Next.js-generated route checking for links and navigation definitions. Update the shared navigation configuration when introducing workspace routes, then run `npm run typecheck` to regenerate and validate route types.

## Component boundaries

| Component area | Rendering | Reason |
| --- | --- | --- |
| Pages, root/workspace layouts, dashboard content | Server | Static composition now; server data access can be added later |
| Workspace navigation and sidebar content | Server | Branding, icon artwork, and link contents do not require browser state |
| `NavigationLink`, `WorkspaceBreadcrumb` | Client | Read the current pathname and update during navigation |
| `MobileNavigation` | Client | Control a native dialog, scroll lock, and responsive dismissal |
| Template cards and decorative artwork | Server | Static presentation; no editor or portfolio renderer |
| `TemplateGallery` | Client | Filter the collection with local state |
| Help FAQs | Server | Native `details`/`summary` elements provide browser interactivity |

The mobile drawer accepts the server-rendered sidebar as `children`. Similarly, the gallery accepts server-rendered cards alongside serializable IDs and categories. Importing the static components into a client module would include them in the client module graph; passing their rendered output preserves the server boundary.

Use Server Components by default. Add `"use client"` only where browser APIs, state, or event handlers are required. Keep route files focused on composing features. Put reusable UI in `src/components/ui`, shared layout in `src/components/layout`, and domain-specific components, data, and types in the relevant feature directory. Introduce hooks, services, and schemas when actual behavior needs them.

## Design system

`src/app/globals.css` defines semantic CSS custom properties and exposes them as Tailwind utilities through `@theme inline`.

| Tokens | Purpose | Example utilities |
| --- | --- | --- |
| `--background`, `--foreground` | Charcoal canvas and primary text | `bg-background`, `text-foreground` |
| `--surface`, `--surface-raised`, `--surface-hover` | Layered panels and interaction states | `bg-surface`, `hover:bg-surface-hover` |
| `--border`, `--border-strong` | Quiet dividers and stronger outlines | `border-border`, `border-border-strong` |
| `--muted`, `--subtle` | Secondary text hierarchy | `text-muted`, `text-subtle` |
| `--accent`, `--accent-hover`, `--accent-soft`, `--accent-surface` | Purple actions, violet highlights, tinted surfaces | `bg-accent`, `text-accent-soft` |
| `--success` | Reserved positive status styling | `text-success`, `bg-success/10` |
| Theme radius and shadow tokens | Consistent panel shapes and elevation | `rounded-xl`, `shadow-accent`, `shadow-card` |
| `--duration-fast`, `--duration-normal`, `--ease-out` | Shared interaction timing | `duration-(--duration-normal)` |
| `--sidebar-width`, `--header-height`, `--content-width` | Shell geometry | Consumed by the layout CSS Module |

Tailwind supplies the spacing scale and responsive breakpoints. CSS Modules handle the shell geometry and decorative artwork where scoped CSS is clearer than long utility lists. Shared components own button sizes and variants, badge tones, card styling, page headings, and empty-state presentation.

The locally hosted Geist variable font avoids a build-time font download and external font requests at runtime. It is loaded with `next/font/local`, exposed through `--font-geist`, and applied through the shared sans-serif token.

The interface includes a skip link, semantic navigation landmarks, `aria-current` for active routes, labeled icon actions, visible keyboard focus, and reduced-motion overrides. The modal drawer relies on native dialog focus behavior. Category filters expose their pressed state and announce the result count. Static artwork is decorative and hidden from assistive technology.

## Data and future boundaries

The current metrics and portfolio count describe an empty workspace. Template concepts are a local, typed inspiration dataset; they are not saved templates, user portfolios, or live previews. The getting started checklist is presentation for the initial workspace, with no stored progress.

Next.js Cache Components and Partial Prefetching remain enabled together, following the installed Next.js documentation. All current routes can be prerendered. When later phases add request-specific data, follow the version-matched guidance for streaming, Suspense, and caching; avoid shared caches for private account data.

The reserved boundaries describe where later work can fit:

- `(auth)` can host sign-in and recovery pages outside the workspace shell. Route groups themselves do not enforce authorization.
- `features/editor` can contain editor components, state, validation, and feature-specific types, with client state limited to interactive editing.
- `features/portfolios` can own portfolio data access and presentation while route files remain small.
- `features/templates` can evolve from static concepts to actual template definitions when that work is authorized.
- `lib/supabase` can contain separate browser and server client factories. It currently contains documentation only.
- `(public)/p/[slug]` can render published portfolios independently, with its own theme, metadata, and indexing policy.

No authentication, Supabase client, database schema, portfolio form, live preview, or publishing implementation is present in Phase 1.

## Validation and deployment

Use Node.js 24.x. Run ESLint, generated route/TypeScript checks, and a production build independently. Turbopack is the configured development and production bundler, with the existing Tailwind CSS loader. Do not add an additional PostCSS pipeline for the same stylesheet.

Verify workspace routes in development and production, then exercise the drawer, active navigation, gallery filters, keyboard behavior, and layout at desktop, tablet, and mobile sizes. Vercel can use its standard Next.js preset with `npm run build`; no deployment-specific source code is needed for the foundation.
