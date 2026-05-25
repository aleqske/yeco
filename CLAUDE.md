# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js version

This project runs **Next.js 16.2.6 with React 19.2.4**. The framework has breaking changes vs. older versions you may know. Before writing or modifying any Next.js / React code, consult the bundled docs at `node_modules/next/dist/docs/` (especially `01-app/` for App Router APIs). Heed deprecation notices.

## Commands

- `npm run dev`: start the dev server on http://localhost:3000
- `npm run build`: production build
- `npm run start`: serve the production build
- `npm run lint`: run ESLint (flat config in `eslint.config.mjs`, extends `eslint-config-next/core-web-vitals` + `/typescript`)

There is no test framework configured.

## Architecture

Single Next.js App Router project for **YECO** (Youth Empowerment in Community Organisation), a Nairobi-based PBO marketing/info site. All routes are under `app/`.

- **App Router only.** Each route is a folder under `app/` with a `page.tsx` (`about/`, `programs/`, `impact/`, `stories/`, `events/`, `donate/`, `volunteer/`). The root `app/page.tsx` is the home page and composes section components from `app/_components/`.
- **Shared components live in `app/_components/`.** The leading underscore makes it a [private folder](node_modules/next/dist/docs/01-app/03-api-reference/04-file-conventions/index.md) so it's excluded from routing. Treat this as the component library; don't create a parallel top-level `components/` directory.
- **`app/layout.tsx` is the root layout.** It loads Google fonts (`Inter` for body via `--font-sans-body`, `Poppins` for display via `--font-display-family`), mounts `Navbar` / `Footer` / `ThemeToggle`, and injects a tiny inline script in `<head>` that reads `localStorage.theme` and adds the `.dark` class on `<html>` only when it's explicitly `'dark'` — so light is the default, even when the OS prefers dark. The script runs *before paint* to prevent theme flash. `suppressHydrationWarning` on `<html>` is intentional and required for this pattern; do not remove it.
- **Client vs server components.** Default is server. Interactive pieces (`Navbar`, `ThemeToggle`, anything using hooks / `usePathname`) are marked `"use client"`. Keep page shells server-rendered where possible.

### Styling

- **Tailwind v4** via `@tailwindcss/postcss` (see `postcss.config.mjs`). There is **no `tailwind.config.js`**: design tokens are declared inline in `app/globals.css` inside an `@theme inline { ... }` block. Add new colors / animations / fonts there, not in a JS config.
- **Dark mode** uses a custom variant: `@custom-variant dark (&:where(.dark, .dark *));`. Use `dark:` prefixes in markup as usual; the variant is driven by the `.dark` class on `<html>`, set by the init script in `layout.tsx` and toggled by `ThemeToggle`.
- **Color palette** is brand-scoped: `cream-*`, `brand-*` (green), `accent-*` (amber), `ink-*` (dark neutrals). Prefer these tokens over arbitrary hex values.

### Images

`next.config.ts` whitelists `images.unsplash.com` for `next/image` remote patterns. Add new remote hosts there before referencing them from `<Image>`.

### Paths

`@/*` is aliased to the project root (`tsconfig.json`), so `@/app/_components/Foo` works from anywhere.
