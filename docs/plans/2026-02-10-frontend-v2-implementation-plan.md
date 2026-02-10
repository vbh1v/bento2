# Frontend V2 Rewrite — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rewrite the Bento Clone frontend in TypeScript with Next.js 15 App Router, Zustand, dnd-kit, and shadcn/ui.

**Architecture:** Fresh Next.js 15 project in `frontend-v2/` directory. Hybrid SSR (public profiles) + client-side (edit mode). Zustand replaces Redux. shadcn/ui for accessible primitives. dnd-kit for drag-and-drop.

**Tech Stack:** Next.js 15, React 18, TypeScript, Tailwind CSS 4, shadcn/ui, Zustand, dnd-kit, Axios, Framer Motion, Zod

---

## Phase 1: Foundation

### Task 1: Scaffold Next.js 15 Project

**Files:**
- Create: `frontend-v2/` (via create-next-app)

**Step 1: Remove existing frontend-v2 and create fresh scaffold**

```bash
cd /Users/vaibhavsharma/Seb/bento2
rm -rf frontend-v2
npx create-next-app@15 frontend-v2 --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
```

**Step 2: Verify it builds**

```bash
cd frontend-v2 && npm run build
```
Expected: Build succeeds

**Step 3: Commit**

```bash
git add frontend-v2/
git commit -m "feat: scaffold Next.js 15 project for frontend-v2"
```

---

### Task 2: Install Dependencies

**Files:**
- Modify: `frontend-v2/package.json`

**Step 1: Install all required dependencies**

```bash
cd /Users/vaibhavsharma/Seb/bento2/frontend-v2
npm install zustand axios js-cookie framer-motion @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities zod react-hook-form @hookform/resolvers uuid sonner
npm install -D @types/js-cookie @types/uuid
```

**Step 2: Verify build still works**

```bash
npm run build
```
Expected: Build succeeds

**Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "feat: install core dependencies for frontend-v2"
```

---

### Task 3: Initialize shadcn/ui

**Files:**
- Create: `frontend-v2/components.json`
- Create: `frontend-v2/src/components/ui/` (multiple files)
- Modify: `frontend-v2/src/app/globals.css`

**Step 1: Initialize shadcn**

```bash
cd /Users/vaibhavsharma/Seb/bento2/frontend-v2
npx shadcn@latest init -d
```

**Step 2: Install commonly needed components**

```bash
npx shadcn@latest add button input dialog dropdown-menu toast label
```

**Step 3: Verify build**

```bash
npm run build
```
Expected: Build succeeds

**Step 4: Commit**

```bash
git add .
git commit -m "feat: initialize shadcn/ui with core components"
```

---

### Task 4: TypeScript Types

**Files:**
- Create: `frontend-v2/src/types/profile.ts`
- Create: `frontend-v2/src/types/api.ts`

**Step 1: Create widget type system**

Create `frontend-v2/src/types/profile.ts`:

```typescript
export type WidgetType =
  | 'socialLink'
  | 'text'
  | 'image'
  | 'title'
  | 'links'
  | 'tokenPrice'
  | 'contractAddress'
  | 'dexLink';

export type WidgetSize = 1 | 2 | 3 | 4 | 5;

export type Theme = 'light' | 'dark';

export type Chain = 'ethereum' | 'solana' | 'base' | 'arbitrum' | 'bsc' | 'polygon';

export type DexPlatform = 'uniswap' | 'jupiter' | 'pancakeswap' | 'raydium';

export type SocialLinkId = 'x' | 'docs' | 'github' | 'officialsite' | 'blog' | 'token' | 'brandkit';

export interface BaseWidget {
  id: string;
  _id?: string;
  type: WidgetType;
  width: WidgetSize;
  height: WidgetSize;
}

export interface SocialLinkWidget extends BaseWidget {
  type: 'socialLink';
  baseUrl: string;
  userName: string;
  isFullUrl: boolean;
  logo: string;
  bgColor: string;
}

