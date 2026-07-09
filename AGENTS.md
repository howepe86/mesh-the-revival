# Mesh — Agent Guide

## What this project is

**Mesh** is a mobile-first social connection app prototype exported from **Figma Make**. It helps friend groups discover and connect with other groups — not 1:1 dating. Users browse group profiles, swipe through members, and "Mesh" (match) with other groups to open shared group chats.

This is a **frontend-only demo**. Discovery data is mock/static, but user-owned
state (your groups, profile, filters, meshed chats, seen groups) now **persists
across refresh via `localStorage`**. There is a **DB-ready data layer** (a
repository abstraction with an optional Supabase backend) so it can be wired to a
real database without touching UI code. There is no live auth or real-time
messaging yet.

**Demo persona:** Carson Kabance (Product Designer, Chelsea NY). Groups and profiles use celebrity/demo data for presentation.

## Core product concepts

| Term | Meaning |
|------|---------|
| **Mesh** | The match action when two groups connect (like "match" in dating apps, but group-to-group) |
| **Group** | A friend circle (e.g. "The Manhattan Project", "Weekend Brunch Crew") |
| **Home** | Discovery feed — swipe through groups and their members |
| **Groups tab** | Manage your groups, create groups, view group info/activity |
| **Chats tab** | "Meshed" conversations between two connected groups |
| **Profile tab** | User profile, settings, edit profile |

## Tech stack

- **React 18** + **TypeScript**
- **Vite 6** (build/dev)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`) for animations and swipe gestures
- **Radix UI** + **shadcn/ui** primitives in `src/app/components/ui/`
- **Lucide React** for icons
- **Sonner** for toasts
- **pnpm** package manager

`react-router` is listed as a dependency but routing is **not used** — navigation is tab state in `App.tsx`.

## Project structure

```
src/
├── main.tsx                 # Entry point
├── app/
│   ├── App.tsx              # Root: tab routing, shared state
│   ├── components/          # Screens and feature components
│   │   ├── chat-actions/    # Chat modals (polls, GIFs, events, payments)
│   │   ├── figma/           # Figma-imported helpers (ImageWithFallback)
│   │   └── ui/              # shadcn/Radix primitives — prefer reusing these
│   └── data/                # Mock data (groups, events, cities, activities)
├── assets/                  # Raster images (resolved from figma:asset imports)
└── styles/
    ├── index.css            # Main entry
    ├── globals.css
    └── default_theme.css    # CSS custom properties / theme tokens
```

## Architecture

### Navigation

- **4-tab bottom nav** (`BottomNav.tsx`): `home`, `groups`, `chat`, `profile`
- Tab state lives in `App.tsx` via `useState('home')`
- Cross-tab navigation uses a custom event: `window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'chat' }))`
- App is constrained to mobile width: `max-w-md mx-auto h-screen`

### Shared state (`App.tsx`)

Lifted state passed to tabs:

- `userGroups` — groups the user belongs to
- `userProfile` — Carson's profile (editable in Profile tab)
- `homeFilters`, `homeCurrentGroupIndex`, `homeSeenGroupTitles` — Home tab persistence across tab switches

### Data layer

Discovery data is **mock data**; user-owned state is **persisted to
localStorage** through a repository seam.

- `src/app/data/mockGroups.ts` — discovery groups with `ProfileData` members (large file, many `figma:asset` imports)
- `src/app/data/events.ts`, `communities.ts`, `groups.ts`, `cities.ts`, `activities.ts`
- Tab-local initial state in `ChatTab.tsx`, `GroupsTab.tsx`, `App.tsx`

**Persistence & DB seam (`src/app/lib/` + `src/app/types/`):**

| File | Role |
|------|------|
| `types/index.ts` | Centralized domain types (`UserProfile`, `MeshedChat`, re-exports of `ProfileData`, `GroupData`, `UserGroup`, `FilterState`) |
| `lib/config.ts` | Env access (`VITE_SUPABASE_*`); picks `activeBackend` (`local` \| `supabase`) |
| `lib/storage.ts` | Namespaced, versioned, crash-safe `localStorage` wrapper + `StorageKeys` |
| `lib/usePersistentState.ts` | `useState` drop-in that persists (used for all shared state in `App.tsx`) |
| `lib/repository.ts` | `MeshRepository` interface + `LocalRepository`; `getRepository()` selects impl by backend |
| `lib/supabase.ts` | Lazy, env-gated Supabase client (`getSupabase()` → `null` when unconfigured) |
| `supabase/migrations/0001_init.sql` | Postgres schema (profiles, groups, members, meshes, chats, messages) + RLS |

The app runs 100% on mock + localStorage until `VITE_SUPABASE_URL` /
`VITE_SUPABASE_ANON_KEY` are set. To go live: implement `SupabaseRepository`
against the same interface and return it from `getRepository()`. UI code does
not change. See `supabase/README.md`.

When adding user-owned state, prefer `usePersistentState` in `App.tsx` and read
through the repository rather than importing mock data directly.

## Design system

### Brand colors

- **Mesh Mint:** `#6B9D96`
- **Mesh Teal:** `#7FCCC1`
- Use `text-primary`, `bg-primary` etc. from theme; brand accents often applied directly

### UI patterns

- **Glassmorphism:** `bg-white/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)]`
- **iOS-style bottom sheets:** `absolute bottom-0 rounded-t-3xl bg-white/95 backdrop-blur-2xl`
- **Bottom nav:** icon-only, no text labels, max 4 tabs
- **Names:** display **first name only** — `fullName.split(' ')[0]`, never "First L."

### Components

