# CCHT Mastery

Practice app for the **CCHT** (Certified Clinical Hemodialysis Technician) exam. Work through Clinical, Technical, Environment, and Role question banks with modes for full passes, retests, missed-item drills, and mixed sets. Progress can sync for signed-in users.

Made with Grok and Cursor Build.

## Stack

- [TanStack Start](https://tanstack.com/start) + React 19 + Vite
- Tailwind CSS v4, Radix UI
- Zustand (client progress), Zod
- Better Auth + Neon Postgres (optional, via migrations)
- Deploy target: Vercel

## Run locally

Requires Node 22+.

```bash
npm install
npm run dev
```

Dev server binds to `0.0.0.0:8080`.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build + DB migrate |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run test` | Unit tests |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

`startup.sh` starts `npm run dev` if port 8080 is not already healthy (App Builder revive contract).

## Project structure

```text
src/
  components/ccht/   Quiz UI (dashboard, quiz, results, lock)
  lib/ccht/          Question banks, store, progress, tutor
  lib/auth/          Auth client/server helpers
  routes/            TanStack file routes (`/`, login, API)
migrations/          SQL migrations (auth + progress)
scripts/             Dev/env, migrate, preview, smoke helpers
public/              Static assets
.grok/               App Builder skills and references
```

Agent and sandbox conventions for this workspace live in `AGENTS.md`.