export interface TextWidget extends BaseWidget {
  type: 'text';
  content: string | null;
}

export interface ImageWidget extends BaseWidget {
  type: 'image';
  imgUrl: string | null;
}

export interface TitleWidget extends BaseWidget {
  type: 'title';
  content: string;
}

export interface LinksWidget extends BaseWidget {
  type: 'links';
  userName: string;
  link: string;
  logo: string;
  hostname: string;
  baseUrl: string;
}

export interface TokenPriceWidget extends BaseWidget {
  type: 'tokenPrice';
  tokenId: string;
  contractAddress: string;
  chain: string;
}

export interface ContractAddressWidget extends BaseWidget {
  type: 'contractAddress';
  address: string;
  chain: Chain;
}

export interface DexLinkWidget extends BaseWidget {
  type: 'dexLink';
  dex: DexPlatform;
  tokenAddress: string;
  chain: string;
  url: string;
}

export type Widget =
  | SocialLinkWidget
  | TextWidget
  | ImageWidget
  | TitleWidget
  | LinksWidget
  | TokenPriceWidget
  | ContractAddressWidget
  | DexLinkWidget;

export interface SocialLinkConfig {
  type: 'socialLink';
  baseUrl: string;
  userName: string;
  isFullUrl: boolean;
  logo: string;
  bgColor: string;
  isAdded: boolean;
}

export interface Profile {
  _id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string | null;
  theme: Theme;
  profiles: Widget[];
}

export interface ChainConfig {
  name: string;
  symbol: string;
  explorerUrl: string;
  color: string;
}

export interface DexConfig {
  name: string;
  color: string;
  getSwapUrl: (tokenAddress: string) => string;
}
```

**Step 2: Create API response types**

Create `frontend-v2/src/types/api.ts`:

```typescript
import type { Profile, Widget } from './profile';

export interface ProfileResponse {
  profile: Profile;
  isSameUser: boolean;
}

export interface AddWidgetResponse {
  message: string;
  addedObject: Widget;
}

export interface LoginResponse {
  token: string;
  username: string;
}

export interface SignupResponse {
  message: string;
  token: string;
  username: string;
}

export interface TokenDataResponse {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  image: string;
}

