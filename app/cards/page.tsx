import Link from "next/link";
import { Suspense } from "react";
import { getCards } from "@/lib/data/cards";
import CardImage from "@/components/card-image";

export const dynamic = "force-dynamic";

async function CardGrid() {
  const cards = await getCards();

  if (cards.length === 0) return <p className="empty">No cards yet.</p>;

  return (
    <div className="card-grid">
      {cards.map((card) => (
        <Link key={card.id} href={`/cards/${card.id}`} className="card-tile">
          <CardImage src={card.imageUrl} name={card.name} className="card-tile-image" />
          <div className="card-tile-info">
            <strong>{card.name}</strong>
            <span>
              {card.set} #{card.cardNumber}
            </span>
            <span className="muted">
              {card.averageRating
                ? `★ ${card.averageRating.toFixed(1)} (${card.ratingCount} rating${card.ratingCount === 1 ? "" : "s"})`
                : "No ratings yet"}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function CardsPage() {
  return (
    <main className="container">
      <h1>Cards</h1>
      <Suspense fallback={<p className="empty">Loading cards…</p>}>
        <CardGrid />
      </Suspense>
    </main>
  );
}