- Reuse `src/app/components/ui/*` (Button, Dialog, Sheet, Slider, etc.) before creating new primitives
- Use `ImageWithFallback` from `components/figma/` for images that may fail to load
- Chat rich actions live in `components/chat-actions/`

## Figma Make conventions

### Asset imports

Raster images use the Figma Make import scheme, resolved by a Vite plugin:

```tsx
import img from "figma:asset/<hash>.png"
```

Files resolve to `src/assets/<hash>.png`. Do not move assets without updating imports.

### Package imports

Figma Make exports use versioned import paths. **Match existing style** in the file you edit:

```tsx
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';
```

### Vite config

- `figmaAssetResolver()` plugin is required — do not remove
- `@` alias maps to `src/app/`

## Active vs legacy files

**Active Home tab:** `HomeTab_swipe_redesign.tsx` (imported in `App.tsx`)

Legacy/alternate Home implementations — do not switch to these unless asked:

- `HomeTab.tsx`
- `HomeTab_swipe.tsx`
- `HomeTab_new.tsx`

## Development

```bash
pnpm install
pnpm dev      # local dev server
pnpm build    # production build
```

No test runner or linter is configured. Verify changes manually in the browser.

## Deployment

The app is a static SPA — deploy the `dist/` output anywhere.

- **Vercel (recommended):** `vercel.json` is configured (framework `vite`, SPA
  rewrites, immutable asset caching). Import the repo and deploy; set any
  `VITE_*` env vars in the project settings.
- **Any static host:** run `pnpm build` and serve `dist/`. Ensure SPA fallback
  (all routes → `index.html`).
- **PWA:** `public/manifest.webmanifest` + `public/mesh-icon.svg` + meta tags in
  `index.html` make it installable with a branded icon.
- **Env:** copy `.env.example` → `.env.local`. All client vars must be `VITE_`
  prefixed. Supabase vars are optional (app falls back to local data).
- **Bundle:** vendor libs (motion, radix) are split via `build.rollupOptions`
  in `vite.config.ts` to keep the main chunk lean.

## Agent guidelines

### Do

- Keep changes scoped and minimal
- Match existing component patterns, naming, and Tailwind usage
- Preserve mobile-first layout (`max-w-md`, full-height screens)
- Use functional components and hooks
- Put new mock data in `src/app/data/`
- Show first names only in UI
- Reuse shadcn/ui components from `components/ui/`

### Don't

- Remove the Figma asset resolver or Tailwind/React Vite plugins
- Add ad-hoc `fetch`/API calls in components — go through the repository (`src/app/lib/repository.ts`) instead
- Stand up live auth or real-time messaging without explicit request
- Introduce react-router unless refactoring navigation is the task
- Switch `App.tsx` to a different HomeTab variant without being asked
- Use last initials in name displays
- Add text labels to the bottom navigation
- Over-engineer abstractions for one-off UI

### When adding features

1. Identify which tab/screen owns the feature
2. Check if shared state belongs in `App.tsx`
3. Follow glassmorphism / iOS sheet patterns for modals
4. Use mock data; wire to real APIs only when backend work is in scope

### When editing mock data

`mockGroups.ts` is very large due to per-profile image imports. Add new profiles following the existing import + object structure at the bottom of the file.

## Key files reference

| File | Role |
|------|------|
| `src/app/App.tsx` | Root layout, tab state, shared groups/profile |
| `src/app/components/HomeTab_swipe_redesign.tsx` | Discovery / swipe UI |
| `src/app/components/GroupsTab.tsx` | Group management |
| `src/app/components/ChatTab.tsx` | Meshed group chats list |
| `src/app/components/ProfileTab.tsx` | User profile & settings |
| `src/app/components/GroupMessaging.tsx` | In-chat messaging UI |
| `src/app/components/ProfileDetailView.tsx` | `ProfileData` type, profile detail modal |
| `src/app/data/mockGroups.ts` | Discovery group + member data |
| `vite.config.ts` | Figma asset resolver, path aliases |

## Related docs

- `README.md` — setup, features, celebrity profile list
- `guidelines/Guidelines.md` — placeholder for project-specific AI rules (mostly empty)
- `src/app/components/GENDER_PREFERENCE_README.md` — gender preference filter component docs

## iPhone testing (Expo Go)

Mesh runs on iPhone via an **Expo shell** in `mobile/` that loads the Vite web app in a WebView. This is the fastest path — the UI stays as-is (no React Native rewrite).

### Prerequisites

- [Expo Go](https://expo.dev/go) installed on your iPhone
- Mac and iPhone on the **same Wi-Fi network**
- Node.js 18+

### One-command dev

```bash
npx pnpm dev:iphone
```

This starts:
1. Vite dev server on `http://<your-lan-ip>:5173`
2. Expo dev server (scan QR with Expo Go)

On first launch in Expo Go, the app auto-connects if `EXPO_PUBLIC_WEB_URL` is set. Otherwise, enter your Mac's IP and port (e.g. `192.168.1.5:5173`) on the connect screen.

### Manual start (two terminals)

```bash
# Terminal 1 — web app (LAN accessible)
npx pnpm dev:host

# Terminal 2 — Expo
cd mobile && npm start
```

### Project layout

```
mobile/           # Expo Go shell (WebView)
scripts/start-iphone.mjs
```

### Notes

- **Expo Go must match SDK 54** — the mobile app targets Expo SDK 54 to match the App Store version of Expo Go. Check Settings → App Info → Supported SDK in Expo Go.
- Swipe gestures and animations run in WebView — expect web-like behavior, not native
- Tap **Change server** (dev only) to update the dev URL
- `vite.config.ts` includes `figmaPackageResolver` for Figma Make's `package@version` imports
- Root `package.json` dependencies were normalized from Figma Make's duplicate naming format