export interface ApiError {
  message: string;
}
```

**Step 3: Verify build**

```bash
cd /Users/vaibhavsharma/Seb/bento2/frontend-v2 && npm run build
```

**Step 4: Commit**

```bash
git add src/types/
git commit -m "feat: add TypeScript types for widgets and API responses"
```

---

### Task 5: Constants (migrated from JS)

**Files:**
- Create: `frontend-v2/src/constants/index.ts`

**Step 1: Create typed constants**

Create `frontend-v2/src/constants/index.ts` — copy all constants from `frontend/constant/index.js` but add TypeScript types. Keep exact same data (logos, colors, URLs).

**Step 2: Commit**

```bash
git add src/constants/
git commit -m "feat: migrate constants to TypeScript with full type safety"
```

---

### Task 6: API Client with JWT Interceptor

**Files:**
- Create: `frontend-v2/src/lib/api.ts`
- Create: `frontend-v2/src/lib/utils.ts`

**Step 1: Create API client**

Create `frontend-v2/src/lib/api.ts`:

```typescript
import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Interceptor reads JWT fresh on every request (fixes stale-header bug)
api.interceptors.request.use((config) => {
  const token = Cookies.get('jwt');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**Step 2: Create utils**

Create `frontend-v2/src/lib/utils.ts`:

```typescript
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Note: `clsx` and `tailwind-merge` should already be installed by shadcn/ui init.

**Step 3: Commit**

```bash
git add src/lib/
git commit -m "feat: add API client with JWT interceptor and utility helpers"
```

---

### Task 7: Zustand Stores

**Files:**
- Create: `frontend-v2/src/stores/profile-store.ts`
- Create: `frontend-v2/src/stores/ui-store.ts`

**Step 1: Create profile store**

Create `frontend-v2/src/stores/profile-store.ts`:

```typescript
import { create } from 'zustand';
import type { Widget, SocialLinkConfig, SocialLinkId, Theme } from '@/types/profile';
import { DEFAULT_SOCIAL_LINKS } from '@/constants';

interface ProfileState {
  socialLinks: Record<SocialLinkId, SocialLinkConfig>;
  widgets: Widget[];
  name: string;
  bio: string;
  avatar: string | null;
  theme: Theme;
}

interface ProfileActions {
  setWidgets: (widgets: Widget[]) => void;
  addWidget: (widget: Widget) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, data: Partial<Widget>) => void;
  reorderWidgets: (widgets: Widget[]) => void;
  updateSocialLink: (id: SocialLinkId, data: Partial<SocialLinkConfig>) => void;
  setName: (name: string) => void;
  setBio: (bio: string) => void;
  setAvatar: (avatar: string | null) => void;
  setTheme: (theme: Theme) => void;
  setProfile: (data: { name: string; bio: string; avatar: string | null; theme: Theme; widgets: Widget[] }) => void;
}

export const useProfileStore = create<ProfileState & ProfileActions>((set) => ({
  socialLinks: DEFAULT_SOCIAL_LINKS,
  widgets: [],
  name: '',
  bio: '',
  avatar: null,
  theme: 'light',

  setWidgets: (widgets) => set({ widgets }),
  addWidget: (widget) => set((state) => ({ widgets: [...state.widgets, widget] })),
  removeWidget: (id) => set((state) => ({
    widgets: state.widgets.filter((w) => w.id !== id),
  })),
  updateWidget: (id, data) => set((state) => ({
    widgets: state.widgets.map((w) => (w.id === id ? { ...w, ...data } : w)),
  })),
  reorderWidgets: (widgets) => set({ widgets }),
  updateSocialLink: (id, data) => set((state) => ({
    socialLinks: {
      ...state.socialLinks,
      [id]: { ...state.socialLinks[id], ...data },
    },
  })),
  setName: (name) => set({ name }),
  setBio: (bio) => set({ bio }),
  setAvatar: (avatar) => set({ avatar }),
  setTheme: (theme) => set({ theme }),
  setProfile: ({ name, bio, avatar, theme, widgets }) =>
    set({ name, bio, avatar, theme, widgets }),
}));
```

**Step 2: Create UI store**

Create `frontend-v2/src/stores/ui-store.ts`:

```typescript
import { create } from 'zustand';

interface UIState {
  isFirstTime: boolean;
  isSameUser: boolean;
  isEditMode: boolean;
}

interface UIActions {
  setFirstTime: (value: boolean) => void;
  setSameUser: (value: boolean) => void;
  setEditMode: (value: boolean) => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  isFirstTime: false,
  isSameUser: false,
  isEditMode: false,

  setFirstTime: (value) => set({ isFirstTime: value }),
  setSameUser: (value) => set({ isSameUser: value }),
  setEditMode: (value) => set({ isEditMode: value }),
}));
```

**Step 3: Verify build**

```bash
cd /Users/vaibhavsharma/Seb/bento2/frontend-v2 && npm run build
```

**Step 4: Commit**

```bash
git add src/stores/
git commit -m "feat: add Zustand stores for profile and UI state"
```

---

### Task 8: Design Tokens & Global Styles

**Files:**
- Modify: `frontend-v2/src/app/globals.css`
- Modify: `frontend-v2/src/app/layout.tsx`

**Step 1: Set up design tokens in globals.css**

Replace `frontend-v2/src/app/globals.css` with design tokens matching current app branding plus shadcn/ui tokens:

```css
@import "tailwindcss";

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 9%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 9%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 9%;
    --primary: 0 0% 0%;
    --primary-foreground: 0 0% 100%;
    --secondary: 0 0% 96%;
    --secondary-foreground: 0 0% 9%;
    --muted: 0 0% 96%;
    --muted-foreground: 0 0% 42%;
    --accent: 0 0% 96%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 90%;
    --input: 0 0% 90%;
    --ring: 0 0% 9%;
    --radius: 0.75rem;
    --widget-radius: 1.5rem;
  }

  .dark {
    --background: 0 0% 6%;
    --foreground: 0 0% 93%;
    --card: 0 0% 16%;
    --card-foreground: 0 0% 100%;
    --popover: 0 0% 6%;
    --popover-foreground: 0 0% 93%;
    --primary: 0 0% 100%;
    --primary-foreground: 0 0% 0%;
    --secondary: 0 0% 16%;
    --secondary-foreground: 0 0% 93%;
    --muted: 0 0% 10%;
    --muted-foreground: 0 0% 60%;
    --accent: 0 0% 16%;
    --accent-foreground: 0 0% 93%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 20%;
    --input: 0 0% 20%;
    --ring: 0 0% 93%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Loader animation (matching current frontend) */
@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-in;
}
```

**Step 2: Update root layout**

Replace `frontend-v2/src/app/layout.tsx`:

```typescript
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bento Clone — Link-in-Bio for Crypto Projects',
  description: 'Create a customizable profile page for your crypto project with widgets, social links, and token data.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
