import Link from "next/link";
import Avatar from "@/components/avatar";
import CardImage from "@/components/card-image";
import Hero from "@/components/hero";
import ListingRow from "@/components/listing-row";
import MarketBadge from "@/components/market-badge";
import Stars from "@/components/stars";
import { getCards } from "@/lib/data/cards";
import { getListings } from "@/lib/data/listings";
import { getUpcomingMeetups } from "@/lib/data/meetups";
import { formatCondition, formatDateTime, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ type?: string; status?: string }>;
};

const VALID_TYPES = ["SELL", "TRADE", "WANT"];
const VALID_STATUSES = ["OPEN", "DONE"];

export default async function HomePage({ searchParams }: PageProps) {
  const { type, status } = await searchParams;
  const typeFilter = type && VALID_TYPES.includes(type) ? (type as "SELL" | "TRADE" | "WANT") : undefined;
  const statusFilter = status && VALID_STATUSES.includes(status) ? (status as "OPEN" | "DONE") : undefined;
  const filtered = Boolean(typeFilter || statusFilter);

  const [cards, listings, meetups] = await Promise.all([
    getCards(),
    getListings({ type: typeFilter, status: statusFilter }),
    getUpcomingMeetups(),
  ]);

  const topRated = cards
    .filter((card) => card.averageRating !== null)
    .sort(
      (a, b) =>
        (b.averageRating ?? 0) - (a.averageRating ?? 0) || b.ratingCount - a.ratingCount,
    )
    .slice(0, 3);
  const latestListings = listings.slice(0, 3);
  const nextMeetup = meetups[0];
  const cardsById = new Map(cards.map((card) => [card.id, card]));

  return (
    <main>
      <Hero cards={cards} />

      <div className="container home-sections">
        <section className="home-panel" aria-labelledby="top-rated-heading">
          <h2 id="top-rated-heading">Top rated art</h2>
          {topRated.length === 0 ? (
            <p className="empty">No ratings yet.</p>
          ) : (
            <ul className="mini-card-list">
              {topRated.map((card) => (
                <li key={card.id}>
                  <Link href={`/cards/${card.id}`} className="mini-card">
                    <CardImage
                      src={card.imageUrl}
                      name={card.name}
                      className="mini-card-image"
                    />
                    <span>
                      <strong>{card.name}</strong>
                      <span className="muted">
                        <Stars stars={Math.round(card.averageRating ?? 0)} />{" "}
                        {(card.averageRating ?? 0).toFixed(1)} ({card.ratingCount})
                      </span>
                      <MarketBadge psa10Pop={card.psa10Pop} priceChangePct={card.priceChangePct} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="home-panel" aria-labelledby="latest-listings-heading">
          <h2 id="latest-listings-heading">Latest listings</h2>
          {latestListings.length === 0 ? (
            <p className="empty">No listings yet. Post the first one!</p>
          ) : (
            <ul className="mini-card-list">
              {latestListings.map((listing) => (
                <li key={listing.id}>
                  <Link href={`/cards/${listing.card.id}`} className="mini-card">
                    <CardImage
                      src={listing.card.imageUrl}
                      name={listing.card.name}
                      className="mini-card-image"
                    />
                    <span>
                      <strong>{listing.card.name}</strong>
                      <span className="muted">
                        {listing.type === "SELL" && listing.price !== null
                          ? formatPrice(listing.price)
                          : listing.type === "TRADE"
                            ? "For trade"
                            : "Wanted"}{" "}
                        · {formatCondition(listing.condition)}
                      </span>
                      <span className="muted poster">
                        <Avatar member={listing.member} size={20} /> {listing.member.name}
                      </span>
                      <MarketBadge
                        psa10Pop={cardsById.get(listing.card.id)?.psa10Pop ?? null}
                        priceChangePct={cardsById.get(listing.card.id)?.priceChangePct ?? null}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="home-panel" aria-labelledby="next-meetup-heading">
          <h2 id="next-meetup-heading">Next meetup</h2>
          {nextMeetup ? (
            <Link href={`/meetups/${nextMeetup.id}`} className="next-meetup">
              <strong>{nextMeetup.title}</strong>
              <span>{formatDateTime(nextMeetup.startsAt)}</span>
              <span className="muted">{nextMeetup.location}</span>
              <span className="badge badge-OPEN">
                {nextMeetup.signups.length}/{nextMeetup.maxAttendees} spots taken
              </span>
              <span className="muted poster">
                <Avatar member={nextMeetup.creator} size={20} /> hosted by{" "}
                {nextMeetup.creator.name}
              </span>
            </Link>
          ) : (
            <p className="empty">No upcoming meetups. Plan one!</p>
          )}
        </section>
      </div>

      <div className="container">
        <div className="page-head">
          <h2>Trade feed</h2>
          <Link href="/listings/new" className="button-link">
            New listing
          </Link>
        </div>
        <form className="filters" method="get">
          <label>
            Type
            <select name="type" defaultValue={typeFilter ?? ""}>
              <option value="">All types</option>
              <option value="SELL">Sell</option>
              <option value="TRADE">Trade</option>
              <option value="WANT">Want</option>
            </select>
          </label>
          <label>
            Status
            <select name="status" defaultValue={statusFilter ?? ""}>
              <option value="">All</option>
              <option value="OPEN">Open</option>
              <option value="DONE">Done</option>
            </select>
          </label>
          <button type="submit">Apply</button>
        </form>
        {listings.length === 0 ? (
          <p className="empty">
            {filtered ? "No listings match this filter." : "No listings yet. Post the first one!"}
          </p>
        ) : (
          <div className="listing-list">
            {listings.map((listing) => (
              <ListingRow key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
