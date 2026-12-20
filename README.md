# Casorio Club | Plan Your Civil Wedding Together

[![CI](https://github.com/bryan-delacruz/casorio-club/actions/workflows/ci.yml/badge.svg)](https://github.com/bryan-delacruz/casorio-club/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Clerk](https://img.shields.io/badge/clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)
![Neon](https://img.shields.io/badge/neon_postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=black)
![Drizzle](https://img.shields.io/badge/drizzle_orm-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Live:** [casorio-club.vercel.app](https://casorio-club.vercel.app) — click **Probar la demo** to enter a sample wedding with one click, no password. It resets itself every day.

![Casorio Club: collaborative civil wedding checklist and workspace](./docs/preview.webp)

A shared workspace for couples planning a civil wedding in Peru. Paperwork, to-dos, purchases and expenses live in one place, and both partners (plus anyone they invite) work on the same board.

The UI is in Spanish, for its target users.

## Features

- **Shared wedding space:** each wedding is a Clerk Organization. Invite your partner or family, manage members and switch between weddings.
- **Passwordless sign-in:** email plus a 6-digit code, with a fully localized Clerk UI.
- **One-click demo:** `/demo` signs visitors in as a member of a sample wedding with a one-time Clerk sign-in token. The sample data (actions, payments and dependencies, dated relative to today) is rebuilt on entry when it is older than 12 hours, with no cron or extra secret.
- **Action board:** one lane per goal, plus a tray for loose ideas. Drag and drop with `dnd-kit` moves an action to another goal; it never changes its date. A non-drag path exists for keyboard and touch users.
- **One entity for everything:** a paperwork step that costs money *is* an expense. Each action can take time (⏱), cost money (💰), both or neither, so totals never miss an item.
- **Owners and progress:** assign each action to a member and mark it done.

## Architecture decisions

- **Permissions live in Clerk, content lives in Postgres.** Every action stores the Clerk `orgId` as `boda_id`. Every query filters by it, backed by a composite index starting with `boda_id`.
- **Money as `numeric(12, 2)`, never float**, so cents are never lost to floating-point rounding.
- **Server Actions** for create, move, complete and delete, with `revalidatePath` to refresh the board.
- **Route protection per layout** with `auth.protect()`, instead of path matching in middleware, as Clerk recommends.
- **Serverless Postgres** on Neon through `@neondatabase/serverless` and Drizzle ORM, with migrations by `drizzle-kit`.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Auth & teams | Clerk (Organizations, localization) |
| Database | Neon Postgres, Drizzle ORM |
| UI | Tailwind CSS v4, shadcn/ui, Radix UI, `dnd-kit`, Sonner |
| Deploy | Vercel |

## Getting started

1. Install dependencies (`pnpm` is the package manager; do not use `npm install`):

   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env.local` and add your Clerk keys and Neon `DATABASE_URL`.

3. Start the dev server:

   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Tests & quality checks

```bash
pnpm lint
pnpm exec next typegen && pnpm typecheck
pnpm test            # 227 unit tests (node:test): timeline projection, cents arithmetic, validation & theme tokens
pnpm build
```

All checks run automatically in GitHub Actions on every push and pull request.

## License

MIT — see [LICENSE](./LICENSE).

