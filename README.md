# Card Trade Hub

A web app for a local Pokemon trading card community. Today this group trades cards, talks about them and plans meetups in scattered group chats. Card Trade Hub puts the three things they actually do in one place:

- **Trade listings** — post a card as a sale (with a price), a trade, or a want, with its condition. Mark a listing done when the deal is made, or delete it.
- **Card art ratings** — rate a card's art 1–5 with a short comment. Every card page shows the average rating and all comments.
- **Meetups** — create a trading meetup with a date, a location and a maximum number of people. Members sign up until it's full, and can cancel again.
- **Market data (sample)** — every card page shows PSA population by grade and a 12-month price trend with the latest price and the % change, drawn as a plain SVG chart. The **Market** page rounds up the top gainers, top losers, most expensive cards and highest PSA 10 populations. It is labeled as sample data: not real PSA or market data.
- **Members** — a directory of the community with profile pages showing each member's listings, ratings and meetups.
- **Auto-reply assistant** — a keyword-matched FAQ chat widget (no external AI) in the bottom-right corner of every page.

The whole site is styled as a "collector's vault": a dark midnight-navy theme with gold accents and holo-foil highlights, glassy sticky navbar, card images with a 3D tilt that follows the mouse (disabled for `prefers-reduced-motion`), and an original inline-SVG emblem (a small stack of cards with a gold foil star — not a Pokeball, nothing from the official games).

## Who it's for

