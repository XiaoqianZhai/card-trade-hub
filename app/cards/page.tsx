import Link from "next/link";
import { Suspense } from "react";
import { getCardBrowser, type CardBrowserQuery, type CardSort } from "@/lib/data/cards";
import CardImage from "@/components/card-image";
import MarketBadge from "@/components/market-badge";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ q?: string; set?: string; sort?: string; page?: string }>;
};

const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Set & number" },
  { value: "name", label: "Name (A–Z)" },
  { value: "price", label: "Price (high → low)" },
  { value: "rating", label: "Rating (high → low)" },
  { value: "change", label: "Price change (gainers first)" },
];

function parseQuery(searchParams: {
  q?: string;
  set?: string;
  sort?: string;
  page?: string;
}): CardBrowserQuery {
  const q = searchParams.q?.trim() || undefined;
  const set = searchParams.set?.trim() || undefined;
  const sort = SORT_OPTIONS.some((option) => option.value === searchParams.sort)
    ? (searchParams.sort as CardSort | undefined)
    : undefined;
  const parsed = Number.parseInt(searchParams.page ?? "", 10);
  const page = Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  return { q, set, sort, page };
}

function pageHref(query: CardBrowserQuery, page: number): string {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.set) params.set("set", query.set);
  if (query.sort) params.set("sort", query.sort);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/cards?${qs}` : "/cards";
}

async function BinderGrid({ query }: { query: CardBrowserQuery }) {
  const result = await getCardBrowser(query);

  return (
    <>
      <form className="filters" method="get">
        <label>
          Search
          <input type="search" name="q" defaultValue={query.q ?? ""} placeholder="Card name…" />
        </label>
        <label>
          Set
          <select name="set" defaultValue={query.set ?? ""}>
            <option value="">All sets</option>
            {result.sets.map((set) => (
              <option key={set} value={set}>
                {set}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select name="sort" defaultValue={query.sort ?? ""}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Apply</button>
      </form>

      <p className="muted binder-count">
        Showing {result.cards.length} of {result.total} card{result.total === 1 ? "" : "s"}
      </p>

      {result.cards.length === 0 ? (
        <p className="empty">
          No cards match this filter. <Link href="/cards">Clear the search</Link> to see the whole
          binder.
        </p>
      ) : (
        <div className="binder" role="list">
          {result.cards.map((card) => (
            <div role="listitem" className="pocket" key={card.id}>
              <Link href={`/cards/${card.id}`} className="pocket-card">
                <CardImage src={card.imageUrl} name={card.name} className="pocket-image" tilt />
                <span className="pocket-info">
                  <strong>{card.name}</strong>
                  <span className="muted">
                    {card.set} #{card.cardNumber}
                  </span>
                  <span className="muted">
                    {card.averageRating ? (
                      <>
                        <StarsInline average={card.averageRating} count={card.ratingCount} />
                      </>
                    ) : (
                      "No ratings yet"
                    )}
                  </span>
                  <MarketBadge psa10Pop={card.psa10Pop} priceChangePct={card.priceChangePct} />
                </span>
              </Link>
            </div>
          ))}
        </div>
      )}

      {result.pageCount > 1 && (
        <nav className="pager" aria-label="Binder pages">
          {result.page > 1 ? (
            <Link href={pageHref(query, result.page - 1)} rel="prev">
              ← Previous
            </Link>
          ) : (
            <span className="muted">← Previous</span>
          )}
          <span>
            Page {result.page} of {result.pageCount}
          </span>
          {result.page < result.pageCount ? (
            <Link href={pageHref(query, result.page + 1)} rel="next">
              Next →
            </Link>
          ) : (
            <span className="muted">Next →</span>
          )}
        </nav>
      )}
    </>
  );
}

function StarsInline({ average, count }: { average: number; count: number }) {
  const full = Math.round(average);
  return (
    <span role="img" aria-label={`Rated ${average.toFixed(1)} out of 5 from ${count} rating${count === 1 ? "" : "s"}`}>
      <span aria-hidden="true" className="stars-gold">
        {"★".repeat(full)}
        {"☆".repeat(5 - full)}
      </span>{" "}
      {average.toFixed(1)}
    </span>
  );
}

export default async function CardsPage({ searchParams }: PageProps) {
  const query = parseQuery(await searchParams);

  return (
    <main className="container">
      <h1>The binder</h1>
      <p className="muted binder-hint">
        Every card the community tracks. Search, filter and sort — the view is in the URL, so
        filtered binder pages can be shared as links. Open one to rate its art and see open
        listings.
      </p>
      <Suspense fallback={<p className="empty">Loading the binder…</p>}>
        <BinderGrid query={query} />
      </Suspense>
    </main>
  );
}
