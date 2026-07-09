# Mesh — Supabase backend

The app ships as a **frontend-only demo** using local mock data + `localStorage`.
This folder contains everything needed to move it onto a real database when
you're ready. Nothing here runs unless you set the Supabase env vars.

## How the switch works

1. The data layer reads config from `src/app/lib/config.ts`.
2. When `VITE_SUPABASE_URL` **and** `VITE_SUPABASE_ANON_KEY` are set,
   `activeBackend` becomes `'supabase'`.
3. `getRepository()` in `src/app/lib/repository.ts` returns the appropriate
   implementation. The UI only talks to the repository interface, so no
   component code changes when the backend changes.

Until `SupabaseRepository` is implemented, the app safely falls back to the
local repository even if env vars are set.

## Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` → `.env.local` and fill in:
   ```
   VITE_SUPABASE_URL=https://<project>.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon key>
   ```
   Both are in **Project Settings → API**.
3. Apply the schema:
   - **CLI:** `supabase link` then `supabase db push`
   - **Dashboard:** paste `migrations/0001_init.sql` into the SQL Editor.

## Schema overview (`migrations/0001_init.sql`)

| Table | Purpose |
|-------|---------|
| `profiles` | 1:1 with `auth.users`; the signed-in user's profile |
| `groups` | Friend circles |
| `group_members` | Who belongs to which group (roles: owner/admin/member) |
| `meshes` | A match between two groups |
| `chats` | One chat per mesh |
| `messages` | Chat messages (text/image/gif/poll/event/payment) |

Row Level Security is enabled with membership-based starter policies. Review and
tighten them before going to production.

## Implementing `SupabaseRepository`

In `src/app/lib/repository.ts`, add a class implementing `MeshRepository` that
uses `getSupabase()` from `src/app/lib/supabase.ts`, then return it from
`getRepository()` for the `'supabase'` case. Map DB rows to the domain types in
`src/app/types/index.ts`.
