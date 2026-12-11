# Development log

These prompts were drafted with help from Claude.

## The prompts, in order

### Prompt 1 — the idea and the plan

> hi! this is my final project. note: I'm drafting these prompts with help from Claude.
>
> idea: Card Trade Hub, a web app for a local Pokemon trading card community. the users are local collectors and players who right now trade, talk about cards and plan meetups in scattered group chats.
> what people can do:
> 1. post a trade listing for a card (sell / trade / want, price, condition) and later mark it done or delete it
> 2. rate a card's art 1-5 with a comment, and see the average rating and all comments on the card page
> 3. create a meetup event, sign up for it, with a max number of people
> scope decisions: no login (just an "acting as" member picker, I'll explain it in the README), no payments or chat. card images are only saved as image URLs, no image files in the repo.
> stack: Next.js + TypeScript, API routes, Prisma, PostgreSQL, Docker Compose.
>
> before writing any code, give me a short plan: the Prisma models and how they relate, the API endpoints, the pages, and the order we should build things in. keep it simple.

### Prompt 2 — scaffolding (step 1)

> looks good, let's go with this plan. two small changes: keep price in cents in the db but show dollars in the UI, and a meetup's start time has to be in the future.
>
> step 1 now:
> - my assignment 3 docker stack may still be running on ports 3000/5432 (in ~/Viber/ISBA2438/portfolio). stop it with docker compose down there first, no -v
> - create the Next.js + TypeScript app in this folder
> - docker-compose.yml with postgres 16 (named volume) and the app (Dockerfile) on port 3000. the app container runs prisma migrate deploy when it starts
> - prisma schema with the 6 models + the first migration checked in
> - seed (npx prisma db seed) with 4 members, these 6 cards, a few listings and ratings, and one upcoming meetup with 2 signups. don't make up rarity: [6 cards with set/number/image URLs]
> - .env.example with safe values, .gitignore, MIT LICENSE (Copyright 2026 Xiaoqian Zhai)
> - a footer line: not affiliated with Nintendo or The Pokemon Company, card images belong to their owners
> - check the migration and seed work with docker compose, then git init, commit, add remote git@github.com:XiaoqianZhai/card-trade-hub.git and push to main

### Prompt 3 — member picker + cards and ratings (step 2)

> step 2: member picker + cards and ratings.
> - a header with nav (Trades, Cards, Meetups) and the "acting as" member picker (GET /api/members)
> - /cards: grid with image, name, set and number, and average rating
> - /cards/[id]: big image, average rating and count, all ratings with member name and comment, and a form to rate 1-5 with a comment (POST /api/cards/[id]/ratings). if I already rated the card it updates my rating instead (that's my update case). also let me delete my own rating
> - validation: stars must be a whole number 1-5, comment can't be blank, no member picked -> 400 with a clear message. unknown card -> 404
> - show success and error messages in the UI, and empty states like "No ratings yet"
> - if an image URL fails to load, show a simple placeholder box with the card name
> test it with docker compose (valid and invalid cases), then commit and push.

### Prompt 4 — trade listings (step 3)

> step 3: trade listings.
> - / (Trades) shows all listings, newest first: card image and name, type, price in dollars, condition, who posted it, status. filter by type and by open/done
> - /listings/new form: pick a card, type, condition, and price (only for SELL)
> - only the member who posted a listing can mark it done or delete it (PATCH and DELETE /api/listings/[id])
> - the card page also shows the open listings for that card, so the card page has ratings + listings + members together (that's my related data view)
> - validation: price required and more than 0 for SELL, no price for TRADE/WANT, unknown card -> 404, not your listing -> 403, marking a done listing done again -> 409
> - success, error and empty messages like before
> test valid and invalid cases with docker compose, then commit and push.

### Prompt 5 — meetups (step 4)

> step 4: meetups.
> - /meetups lists upcoming meetups, soonest first, with date, location and spots taken like 3/8
> - /meetups/new: create a meetup (title, description, location, start time, max people). the creator is the acting member
> - /meetups/[id] shows the details, the creator, and everyone who signed up, with a Sign up / Cancel my signup button
> - the creator can edit the meetup (PATCH) or delete it. deleting a meetup also deletes its signups
> - validation: start time must be in the future, max people at least 1, title and location can't be blank, signing up twice -> 409, meetup full -> 409, lowering max people below the current signups -> 400, not the creator -> 403
> - success, error and empty messages like before
> test valid and invalid cases with docker compose, then commit and push.

### Prompt 6 — docs and final check (step 5)

> step 5: docs and a final check.
> - README.md: app name and description, intended users and use cases, tech stack and dependencies, env variable names with safe example values, how to start (docker compose up --build), how migrations run and the seed command, local URLs, and step by step instructions to reproduce the 3 workflows (with a couple of invalid cases to try). also a short note that the "acting as" picker is not a real login, and the card image disclaimer
> - an Architecture section in the README: the problem, the users, the main workflows, what each part does (pages/components, API routes, lib, Prisma, Postgres), and how data moves from the UI to the database and back
> - a system architecture diagram and an ER diagram in Mermaid in the README. they have to match the real code and schema exactly
> - docs/DEVELOPMENT.md: the main prompts I sent you in this chat in order (start it with "These prompts were drafted with help from Claude."), plus what we tested and the problems we found and fixed (Prisma 7 adapter, cacheComponents 404, etc.)
> - then test like a fresh clone: docker compose down -v, up --build, seed, go through each workflow once, restart the containers without -v and check a new record is still there
> commit, push, and give me the full SHA.

## What we tested

Every step was tested against the real `docker compose` stack (Postgres 16 + the Next.js app in containers) with `curl` and by checking the rendered HTML:

- **Step 1:** first migration applied; seed created 4 members / 6 cards / 6 listings / 7 ratings / 1 meetup with 2 signups (verified with `psql` counts); the app container runs `prisma migrate deploy` on boot ("No pending migrations to apply" in the logs); the site answers HTTP 200 on port 3000.
- **Step 2:** `GET /api/members`; rating create returns 201 and re-posting updates the same row (200, same id); stars 6 / 4.5 / `"5"` → 400; blank comment → 400; missing or unknown member header → 400 with a clear message; unknown card → 404 (API and page); delete own rating → 200, second delete → 404; "No ratings yet" empty states on a card without ratings.
- **Step 3:** valid SELL/TRADE creates (201); SELL without/zero/negative price → 400; TRADE/WANT with price → 400; bad type/condition → 400; unknown card → 404; PATCH/DELETE by a non-poster → 403; marking a done listing done again → 409; filters and empty states on the trades page; dollars shown (`$450.00` from 45000 cents).
- **Step 4:** meetup create with a future date (201); blank title/location → 400; past/invalid start time → 400; max 0 → 400; signup up to capacity (2/2) then full → 409; double signup → 409; non-creator edit/delete → 403; lowering max below signups → 400; delete cascades signups (verified in `psql`); unknown meetup → 404 (API and page).
- **Step 5:** fresh-clone rehearsal — `docker compose down -v`, `up --build`, seed, one pass through all three workflows, then a restart **without** `-v` to confirm data survives in the named volume.

### Prompt 7 — review fixes (step 5b)

> I reviewed the code against the assignment and want to fix two things:
> 1. the page files (app/page, app/cards, app/cards/[id], app/meetups, app/meetups/[id], app/listings/new) call prisma directly. I want a clearer split between the UI and the data layer: move those queries into lib data functions (like lib/data/cards.ts), and add the missing GET endpoints so every read also works through the API: GET /api/cards, GET /api/cards/[id] (card with its ratings + members + open listings), GET /api/meetups/[id] (meetup with creator and signups). the pages and the API routes should use the same lib functions
> 2. the system diagram is missing /api/meetups/[id] (PATCH/DELETE). update both diagrams and the README text so they match the code after this change, and add this review to docs/DEVELOPMENT.md
> then rebuild, rerun the workflow tests, commit, push, and give me the full SHA.

## Review fixes (step 5b)

- **Data layer split.** All Prisma queries moved out of the page files into `lib/data/` (`cards.ts`, `listings.ts`, `meetups.ts`, `members.ts`). The six pages now only render; every read goes through a data function.
- **Missing GET endpoints added** so every read also works through the API: `GET /api/cards` (summaries with average rating and count), `GET /api/cards/[id]` (card + average + ratings with member names + open listings with poster), `GET /api/meetups/[id]` (meetup + creator + signups). The pages and the GET routes call the exact same `lib/data` functions.
- **README/diagram fixes.** The system diagram had omitted `/api/meetups/[id]` (PATCH/DELETE); it now lists every route and shows `lib/data` between the pages/API routes and Prisma. Parts table and data-flow text updated to describe the layered structure. ER diagram unchanged (schema untouched).
- Re-ran the full workflow test suite against a rebuilt stack (valid + invalid cases for listings, ratings, meetups, plus the new GET endpoints and 404s).

## Problems we hit and how they were fixed

- **Prisma 8 RC installed by mistake.** `npm i -D prisma` grabbed the 8.0.0-RC while `@prisma/client` resolved to stable 7.x — a CLI/client version mismatch. Fixed by pinning both to Prisma 7.10.1.
- **Prisma 7 needs a driver adapter.** The new `prisma-client` generator emits a client that requires a driver adapter instead of the old Rust engine. Fixed by installing `@prisma/adapter-pg` and passing `new PrismaPg({ connectionString })` in `lib/prisma.ts`. Also: Prisma 7 no longer auto-loads `.env` — `prisma7.config.ts` (generated by `prisma init`) imports `dotenv/config` explicitly, and the seed script does the same.
- **`cacheComponents` broke real 404s.** The create-next-app scaffold enables `cacheComponents` (prerender + streaming). With it, a `notFound()` inside a streamed `<Suspense>` boundary renders the 404 UI but keeps **HTTP status 200** ("the shell starts the response with a 200" per the Next.js docs), which conflicted with the requirement "unknown card -> 404". Also `export const dynamic = "force-dynamic"` is rejected outright when `cacheComponents` is on. Fixed by removing `cacheComponents` from `next.config.ts` and using the documented classic model: DB-backed pages export `dynamic = "force-dynamic"`, which renders at request time and lets `notFound()` return a real 404.
- **Build-time prerender hit the database.** After switching models, `/cards` was missing the `dynamic` export, so `next build` tried to prerender it and failed because the DB isn't reachable during the Docker build. Every DB-backed page now exports `force-dynamic`.
- **Dockerfile ordering + `.dockerignore`.** `npm ci` runs the project's `postinstall` (`prisma generate`), which needs `prisma/schema.prisma` — so the Dockerfile copies the schema in before `npm ci`. `COPY . .` after that would have shipped the host's `node_modules` (with macOS binaries) into the Linux image, so `.dockerignore` excludes `node_modules`, `.next`, `.env*` and the generated client.
- **TypeScript narrowing quirks.** `type in ListingType` doesn't narrow a `string` to the enum union, so validated values are cast once after the check. A `Result` union with a `string | undefined` discriminant doesn't narrow by truthiness (empty string is falsy) — switched to `{ ok: false; error } | { ok: true; data }` with a boolean discriminant.
- **Nondeterministic seed IDs.** The seed originally created members/cards with `Promise.all`, so IDs were assigned in completion order (e.g. Mewtwo could be id 5 or 6, Ben could be id 3). Fixed by creating rows sequentially; ids are now deterministic (Ava=1, Ben=2, Chloe=3, Dev=4; Charizard=1 … Eevee=6), which the README's test commands rely on.
- **Port collision with an older project.** An assignment 3 stack was still holding ports 3000/5432; stopped it first with `docker compose down` (without `-v`, so its data was kept).
