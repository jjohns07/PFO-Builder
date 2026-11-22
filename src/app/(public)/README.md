# Reserved public portfolio route group

Future public portfolios can use `(public)/p/[slug]/page.tsx` with their own layout, metadata, and indexing policy. The `/p/` prefix avoids collisions with workspace and authentication routes.

Keep the shared root layout neutral. The workspace shell and its `noindex` metadata are scoped to `(workspace)` so public portfolios can be independent. No public portfolio renderer, live preview, or publishing is implemented in Phase 1.
