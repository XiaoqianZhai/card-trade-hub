# Card Trade Hub

A web app for a local Pokemon trading card community: trade listings (sell / trade / want), card art ratings, and meetup events.

## Stack

- Next.js (App Router) + TypeScript
- API routes
- Prisma 7 + PostgreSQL 16
- Docker Compose

## Running it

```sh
docker compose up --build -d
```

The `app` container runs `prisma migrate deploy` on startup, then serves the site on http://localhost:3000.

The first time, seed the database with demo data (4 members, 6 cards, sample listings/ratings, one upcoming meetup):

```sh
docker compose exec app npx tsx prisma/seed.ts
```

## Local development (without Docker for the app)

```sh
docker compose up -d db
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

## Notes

- There is no login. You pick who you are "acting as" from a member picker; see the README notes in later milestones.
- Not affiliated with Nintendo or The Pokemon Company. Card images belong to their owners.
