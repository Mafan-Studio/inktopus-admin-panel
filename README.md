# Inktopus Admin Panel

Internal admin dashboard for Inktopus — user lookup, usage stats, and subscription management. Not customer-facing (see `index.html`'s `noindex` meta tag).

Part of the wider [Inktopus](../Inktopus-CLAUDE.md) product. Talks to the same Supabase project as [`inktopus-website`](../inktopus-website) and [`inktopus-backend`](../inktopus-backend) — no separate backend of its own.

---

## Stack

- React 18 + TypeScript + Vite
- Emotion (styled-components), mirroring `inktopus-website`'s tooling and design tokens exactly
- Mantine 8 (`@mantine/core`, `@mantine/charts`) for UI components and stats charts
- `tabulify` for data tables
- Supabase Auth + Postgres (same project as the rest of Inktopus)

The dashboard's MRR stat is computed from the backend's public `app-config` function (`proMonthlyPriceEur`), displayed in EUR. Admin accounts are excluded from stats and are blocked from Stripe checkout.

---

## Access model

Admin accounts are **not self-service**. Login uses the same Supabase Auth as everywhere else, but access is gated by an `is_admin` flag on the user's `profiles` row (see `inktopus-backend`'s migrations). A logged-in non-admin is redirected to `/unauthorized`, not silently shown empty data.

All admin data access (user list, usage history, subscription overrides) goes through `SECURITY DEFINER` Postgres RPC functions (`admin_list_users`, `admin_get_stats`, `admin_get_user_usage_history`, `admin_set_subscription`) that check `is_admin` server-side — the frontend's route guard is UX only, not the real security boundary.

**Bootstrapping the first admin account:** create the user normally (via `inktopus-website` signup or directly in Supabase Studio), then run once in the SQL editor:
```sql
update public.profiles set is_admin = true where email = 'you@example.com';
```

---

## Local development

```bash
npm install
cp .env.example .env   # fill with the same VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY as inktopus-website/.env
npm run dev
```

## Scripts

- `npm run dev` — local dev server
- `npm run build` — typecheck + production build
- `npm run lint` — ESLint
- `npm run format` — Prettier

## Deployment

Deployed to Vercel (SPA rewrite in `vercel.json`, same pattern as `inktopus-website`). Set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` as Vercel project env vars.
