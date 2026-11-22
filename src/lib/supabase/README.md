# Reserved Supabase integration

No Supabase dependency, clients, credentials, queries, or database schema are included in Phase 1. The app runs without environment variables.

When integration is authorized, keep browser and server client factories separate, mark server-only modules appropriately, and keep privileged keys out of client code. Feature data access should be independent from presentation components. Define authorization and row-level security together with the data model.
