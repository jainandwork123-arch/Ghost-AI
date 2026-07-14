# Architecture Context

## Current System

Ghost AI is currently a single Next.js App Router application. It uses React
Server Components by default and Tailwind CSS v4 for styling. The repository
contains only the UI foundation; no product-domain, authentication, API, or
persistent-storage implementation has been introduced yet.

## Application Boundaries

- `app/` contains routes, the root layout, and global styles.
- `components/ui/` contains shadcn-generated UI primitives. Treat these as
  generated files and change them only by regenerating them through shadcn.
- `components/` outside `components/ui/` is reserved for application-specific
  composed components.
- `lib/` contains shared, framework-independent utilities. `lib/utils.ts`
  provides the `cn()` class-name helper.
- `context/` contains product, architecture, UI, standards, workflow, and
  progress documentation.

## UI System

- shadcn/ui is configured in `components.json` with the Base UI preset.
- Tailwind design tokens live in `app/globals.css` and default to the dark
  theme. The root document includes the `dark` class to keep rendered UI dark.
- Icons use `lucide-react`, configured as the shadcn icon library.

## Rendering Rules

- Routes, layouts, and non-interactive components remain Server Components by
  default.
- Add `"use client"` only to the smallest component boundary that needs state,
  event handlers, browser APIs, or other client-side behavior.
- Client components may consume the generated shadcn primitives; do not turn
  an entire route into a Client Component merely to use an interactive child.

## Data and External Services

No data model, storage provider, external service, or API-route contract has
been defined. Add those decisions here before introducing a persistent or
external-system boundary.

## Invariants

- The application is dark-only; no default light-theme styling may be exposed.
- All shared Tailwind class composition uses `cn()` from `lib/utils.ts`.
- Generated `components/ui/*` files are not hand-edited after installation.
- Keep architecture changes aligned with the relevant context documents and
  record their completion in `context/progress-tracker.md`.
