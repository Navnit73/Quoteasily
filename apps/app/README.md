# QuoteEasily app (app.quoteasily.com)

Phone-first quoting for contractors: build a quote on site, send it before you leave, get it accepted online.

## Run locally

```bash
cd apps/app
pnpm install
cp .env.example .env.local        # set AUTH_SECRET: openssl rand -base64 32
pnpm db:dev                        # terminal 1: local MongoDB 8.2 on :27017 (data in .mongo-data/)
pnpm seed                          # optional demo data: demo@quoteasily.com / demo-password
pnpm dev                           # terminal 2: http://localhost:3001
```

No external accounts are needed for development: emails land in `.dev-mail/`, uploads in `public/uploads/`.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Next.js dev server on port 3001 |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm typecheck` / `pnpm lint` | TypeScript and ESLint |
| `pnpm test` | Vitest unit + integration tests (spins up an in-memory MongoDB) |
| `pnpm e2e` | Playwright smoke test against a running app |
| `pnpm db:dev` | Local MongoDB for development |
| `pnpm seed` | Demo org with all trade packs and sample quotes |
| `pnpm db:indexes` | Create/update MongoDB indexes (run after deploys) |

## Docs
- [docs/PLAN.md](docs/PLAN.md): folder structure, conventions and schemas
- [docs/RESEARCH.md](docs/RESEARCH.md): competitor and contractor research behind the design
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md): decisions made and what's deferred
- [docs/DEPLOY.md](docs/DEPLOY.md): VPS deployment (PM2 + nginx, auto-deployed by GitHub Actions), backups, operations
- [CHANGELOG.md](CHANGELOG.md): what shipped and a manual test checklist