Local collectors and players of the Pokemon TCG. The three use cases map directly to the features above: showing off/finding cards to buy, swap or hunt for, deciding which cards are worth chasing based on art ratings, and organizing in-person trading evenings.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) with TypeScript — pages are React Server Components that read from the database directly; small client components handle forms and buttons
- Next.js API routes (`app/api/**/route.ts`) — reads (`GET`) and writes (create/update/delete); reads share the same `lib/data` functions the pages use
- [Prisma](https://www.prisma.io) 7 ORM with the `@prisma/adapter-pg` driver adapter
- PostgreSQL 16, run with Docker Compose (data lives in the named volume `pgdata`)
- No other runtime dependencies — no auth library, no UI framework, plain CSS

## Environment variables

| Variable       | Used for                  | Safe example value (from `.env.example`)                          |
| -------------- | ------------------------- | ----------------------------------------------------------------- |
| `DATABASE_URL` | Postgres connection string | `postgresql://postgres:postgres@localhost:5432/card_trade_hub?schema=public` |

Inside Docker Compose the host is `db` instead of `localhost`; the compose file sets that on the `app` service, so you don't need to change anything.

## How to start

```sh
docker compose up --build -d
```

This builds the app container and starts Postgres 16. On every start the `app` container runs `npx prisma migrate deploy`, which applies any checked-in migrations that aren't in the database yet.

The first time, seed the database with demo data (4 members, 100 tracked cards, 44 trade listings, 39 art ratings, sample PSA populations and 12-month price histories for all 100 cards, one upcoming meetup with 2 signups):

```sh
docker compose exec app npx tsx prisma/seed.ts
```

Then open the app:

- Trades: http://localhost:3000/
- Cards: http://localhost:3000/cards
- Market: http://localhost:3000/market
- Meetups: http://localhost:3000/meetups
- Members: http://localhost:3000/members

For local development without Docker running the app:

```sh
docker compose up -d db   # database only
npm install               # also generates the Prisma client (postinstall)
cp .env.example .env
npx prisma migrate dev    # create/apply migrations while developing
npx prisma db seed
npm run dev
```

Useful scripts: `npm run db:migrate` (migrate dev), `npm run db:seed` (seed), `npm run lint`, `npm run build`.

### How migrations work

The schema lives in `prisma/schema.prisma`; SQL migrations are checked into `prisma/migrations`. Two ways they run:

- **In Docker (production-style):** `prisma migrate deploy` runs automatically when the `app` container starts (see the `CMD` in the `Dockerfile`). It only applies existing migrations, never creates new ones.
- **While developing:** change `prisma/schema.prisma`, then run `npx prisma migrate dev --name what_changed` against the Dockerized database. Commit the generated migration folder.

## The three workflows, step by step

Pick who you are "acting as" in the header first (see the note below). The seed gives you four members: Ava Chen, Ben Ortiz, Chloe Park, Dev Patel.

### 1. Trade listings

1. Open http://localhost:3000/ and click **New listing**.
2. Pick a card (e.g. *Gengar ex — 30th Celebration #90*), type **Sell**, condition **Good**, price `60`, and post. You land back on Trades, your listing at the top with `$60.00` and an **Open** badge.
3. Prices are stored in cents and shown in dollars; trade and want listings show no price.
4. Your own listings show **Mark done** and **Delete** buttons. Mark it done — the badge flips to **Done** and it disappears from the `Open` filter.
5. Switch the picker to a different member: the buttons on listings they didn't post are gone.
6. Filter by type and by Open/Done with the two dropdowns.
7. The same feed is available as JSON: `curl http://localhost:3000/api/listings` (optionally `?type=SELL&status=OPEN`).

Invalid cases to try (see the exact requests in the API table above `app/api/listings`):

```sh
# sell listing without a price -> 400
curl -s -X POST http://localhost:3000/api/listings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"cardId":1,"type":"SELL","condition":"MINT"}'
# marking up someone else's listing -> 403 (listing 1 is Ava's)
curl -s -X PATCH http://localhost:3000/api/listings/1 -H "x-member-id: 2"
# marking it done -> 200 the first time (Ava is the poster), run it again -> 409
curl -s -X PATCH http://localhost:3000/api/listings/1 -H "x-member-id: 1"
# unknown card -> 404
curl -s -X POST http://localhost:3000/api/listings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"cardId":999,"type":"WANT","condition":"MINT"}'
```

### 2. Card art ratings

1. Open **Cards** — the binder shows every tracked card with its average rating. With 100 cards it has a search box (by name), a set filter, a sort dropdown (name / price / rating / price change) and pages of 24 cards. All of it lives in the URL query (`?q=mew&set=30th+Celebration&sort=price&page=2`), so filtered views work as shared links. As JSON: `curl http://localhost:3000/api/cards` (no params returns the full list; the same `q`, `set`, `sort` and `page` params return `{ cards, total, page, perPage, pageCount, sets }` — try `curl "http://localhost:3000/api/cards?q=mew&sort=price"`).
2. Open http://localhost:3000/cards/5 (*Mewtwo — 30th Celebration #63*): no ratings yet ("No ratings yet. Be the first to rate this card.").
3. Pick stars, write a comment, submit — the average, count and comment list update, and the form turns into "Update your rating".
4. Submit different stars: your rating is updated in place (one rating per member per card).
5. **Delete** removes your own rating; other people's ratings show no delete button.
6. The card page's data (card + average + ratings with member names + open listings) is also served as JSON: `curl http://localhost:3000/api/cards/5`.
7. Each card page also shows PSA population bars and a price trend (sample data, not real PSA or market data). Both are served as JSON — population with the total graded and the PSA 10 share, prices as one sample price per month:

```sh
curl -s http://localhost:3000/api/cards/1/psa-pop
curl -s http://localhost:3000/api/cards/1/prices
# unknown card -> 404 for both
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/api/cards/999/psa-pop
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/api/cards/999/prices
```

Invalid cases to try:

```sh
# stars out of range -> 400
curl -s -X POST http://localhost:3000/api/cards/1/ratings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"stars":6,"comment":"x"}'
# stars must be a whole number -> 400
curl -s -X POST http://localhost:3000/api/cards/1/ratings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"stars":4.5,"comment":"x"}'
# blank comment -> 400
curl -s -X POST http://localhost:3000/api/cards/1/ratings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"stars":5,"comment":"   "}'
# no member picked -> 400
curl -s -X POST http://localhost:3000/api/cards/1/ratings -H "content-type: application/json" \
  -d '{"stars":5,"comment":"x"}'
# unknown card -> 404 (and /cards/999 returns a real 404 page)
curl -s -X POST http://localhost:3000/api/cards/999/ratings -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"stars":5,"comment":"x"}'
```

### 3. Meetups with limited spots

1. Open **Meetups** — the seed has *Saturday Trade Night* (2/10 spots, upcoming).
2. Click **New meetup**: title, description, location, a future start time, max people `2`. You land on its page.
3. Act as two other members and **Sign up** with each — spots go 1/2, 2/2.
4. A third member sees a disabled **Meetup full** button; forcing it through the API returns 409 (below).
5. The creator sees **Edit meetup** and **Delete meetup**. Try lowering max people below the signups — rejected with 400.
6. Delete the meetup: it and its signups disappear (cascade in the schema).
7. A meetup with its creator and all signups is available as JSON: `curl http://localhost:3000/api/meetups/1`.

Invalid cases to try:

```sh
# signing up twice -> 409 (meetup 1 is seeded, Ben is already signed up)
curl -s -X POST http://localhost:3000/api/meetups/1/signups -H "x-member-id: 3"
# past start time -> 400
curl -s -X POST http://localhost:3000/api/meetups -H "content-type: application/json" \
  -H "x-member-id: 1" -d '{"title":"x","location":"y","startsAt":"2020-01-01T10:00:00.000Z","maxAttendees":8}'
# editing by a non-creator -> 403 (seeded meetup was created by Ava)
curl -s -X PATCH http://localhost:3000/api/meetups/1 -H "content-type: application/json" \
  -H "x-member-id: 2" -d '{"title":"x","location":"y","startsAt":"2027-06-01T10:00:00.000Z","maxAttendees":8}'
# unknown meetup -> 404
curl -s -X POST http://localhost:3000/api/meetups/999/signups -H "x-member-id: 1"
```

### 4. Market, members and the auto-reply assistant

1. Open **Market** (http://localhost:3000/market) — four panels from the sample data: top gainers, top losers, most expensive and highest PSA 10 population. Labeled "Sample data, not real PSA or market data."
2. Open **Members** (http://localhost:3000/members) — every member with their counts. Open a profile (e.g. http://localhost:3000/members/1, Ava Chen) to see their listings, art ratings, hosted meetups and upcoming signups. A member with their listings, ratings, meetups and signups is also served as JSON (unknown members -> 404):

```sh
curl -s http://localhost:3000/api/members/1
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/api/members/999
```

3. The chat bubble in the bottom-right corner of every page opens the **Auto-reply assistant**: a welcome message plus quick-question chips. Answers come from keyword matching over a built-in FAQ (how to post a listing, mark one done, rate a card, join or create a meetup, what PSA pop means, whether the market data is real, how acting-as works) with a fallback for anything else. No external AI API. The matching also runs as an endpoint — an empty or over-500-character message is rejected with 400:

```sh
curl -s -X POST http://localhost:3000/api/support -H "content-type: application/json" \
  -d '{"message":"How do I post a listing?"}'
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/support \
  -H "content-type: application/json" -d '{"message":"   "}'
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/support \
  -H "content-type: application/json" -d "{\"message\":\"$(printf 'x%.0s' {1..501})\"}"
```

## "Acting as" is not a login

There is no authentication in this app. The chip in the header ("Acting as: …") just chooses which seeded member your browser is acting as. The choice is stored in the browser's localStorage and sent along with every write request as an `x-member-id` header, which the API uses for ownership checks (only you can edit/delete your own listings, meetups, ratings). Anyone can claim to be anyone — that's a deliberate scope decision for this project, not a security model.

## Architecture

### The problem, the users, the workflows

Local trading communities coordinate in group chats: trade offers get buried, nobody remembers which meetups have room, and opinions about card art scatter everywhere. Card Trade Hub gives the community (local collectors and players, no accounts) three shared surfaces — trades, ratings, meetups — backed by one Postgres database.

### What each part does

| Part | What it does |
| ---- | ------------ |
| `app/page.tsx`, `app/cards/**`, `app/market`, `app/meetups/**`, `app/members/**`, `app/listings/new` | Pages. Server Components that read through `lib/data` and render HTML; DB-backed pages are `force-dynamic`. |
| `components/*` | Client components for everything interactive: site header (active nav links, global card search, hamburger menu), member picker (avatar chip), rate form, delete buttons, listing form, meetup form, signup toggle, the 3D-tilt card image with holo shine, the support chat widget and the inline-SVG logo. `listing-row` is a shared Server Component used by the trades feed, the card page and member profiles; the PSA pop bars and the price trend chart are server-rendered CSS/SVG, no chart library. |
| `app/api/**/route.ts` | JSON API for reads and writes. `GET` endpoints reuse the same `lib/data` functions the pages use; writes validate input, enforce ownership with the `x-member-id` header, and return proper status codes (400/403/404/409). `POST /api/support` answers from `lib/support-faq.ts` keyword matching, no external AI. |
| `lib/data/*` | Data layer: one module per entity (`cards`, `listings`, `meetups`, `members`). Every Prisma query the app makes lives here, so pages and API routes share the same functions. |
| `lib/prisma.ts` | Prisma Client singleton using the `@prisma/adapter-pg` driver adapter. |
| `lib/acting-member.ts` | Browser-side helper: the "acting as" member in localStorage + a change event. |
| `lib/support-faq.ts` | FAQ entries + keyword matcher for the auto-reply assistant. |
| `lib/api.ts`, `lib/meetup-input.ts` | Server-side helpers: resolve acting member from header, validate meetup payloads. |
| `lib/format.ts` | Display helpers (cents → dollars, condition/type/date labels). |
| `app/globals.css` | The "collector's vault" theme: midnight navy + gold + holo-foil gradient, glassy navbar, dark-safe WCAG AA contrast, colored type/condition badges. |
| `prisma/schema.prisma` + `prisma/migrations` | Data model and checked-in SQL migrations. |
| `prisma/seed.ts` | Demo data. |
| PostgreSQL 16 (Docker) | The database; data persists in the named volume `pgdata`. |

### How data moves

**Reading:** the browser requests a page → the Server Component in `app/` awaits it and calls a `lib/data` function (→ `lib/prisma.ts` → `@prisma/adapter-pg` → SQL → Postgres) → renders HTML → browser paints. The same `lib/data` functions back the `GET` API endpoints, so reading through the API gives exactly what the page shows. Example: the card page fetches the card, its ratings (with member names) and its open listings in one query.

**Writing:** a client component (e.g. the rate form) does `fetch()` with JSON and the `x-member-id` header → the API route validates the payload, checks the acting member and permissions → Prisma executes the insert/update/delete → the route answers JSON (201/200 or 400/403/404/409) → on success the component calls `router.refresh()`, Next.js re-renders the page's Server Components, and the new database state shows up.

### System architecture

```mermaid
flowchart TD
    B["Browser<br/>server-rendered pages + client components<br/>(acting-as member in localStorage,<br/>3D-tilt cards, support chat widget)"]
    subgraph APP["Next.js container, port 3000"]
        direction TB
        SC["Server Components<br/>app/page, app/cards, app/market, app/meetups, app/members<br/>read through lib/data"]
        DATA["lib/data<br/>cards · listings · meetups · members<br/>(shared by pages and API routes)"]
        API["API routes<br/>/api/members, /api/members/[id] (GET)<br/>/api/listings, /api/listings/[id] (PATCH, DELETE)<br/>/api/cards, /api/cards/[id], /api/cards/[id]/ratings (POST, DELETE)<br/>/api/cards/[id]/psa-pop, /api/cards/[id]/prices (GET)<br/>/api/meetups, /api/meetups/[id] (PATCH, DELETE), /api/meetups/[id]/signups<br/>/api/support (POST, keyword FAQ)"]
        FAQ["lib/support-faq.ts<br/>keyword matching, no external AI"]
        PRISMA["Prisma Client 7<br/>lib/prisma.ts + @prisma/adapter-pg"]
        MIGRATE["container start:<br/>npx prisma migrate deploy"]
    end
    PG[("PostgreSQL 16 container, port 5432<br/>database card_trade_hub<br/>data in named volume pgdata")]

    B -->|"GET /, /cards, /market, /meetups, /members → HTML"| SC
    B -->|"fetch JSON + x-member-id header"| API
    B -->|"POST /api/support"| FAQ
    API --> FAQ
    SC --> DATA
    API -->|"reads and writes"| DATA
    DATA -->|"queries"| PRISMA
    PRISMA -->|"SQL via pg adapter"| PG
    MIGRATE -->|"applies checked-in migrations"| PG
```

### Entity-relationship diagram

Matches `prisma/schema.prisma` exactly (one rating per member per card, one signup per member per meetup, cards deduped by name + set + number; PSA population and price history are seeded sample data, not real PSA or market data):

```mermaid
erDiagram
    MEMBER {
        int id PK
        string name UK
        datetime createdAt
    }
    CARD {
        int id PK
        string name "unique together with set + cardNumber"
        string set
        string cardNumber
        string imageUrl "external URL, no image files in the repo"
    }
    PSAPOP {
        int id PK
        int cardId FK
        string grade "10, 9, 8, 7, or 6 and below"
        int count "sample data, not real PSA data"
    }
    PRICEHISTORY {
        int id PK
        int cardId FK
        string month "YYYY-MM, Jan-Dec 2026 in the seed"
        int priceCents "sample data, not real market data"
    }
    LISTING {
        int id PK
        int cardId FK
        int memberId FK
        ListingType type "enum: SELL or TRADE or WANT"
        int price "nullable, in cents, only for SELL"
        CardCondition condition "enum: MINT or NEAR_MINT or GOOD or PLAYED"
        ListingStatus status "enum: OPEN or DONE, default OPEN"
        datetime createdAt
    }
    RATING {
        int id PK
        int cardId FK
        int memberId FK
        int stars "1-5, unique per member and card"
        string comment
        datetime createdAt
    }
    MEETUP {
        int id PK
        string title
        string description
        string location
        datetime startsAt "must be in the future, enforced in the API"
        int maxAttendees "at least 1, enforced in the API"
        int creatorId FK
        datetime createdAt
    }
    SIGNUP {
        int id PK
        int meetupId FK "unique per member, cascades on meetup delete"
        int memberId FK
    }

    CARD ||--o{ LISTING : "has"
    MEMBER ||--o{ LISTING : "posts"
    CARD ||--o{ RATING : "has"
    MEMBER ||--o{ RATING : "writes"
    CARD ||--o{ PSAPOP : "graded"
    CARD ||--o{ PRICEHISTORY : "tracked monthly"
    MEMBER ||--o{ MEETUP : "creates"
    MEETUP ||--o{ SIGNUP : "has"
    MEMBER ||--o{ SIGNUP : "makes"
```

## Disclaimer

This project is not affiliated with Nintendo or The Pokemon Company, and not affiliated with PSA. PSA population and price trend numbers are sample data, not real PSA or market data. Card images belong to their owners and are only ever referenced as external image URLs (no image files are stored in this repo). The app also renders a footer with this notice on every page.

See `docs/DEVELOPMENT.md` for how this project was built, including the prompts used and the problems hit along the way.
