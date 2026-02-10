# Frontend V2 Rewrite — Design Document

**Date:** 2026-02-10
**Status:** Approved
**Goal:** Rewrite the frontend in TypeScript with Next.js 15 App Router, applying DRY/KISS principles and reusable components while keeping design and branding consistent.

---

## Tech Stack

| Layer | Current | New |
|-------|---------|-----|
| Framework | Next.js 14 (Pages Router, JS) | Next.js 15 (App Router, TypeScript) |
| State | Redux Toolkit | Zustand |
| Drag-Drop | react-beautiful-dnd (unmaintained) | dnd-kit |
| UI Primitives | Raw Tailwind | shadcn/ui (Radix + Tailwind) |
| Styling | Tailwind 3 + SCSS | Tailwind 4 + CSS variables |
| Data Fetching | Client-side only (useEffect) | Hybrid (SSR public, client edit) |
| Forms | Uncontrolled inputs | React Hook Form + Zod |
| Animations | GSAP + Framer Motion | Framer Motion (GSAP for landing only) |

---

## Directory Structure

```
frontend-v2/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (providers, fonts, metadata)
│   │   ├── page.tsx                # Landing page
│   │   ├── not-found.tsx
│   │   ├── (auth)/
│   │   │   ├── layout.tsx          # Shared split-screen AuthLayout
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── reset-password/page.tsx
│   │   └── [username]/
│   │       ├── page.tsx            # Public profile (SSR)
│   │       └── edit/page.tsx       # Edit mode (client)
│   ├── components/
│   │   ├── ui/                     # shadcn/ui primitives
│   │   ├── widgets/
│   │   │   ├── widget-card.tsx     # Base wrapper (drag/resize/delete)
│   │   │   ├── widget-renderer.tsx # type→component map
│   │   │   ├── social-link-card.tsx
│   │   │   ├── token-price-card.tsx
│   │   │   ├── contract-address-card.tsx
│   │   │   ├── dex-link-card.tsx
│   │   │   ├── image-card.tsx
│   │   │   ├── text-card.tsx
│   │   │   ├── title-card.tsx
│   │   │   └── other-link-card.tsx
│   │   ├── profile/
│   │   │   ├── avatar.tsx
│   │   │   ├── name-bio.tsx
│   │   │   ├── widget-grid.tsx     # DnD sortable container
│   │   │   └── add-widget-panel.tsx
│   │   ├── auth/
│   │   │   ├── login-form.tsx
│   │   │   ├── signup-flow.tsx
│   │   │   └── reset-flow.tsx
│   │   └── landing/
│   │       ├── hero-section.tsx
│   │       └── feature-section.tsx
│   ├── stores/
│   │   ├── profile-store.ts
│   │   └── ui-store.ts
│   ├── lib/
│   │   ├── api.ts                  # Axios instance + interceptor
│   │   ├── utils.ts                # cn() helper
│   │   └── validators.ts           # Zod schemas
│   ├── types/
│   │   ├── profile.ts              # Widget discriminated union, Profile
│   │   └── api.ts                  # API response types
│   ├── constants/
│   │   └── index.ts                # Social links, chains, DEX configs
│   └── hooks/
│       ├── use-profile.ts          # Profile data fetching hook
│       └── use-auth.ts             # Auth state hook
```

---

## TypeScript Types

### Widget System (Discriminated Union)

```typescript
type WidgetType = 'socialLink' | 'text' | 'image' | 'title' | 'links' | 'tokenPrice' | 'contractAddress' | 'dexLink';
type WidgetSize = 'small' | 'medium' | 'large';
type Theme = 'light' | 'dark';
type Chain = 'ethereum' | 'solana' | 'base' | 'arbitrum' | 'bsc' | 'polygon';
type DexPlatform = 'uniswap' | 'jupiter' | 'pancakeswap' | 'raydium';
type SocialLinkId = 'x' | 'docs' | 'github' | 'officialsite' | 'blog' | 'token' | 'brandkit';

interface BaseWidget {
  _id: string;
  type: WidgetType;
  size: WidgetSize;
}

interface SocialLinkWidget extends BaseWidget {
  type: 'socialLink';
  baseUrl: string;
  userName: string;
  isFullUrl: boolean;
  logo: string;
  bgColor: string;
}

interface TextWidget extends BaseWidget { type: 'text'; content: string; }
interface ImageWidget extends BaseWidget { type: 'image'; imgUrl: string; }
interface TitleWidget extends BaseWidget { type: 'title'; content: string; }
interface LinksWidget extends BaseWidget { type: 'links'; title: string; url: string; }
interface TokenPriceWidget extends BaseWidget { type: 'tokenPrice'; tokenId: string; contractAddress: string; chain: Chain; }
interface ContractAddressWidget extends BaseWidget { type: 'contractAddress'; contractAddress: string; chain: Chain; }
interface DexLinkWidget extends BaseWidget { type: 'dexLink'; tokenAddress: string; dex: DexPlatform; chain: Chain; }

type Widget = SocialLinkWidget | TextWidget | ImageWidget | TitleWidget | LinksWidget | TokenPriceWidget | ContractAddressWidget | DexLinkWidget;
```

