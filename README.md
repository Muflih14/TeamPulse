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
npm install
```

Run both apps together:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev:backend
npm run dev:frontend
```

Open [http://localhost:3000](http://localhost:3000). The frontend proxies `/api/*` to the backend at `http://localhost:4000`.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start backend + frontend |
| `npm run build` | Build both packages |
| `npm run start` | Run production builds |
| `npm run lint` | Lint the frontend |

## Data

The backend persists to `backend/data/store.json` (created automatically from seed data on first run).
