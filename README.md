# ADS Business Manager V1

Admin-only business manager for Atif Digital Solutions (Next.js App Router, Supabase, Tailwind).

## Status
- Phase 1: database schema, payment functions, money logic (done)
- Phase 2: app shell, login/reset, navigation, theme, Settings (this build)
- Phases 3–6: clients/projects/payments UI, PDFs, dashboard/reports/search, WhatsApp (planned)

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase URL and anon key.
3. In Supabase SQL Editor run, in order: `0001_core_schema.sql`, `0002_seed_defaults.sql`, `0003_settings_support.sql`.
4. Create the owner in Supabase Auth, turn off public sign-ups, then link the owner (see SETUP.md step 4).
5. `npm run dev` and open http://localhost:3000

Checks: `npm run typecheck`, `npm test`, `npm run build`.

## Notes
- Nothing has been compiled yet in the authoring environment (no network). Run `npm run typecheck` first and report any errors.
- The login rate limiter is per server instance; use a shared store for production at scale.
- Sidebar/theme preferences use localStorage (non-sensitive only).
