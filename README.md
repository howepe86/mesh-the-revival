# Mesh - Social Connection App

A mobile-first social networking app built with React, TypeScript, and Tailwind CSS, featuring a mint/teal color palette (#6B9D96 and #7FCCC1) and glassmorphism design.

## Features

### Core Functionality
- **4-Tab Bottom Navigation**: Home, Groups, Chats, Profile
- **Swipeable Member Cards**: Full-screen profile discovery with Skip/Mesh actions
- **Interactive Filters**: Age, distance, interests, and gender preference filtering
- **Group Management**: Create and manage social groups with 15 pre-populated celebrity groups
- **Real-time Chat**: Group messaging with rich media support
- **Profile System**: 22 celebrity-based demo profiles with comprehensive data

### Design Highlights
- **Glassmorphism UI**: Translucent backgrounds with frosted blur effects
- **Apple-Style Components**: iOS-inspired floating bottom sheets and modals
- **Dynamic Photo Collages**: Engaging visual layouts
- **Minimalist Navigation**: Icon-only bottom nav for clean aesthetics
- **Responsive Design**: Mobile-first with full responsiveness

### Chat Features
- **Rich Media Actions**: Images, Events, Polls, GIFs, Split Payments
- **Event Creation**: Built-in event scheduling with time/location
- **Poll System**: Create polls with multiple answer options
- **GIF Search**: Integrated GIF browsing and sharing
- **Image Sharing**: Multi-image upload and sharing

## Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Animations**: Motion (formerly Framer Motion)
- **Persistence**: `localStorage` (via a repository seam)
- **Database (optional)**: Supabase (`@supabase/supabase-js`) — env-gated
- **Deployment**: Static SPA / Vercel (`vercel.json`)
- **Package Manager**: pnpm

## Project Structure

```
mesh-app/
├── src/
│   ├── app/
│   │   ├── components/          # React components
│   │   │   ├── chat-actions/    # Chat feature modals
│   │   │   ├── figma/           # Figma-imported components
│   │   │   ├── HomeTab.tsx      # Home screen with member cards
│   │   │   ├── GroupsTab.tsx    # Groups management screen
│   │   │   ├── ChatsTab.tsx     # Chat conversations screen
│   │   │   └── ProfileTab.tsx   # User profile screen
│   │   ├── data/                # Mock data and constants
│   │   │   ├── mockProfiles.ts  # Celebrity profiles
│   │   │   ├── mockGroups.ts    # Group data
│   │   │   ├── events.ts        # Event data
│   │   │   └── activities.ts    # Activity feed data
│   │   └── App.tsx              # Main app component
│   ├── styles/
│   │   ├── index.css            # Main styles
│   │   ├── globals.css          # Global styles
│   │   └── default_theme.css    # Theme tokens
│   └── imports/                 # Figma-imported assets
├── package.json
├── vite.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. **Extract the project**:
   ```bash
   tar -xzf mesh-app-export.tar.gz
   cd mesh-app
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start development server**:
   ```bash
   pnpm dev
   ```

4. **Build for production**:
   ```bash
   pnpm build
   ```

5. **Preview the production build**:
   ```bash
   pnpm preview
   ```

## Data & Persistence

The app is a **frontend demo**, but it's structured to move onto a real database
with minimal changes.

- **Discovery data** (groups/profiles you swipe through) is bundled mock data.
- **Your data** (groups, profile edits, filters, meshed chats, seen groups)
  **persists across refreshes** via `localStorage`.
- A **repository layer** (`src/app/lib/repository.ts`) sits between the UI and
  the data source. Today it uses local storage + mock data; swapping in a real
  backend means implementing one interface — no component changes.

### Going live with Supabase (optional)

1. Copy `.env.example` → `.env.local` and set:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
2. Apply the schema in `supabase/migrations/0001_init.sql`
   (`supabase db push` or paste into the SQL Editor).
3. Implement `SupabaseRepository` in `src/app/lib/repository.ts`.

Full details in [`supabase/README.md`](./supabase/README.md).

## Deployment

The app builds to a static SPA in `dist/` — host it anywhere.

### Vercel (recommended)

`vercel.json` is preconfigured (Vite framework, SPA rewrites, asset caching).

1. Push the repo to GitHub.
2. Import it in Vercel.
3. Add any `VITE_*` env vars in **Project Settings → Environment Variables**.
4. Deploy. Vercel runs `pnpm build` and serves `dist/`.

### Any static host

```bash
pnpm build      # outputs dist/
# serve dist/ with SPA fallback (all routes -> index.html)
```

The app is an installable **PWA** (`public/manifest.webmanifest` + branded icon).

## Development

### Key Files

- **`src/app/App.tsx`**: Main application entry point with routing and navigation
- **`src/app/data/mockProfiles.ts`**: Celebrity profile data (22 profiles)
- **`src/app/data/mockGroups.ts`**: Group definitions (15 groups)
- **`src/styles/default_theme.css`**: CSS custom properties for theming

### Color Palette

The app uses a mint/teal theme:
- Primary: `#6B9D96` (Mesh Mint)
- Secondary: `#7FCCC1` (Mesh Teal)
- Accent colors defined in `default_theme.css`

### Image Assets

The project uses two image import methods:

1. **Figma Assets** (raster images):
   ```tsx
   import img from "figma:asset/[hash].png"
   ```

2. **Local SVGs** (vectors):
   ```tsx
   import svgPaths from "../imports/svg-[id]"
   ```

3. **Fallback Component** (new images):
   ```tsx
   import { ImageWithFallback } from './components/figma/ImageWithFallback'
   ```

### Celebrity Profiles

The app includes 22 pre-populated profiles:
- Taylor Swift, Zendaya, Ariana Grande, Billie Eilish
- Harry Styles, Timothée Chalamet, Tom Holland, Shawn Mendes
- Rihanna, Dua Lipa, Olivia Rodrigo, Sabrina Carpenter
- Chris Hemsworth, Pedro Pascal, Austin Butler, Jacob Elordi
- Selena Gomez, Florence Pugh, Sydney Sweeney, Emma Chamberlain
- Bad Bunny, The Weeknd

### Groups

15 diverse group combinations including:
- Pop Stars United, Movie Night Crew, Fashion Forward
- Coffee Lovers, Fitness Fanatics, Beach Vibes
- Book Club, Adventure Seekers, And more...

## Working with Cursor

### Basic Setup
Open the project in Cursor after extracting and installing dependencies.

### MCP Integration (Optional)

To enable Figma MCP access in Cursor:

1. **Install Figma MCP Server**:
   ```bash
   npx @figma/mcp-server-figma
   ```

2. **Configure Cursor MCP** (`~/.cursor/mcp.json` or Cursor settings):
   ```json
   {
     "mcpServers": {
       "figma": {
         "command": "npx",
         "args": ["-y", "@figma/mcp-server-figma"]
       }
     }
   }
   ```

3. **Use in Cursor**: Ask Claude to read Figma designs or access Make files via MCP.

## Key Components

### Navigation
- **BottomNav**: 4-tab navigation with icon-only design
- **HomeTab**: Swipeable member card interface
- **GroupsTab**: Group discovery and management
- **ChatsTab**: Message threads and conversations
- **ProfileTab**: User profile and settings

### Chat Actions
- **ImagesActionModal**: Multi-image upload
- **EventCreationModal**: Event scheduling
- **PollCreationModal**: Poll creation with multiple answers
- **GIFSearchModal**: GIF browsing and selection
- **SplitPaymentModal**: Payment splitting interface

### UI Components
- **MemberCard**: Full-screen profile cards with swipe gestures
- **GroupCard**: Group preview cards
- **GroupAvatar**: Multi-person avatar collages
- **EmptyStateAnimation**: Animated empty states
- **MeshLogoAnimation**: Brand logo animation

## Design Patterns

### Glassmorphism
All modals and overlays use glassmorphic design:
```tsx
className="bg-white/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
```

### Apple-Style Sheets
Bottom sheets follow iOS design patterns:
```tsx
className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl rounded-t-3xl"
```

### Name Display
All names display first name only (no last initial) using utility functions:
```tsx
getFirstName(profile.name) // "Taylor" instead of "Taylor S."
```

## Recent Updates

- ✅ **State now persists across refresh** (groups, profile, filters, meshed chats, seen groups) via a safe `localStorage` layer
- ✅ **Meshing now creates a real chat** — swiping "Mesh" on Home opens a conversation in the Chats tab with a toast confirmation
- ✅ **DB-ready data layer** — repository abstraction + env-gated Supabase client + Postgres schema/migration (`supabase/`)
- ✅ **Centralized domain types** in `src/app/types/`
- ✅ **App-wide error boundary** with a friendly, on-brand fallback
- ✅ **Branded launch splash** and `next-themes` provider
- ✅ **Deployment-ready** — `vercel.json`, PWA manifest + icon, richer meta tags, vendor code-splitting
- ✅ Fixed the non-functional "Trending with friends" filter
- ✅ Fixed all celebrity profile images with proper `figma:asset` imports
- ✅ Separated Groups and Chats into distinct tabs
- ✅ Removed text labels from bottom navigation for minimalist design
- ✅ Updated all name displays to show first names only
- ✅ Redesigned chat action menu with Apple-style bottom sheet
- ✅ Fixed Group Activity page avatars with ImageWithFallback
- ✅ Changed "Allow multiple selections" to "Multiple answers" in polls
- ✅ Updated "Mark as Read" to "Mark as Unread" in group menu

## License

This is a demo project created with Figma Make.

## Support

For issues with Figma Make or this export, contact Figma support or visit the Figma Make documentation.