```

**Step 3: Verify build**

```bash
cd /Users/vaibhavsharma/Seb/bento2/frontend-v2 && npm run build
```

**Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: add design tokens and root layout with theming"
```

---

### Task 9: Validators (Zod schemas)

**Files:**
- Create: `frontend-v2/src/lib/validators.ts`

**Step 1: Create Zod validation schemas**

```typescript
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export const signupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  username: z.string().min(3, 'Username must be at least 3 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores'),
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
});

export const newPasswordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const urlSchema = z.string().url('Please enter a valid URL');

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type NewPasswordInput = z.infer<typeof newPasswordSchema>;
```

**Step 2: Commit**

```bash
git add src/lib/validators.ts
git commit -m "feat: add Zod validation schemas for auth forms"
```

---

### Task 10: Auth Hook

**Files:**
- Create: `frontend-v2/src/hooks/use-auth.ts`

**Step 1: Create auth hook**

```typescript
'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { api } from '@/lib/api';
import { useUIStore } from '@/stores/ui-store';

export function useAuth() {
  const router = useRouter();
  const setSameUser = useUIStore((s) => s.setSameUser);

  const isAuthenticated = useCallback(() => {
    return !!Cookies.get('jwt');
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.get('/auth/signout');
    } catch {
      // Ignore signout API errors
    }
    Cookies.remove('jwt');
    setSameUser(false);
    router.push('/login');
  }, [router, setSameUser]);

  return { isAuthenticated, logout };
}
```

**Step 2: Commit**

```bash
git add src/hooks/
git commit -m "feat: add useAuth hook for authentication state"
```

---

## Phase 2: Auth Pages

### Task 11: Auth Layout (shared split-screen)

**Files:**
- Create: `frontend-v2/src/app/(auth)/layout.tsx`
- Create: `frontend-v2/src/components/auth/signup-animation.tsx`

**Step 1: Create the animated logo grid (port SignupAnimation)**

Port `frontend/components/SignupAnimation.jsx` → `frontend-v2/src/components/auth/signup-animation.tsx` using Framer Motion instead of CSS animations. Copy the same images from `frontend/assets/`.

**Step 2: Create auth layout**

Create `frontend-v2/src/app/(auth)/layout.tsx`:

```typescript
import { SignupAnimation } from '@/components/auth/signup-animation';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        {children}
      </div>
      <div className="hidden lg:flex flex-1 items-center justify-center bg-muted">
        <SignupAnimation />
      </div>
    </div>
  );
}
```

**Step 3: Commit**

```bash
git add src/app/\(auth\)/ src/components/auth/
git commit -m "feat: add shared auth layout with animated logo grid"
```

---

### Task 12: Login Page

**Files:**
- Create: `frontend-v2/src/app/(auth)/login/page.tsx`
- Create: `frontend-v2/src/components/auth/login-form.tsx`

