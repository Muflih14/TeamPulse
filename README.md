# Staff Dashboard

Monorepo with a Next.js frontend and an Express JSON API backend.

```
staff-dashboard/
  frontend/   # Next.js UI (port 3000)
  backend/    # Express API + JSON store (port 4000)
```

## Getting Started

Install dependencies from the repo root:

```bash
pnpm install
```

Run both apps together:

```bash
pnpm dev
```

Or run them separately:

```bash
pnpm dev:backend
pnpm dev:frontend
```

Open [http://localhost:3000](http://localhost:3000). The frontend proxies `/api/*` to the backend at `http://localhost:4000`.

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start backend + frontend |
| `pnpm build` | Build both packages |
| `pnpm start` | Run production builds |
| `pnpm lint` | Lint the frontend |
| `pnpm lint:fix` | Auto-fix lint issues |
| `pnpm test` | Run frontend unit tests |

## Data

The backend persists to `backend/data/store.json` (created automatically from seed data on first run).