### Zustand Stores

**Profile Store** — replaces `profile-slice.js`:
- `socialLinks: Record<SocialLinkId, SocialLinkConfig>`
- `widgets: Widget[]`
- `name`, `bio`, `avatar`, `theme`
- Actions: `setWidgets`, `addWidget`, `removeWidget`, `updateWidget`, `reorderWidgets`, `setProfile`

**UI Store** — replaces `ui-slice.js`:
- `isFirstTime`, `isSameUser`, `isEditMode`
- Actions: `setFirstTime`, `setSameUser`, `setEditMode`

---

## Component Architecture

### WidgetCard (Base Wrapper) — DRY core
Replaces `ResizingContainer.jsx`. Handles ALL shared widget chrome:
- dnd-kit drag handle
- Size toggle (small/medium/large)
- Delete button (visible only to owner)
- Edit overlay (visible only to owner on hover)
- Passes `isEditing` and `onUpdate` to children

### WidgetRenderer — Type→Component Map
Single `Record<WidgetType, ComponentType>` eliminates the 983-line if/else chain.

### EditableField — Shared Inline Edit
Replaces duplicated contentEditable patterns in NameBio, TextBox, TitleBox.
Props: `value`, `onChange`, `placeholder`, `multiline`, `className`.

### AuthLayout — Shared Auth Page Chrome
Login, signup, reset-password all share: split-screen, animated logo grid, responsive stacking.

---

## Routing & Data Fetching

- **Public profiles** (`/[username]`): Server component, `fetch()` on server, SSR for SEO
- **Edit mode** (`/[username]/edit`): Client component, Zustand state, full interactivity
- **Auth pages** (`/(auth)/*`): Client components in shared layout
- **Landing** (`/`): Server component with client islands for GSAP animations

### Auth Flow
- JWT stored in cookie via `js-cookie` (unchanged)
- Axios interceptor reads cookie on every request (fixes current stale-header bug)
- Route protection: edit page checks JWT client-side, redirects to login if missing

---

## Design Tokens & Theming

CSS variables in `globals.css`, consumed by Tailwind and shadcn/ui:

| Token | Light | Dark |
|-------|-------|------|
| `--background` | #ffffff | #0a0a0a |
| `--foreground` | #171717 | #ededed |
| `--card` | #ffffff | #2a2a2a |
| `--card-foreground` | #171717 | #ffffff |
| `--muted` | #f5f5f5 | #1a1a1a |
| `--border` | #e5e5e5 | #333333 |
| `--primary` | #000000 | #ffffff |
| `--widget-radius` | 24px | 24px |

Dark mode: class-based toggle (`.dark` on `<html>`), persisted to backend.

Brand colors (social links, chains, DEXs) stay as data constants with inline `style={{ backgroundColor }}`.

---

## Implementation Phases

### Phase 1 — Foundation
- Next.js 15 scaffold with TypeScript, Tailwind 4, shadcn/ui init
- Design tokens in globals.css
- TypeScript types
- Zustand stores
- API client with JWT interceptor
- Constants migrated to TypeScript

### Phase 2 — Auth Pages
- AuthLayout (shared split-screen)
- LoginForm, SignupFlow (multi-step), ResetFlow
- SignupAnimation (Framer Motion)

### Phase 3 — Profile (Public View)
- `[username]/page.tsx` (SSR)
- WidgetCard base + all 8 widget content components
- WidgetRenderer
- Avatar, NameBio (display only)
- SEO metadata via Metadata API

### Phase 4 — Profile Edit Mode
- `[username]/edit/page.tsx` (client)
- dnd-kit sortable grid
- Widget resize, inline editing
- Add/delete widgets panel
- Avatar upload (Cloudinary flow)
- Save to backend

### Phase 5 — Landing + Polish
- Landing page with GSAP ScrollTrigger
- Loading states, error boundaries
- Toast notifications (sonner via shadcn)
- Responsive fine-tuning
- Static asset migration