**Step 1: Create login form component**

Port login form from `frontend/components/LoginForm.jsx`. Use React Hook Form + Zod, shadcn/ui Button + Input, Zustand instead of Redux. Match exact same visual design (input styles, layout, Google OAuth button).

**Step 2: Create login page**

```typescript
import { LoginForm } from '@/components/auth/login-form';

export default function LoginPage() {
  return <LoginForm />;
}
```

**Step 3: Verify build and test manually**

```bash
npm run build
```

**Step 4: Commit**

```bash
git add src/app/\(auth\)/login/ src/components/auth/login-form.tsx
git commit -m "feat: add login page with form validation"
```

---

### Task 13: Signup Page

**Files:**
- Create: `frontend-v2/src/app/(auth)/signup/page.tsx`
- Create: `frontend-v2/src/components/auth/signup-flow.tsx`

**Step 1: Port multi-step signup flow**

Port from `frontend/components/SignupFlow.jsx`. Use Framer Motion AnimatePresence for step transitions. React Hook Form + Zod for validation. Same visual design.

**Step 2: Commit**

```bash
git add src/app/\(auth\)/signup/ src/components/auth/signup-flow.tsx
git commit -m "feat: add multi-step signup flow"
```

---

### Task 14: Reset Password Page

**Files:**
- Create: `frontend-v2/src/app/(auth)/reset-password/page.tsx`
- Create: `frontend-v2/src/components/auth/reset-flow.tsx`

**Step 1: Port multi-step reset flow**

Port from `frontend/components/ResetForm.jsx` (email → OTP → new password). Same AnimatePresence transitions. Zod validation.

**Step 2: Commit**

```bash
git add src/app/\(auth\)/reset-password/ src/components/auth/reset-flow.tsx
git commit -m "feat: add password reset flow with OTP verification"
```

---

## Phase 3: Profile (Public View)

### Task 15: Widget Card (Base Wrapper — DRY core)

**Files:**
- Create: `frontend-v2/src/components/widgets/widget-card.tsx`

**Step 1: Create the shared widget card wrapper**

This replaces `ResizingContainer.jsx`. All shared chrome: size classes, rounded corners, dark mode, delete button, resize controls. Accepts `children` for widget-specific content.

Key size mapping (from current code):
- width 1, height 1: `xs:w-[175px] xs:h-[175px]` (small square)
- width 2, height 2: `xs:w-[377px] h-[65px]` (wide short)
- width 3, height 3: `xs:w-[377px] xs:h-[175px]` (wide tall)
- width 4, height 4: `xs:w-[175px] xs:h-[377px]` (narrow tall)
- width 5, height 5: `xs:w-[377px] xs:h-[377px]` (large square)

**Step 2: Commit**

```bash
git add src/components/widgets/widget-card.tsx
git commit -m "feat: add WidgetCard base wrapper with resize and delete"
```

---

### Task 16: Widget Content Components

**Files:**
- Create: `frontend-v2/src/components/widgets/social-link-card.tsx`
- Create: `frontend-v2/src/components/widgets/text-card.tsx`
- Create: `frontend-v2/src/components/widgets/image-card.tsx`
- Create: `frontend-v2/src/components/widgets/title-card.tsx`
- Create: `frontend-v2/src/components/widgets/other-link-card.tsx`
- Create: `frontend-v2/src/components/widgets/token-price-card.tsx`
- Create: `frontend-v2/src/components/widgets/contract-address-card.tsx`
- Create: `frontend-v2/src/components/widgets/dex-link-card.tsx`

**Step 1: Port each widget component**

Port each from its current JSX counterpart. Remove ResizingContainer wrapper (now handled by WidgetCard). Use Zustand instead of Redux. Use typed props from `types/profile.ts`. Match exact visual design.

**Step 2: Commit**

```bash
git add src/components/widgets/
git commit -m "feat: add all 8 widget content components"
```

