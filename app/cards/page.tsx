import Link from "next/link";
import { Suspense } from "react";
import { getCards } from "@/lib/data/cards";
import CardImage from "@/components/card-image";
import MarketBadge from "@/components/market-badge";

export const dynamic = "force-dynamic";

async function BinderGrid() {
  const cards = await getCards();

  if (cards.length === 0) return <p className="empty">No cards yet.</p>;

  return (
    <div className="binder" role="list">
      {cards.map((card) => (
        <div role="listitem" className="pocket" key={card.id}>
          <Link href={`/cards/${card.id}`} className="pocket-card">
            <CardImage src={card.imageUrl} name={card.name} className="pocket-image" />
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

export default function CardsPage() {
  return (
    <main className="container">
      <h1>The binder</h1>
      <p className="muted binder-hint">
        Every card the community tracks. Open one to rate its art and see open listings.
      </p>
      <Suspense fallback={<p className="empty">Loading the binder…</p>}>
        <BinderGrid />
      </Suspense>
    </main>
  );
}
