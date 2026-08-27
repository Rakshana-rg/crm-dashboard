# CRM Dashboard

A customer relationship management dashboard for browsing, searching, and
managing customer records with advanced filtering.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- [TanStack Query](https://tanstack.com/query) for data fetching, caching, and mutations
- [dnd-kit](https://dndkit.com/) for drag-and-drop reordering
- React Hook Form + Zod for form validation
- Radix UI primitives for accessible dialogs, dropdowns, and form controls

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Customer list** — searchable, sortable table and card-grid views with pagination
  (10/25/50 per page)
- **Advanced filters** — filter by status, company (multi-select dropdown), last-contact
  date range, phone, or email; save and reuse named filter combinations with pre-built
  templates; reorder saved filters via drag-and-drop; active filter count indicator
- **Customer management** — add, edit, and delete records with inline form validation,
  a notes field, and toast feedback on every action
- **CSV export** of the current filtered view
- **Debounced search** across name, email, and company

## Project structure

```
app/            Next.js routes and API route handlers
app/api/        REST endpoints for customers and saved filters
components/     UI components (customer list, filters panel, dialogs, nav)
components/ui/  Reusable base UI primitives (button, dialog, select, etc.)
hooks/          Data-fetching hooks built on TanStack Query
lib/            Types, validation schemas, seed data, and the data layer
```

## Notes on the data layer

Customer data currently lives in an in-memory store (`lib/db.ts`) seeded with
sample records, served through Next.js Route Handlers. This keeps local
development simple with zero setup. To persist data across restarts or in a
production deployment, swap `lib/db.ts` for a real database (e.g. Postgres via
Prisma) — the API route signatures and the client-side hooks in `hooks/`
would not need to change.