---

### Task 17: Widget Renderer

**Files:**
- Create: `frontend-v2/src/components/widgets/widget-renderer.tsx`

**Step 1: Create type→component map**

```typescript
'use client';

import type { Widget } from '@/types/profile';
import { SocialLinkCard } from './social-link-card';
import { TextCard } from './text-card';
import { ImageCard } from './image-card';
import { TitleCard } from './title-card';
import { OtherLinkCard } from './other-link-card';
import { TokenPriceCard } from './token-price-card';
import { ContractAddressCard } from './contract-address-card';
import { DexLinkCard } from './dex-link-card';
import type { ComponentType } from 'react';

interface WidgetContentProps {
  widget: Widget;
  username: string;
  isOwner: boolean;
}

const WIDGET_MAP: Record<string, ComponentType<WidgetContentProps>> = {
  socialLink: SocialLinkCard,
  text: TextCard,
  image: ImageCard,
  title: TitleCard,
  links: OtherLinkCard,
  tokenPrice: TokenPriceCard,
  contractAddress: ContractAddressCard,
  dexLink: DexLinkCard,
};

export function WidgetRenderer({ widget, username, isOwner }: WidgetContentProps) {
  const Component = WIDGET_MAP[widget.type];
  if (!Component) return null;
  return <Component widget={widget} username={username} isOwner={isOwner} />;
}
```

**Step 2: Commit**

```bash
git add src/components/widgets/widget-renderer.tsx
git commit -m "feat: add WidgetRenderer for type-safe widget dispatch"
```

---

### Task 18: Profile Components (Avatar, NameBio)

**Files:**
- Create: `frontend-v2/src/components/profile/avatar.tsx`
- Create: `frontend-v2/src/components/profile/name-bio.tsx`

**Step 1: Port Avatar component**

Port from `frontend/components/Avatar.jsx`. Display-only for public view, upload/delete for owner. Use Zustand. Match visual design.

**Step 2: Port NameBio component**

Port from `frontend/components/NameBio.jsx`. Editable for owner, display-only for visitors.

**Step 3: Commit**

```bash
git add src/components/profile/
git commit -m "feat: add Avatar and NameBio profile components"
```

---

### Task 19: Public Profile Page (SSR)

**Files:**
- Create: `frontend-v2/src/app/[username]/page.tsx`
- Create: `frontend-v2/src/app/[username]/layout.tsx`
- Create: `frontend-v2/src/components/profile/profile-view.tsx`

**Step 1: Create server-side profile page**

The page.tsx is a server component that fetches profile data and passes it to a client ProfileView component. Generates SEO metadata.

```typescript
import type { Metadata } from 'next';
import { ProfileView } from '@/components/profile/profile-view';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  try {
    const res = await fetch(`${API_URL}/profile/${username}`);
    const { profile } = await res.json();
    return {
      title: `${profile.displayName || username} | Bento Clone`,
      description: profile.bio || `Check out ${username}'s profile`,
      openGraph: {
        title: `${profile.displayName || username}'s Profile`,
        description: profile.bio || '',
        images: profile.avatar ? [profile.avatar] : [],
      },
    };
  } catch {
    return { title: username };
  }
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  let profileData;
  try {
    const res = await fetch(`${API_URL}/profile/${username}`, {
      cache: 'no-store',
    });
    if (!res.ok) notFound();
    profileData = await res.json();
  } catch {
    notFound();
  }

  return <ProfileView initialData={profileData} username={username} />;
}
```

**Step 2: Create ProfileView client component**

This hydrates with SSR data, checks auth, renders the widget grid.

**Step 3: Verify build**

```bash
npm run build
```

**Step 4: Commit**

```bash
git add src/app/\[username\]/ src/components/profile/profile-view.tsx
git commit -m "feat: add SSR public profile page with SEO metadata"
```

---

## Phase 4: Profile Edit Mode

### Task 20: Widget Grid with dnd-kit

**Files:**
- Create: `frontend-v2/src/components/profile/widget-grid.tsx`

**Step 1: Create sortable widget grid**

Uses `@dnd-kit/core` and `@dnd-kit/sortable` for drag-to-reorder. Wraps each widget in WidgetCard + WidgetRenderer. On reorder, calls PUT `/profile/replace/:username` with full array.

**Step 2: Commit**

```bash
git add src/components/profile/widget-grid.tsx
git commit -m "feat: add dnd-kit sortable widget grid"
```

---

### Task 21: Add Widget Panel (Toolbar)

**Files:**
- Create: `frontend-v2/src/components/profile/add-widget-panel.tsx`

**Step 1: Port the fixed bottom toolbar**

Port from `[...id]/index.js` lines 713-917. Same icons, same buttons (link, image, text, title, crypto menu). Uses shadcn Dialog for crypto widget forms instead of `prompt()`.

**Step 2: Commit**

```bash
git add src/components/profile/add-widget-panel.tsx
git commit -m "feat: add bottom toolbar for adding widgets"
```

---

### Task 22: Edit Profile Page

**Files:**
- Create: `frontend-v2/src/app/[username]/edit/page.tsx`

**Step 1: Create edit mode page**

Client component that:
1. Checks JWT, redirects to login if missing
2. Fetches profile data into Zustand
3. Renders WidgetGrid (sortable), Avatar (uploadable), NameBio (editable)
4. Shows AddWidgetPanel toolbar
5. Theme toggle, logout, share button

**Step 2: Verify build**

```bash
npm run build
```

**Step 3: Commit**

```bash
git add src/app/\[username\]/edit/
git commit -m "feat: add profile edit mode with drag-drop and widget management"
```

---

## Phase 5: Landing + Polish

### Task 23: Landing Page

**Files:**
- Create: `frontend-v2/src/app/page.tsx`
- Create: `frontend-v2/src/components/landing/hero-section.tsx`
- Create: `frontend-v2/src/components/landing/feature-section.tsx`

**Step 1: Port landing page**

Port from `frontend/pages/index.js`. GSAP ScrollTrigger animations. Hero section, feature sections, CTA. Copy static assets.

**Step 2: Commit**

```bash
git add src/app/page.tsx src/components/landing/
git commit -m "feat: add landing page with GSAP animations"
```

---

### Task 24: Not Found + Error Handling

**Files:**
- Create: `frontend-v2/src/app/not-found.tsx`
- Create: `frontend-v2/src/app/error.tsx`

**Step 1: Create error pages**

Simple styled 404 and error boundary pages using shadcn Button for navigation.

**Step 2: Commit**

```bash
git add src/app/not-found.tsx src/app/error.tsx
git commit -m "feat: add 404 and error boundary pages"
```

---

### Task 25: Next.js Config + Static Assets

**Files:**
- Modify: `frontend-v2/next.config.ts`
- Copy: static assets from `frontend/assets/` to `frontend-v2/public/`

**Step 1: Update Next.js config**

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'www.google.com' },
      { protocol: 'https', hostname: 'randomuser.me' },
    ],
  },
};

export default nextConfig;
```

**Step 2: Copy assets**

```bash
cp -r frontend/assets/* frontend-v2/public/
```

**Step 3: Final build verification**

```bash
cd frontend-v2 && npm run build
```
Expected: Build succeeds with no TypeScript errors

**Step 4: Commit**

```bash
git add .
git commit -m "feat: configure Next.js images and migrate static assets"
```

---

### Task 26: Responsive Fine-Tuning + Polish

**Files:**
- Modify: various component files

**Step 1: Test all breakpoints**

Verify mobile (320px), tablet (768px), desktop (1024px+) layouts match current frontend.

**Step 2: Add Tailwind custom screens**

Port custom breakpoints from current tailwind.config.js: `xs: 440px`, `xw: 300px`, `xr: 580px`.

**Step 3: Final commit**

```bash
git add .
git commit -m "feat: responsive fine-tuning and polish"
```
