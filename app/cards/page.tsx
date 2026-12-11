import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import CardImage from "@/components/card-image";

export const dynamic = "force-dynamic";

async function CardGrid() {
  const cards = await prisma.card.findMany({
    orderBy: [{ set: "asc" }, { cardNumber: "asc" }],
    include: { ratings: { select: { stars: true } } },
  });

  if (cards.length === 0) return <p className="empty">No cards yet.</p>;

  return (
    <div className="card-grid">
      {cards.map((card) => {
        const count = card.ratings.length;
        const avg =
          count === 0 ? null : card.ratings.reduce((sum, r) => sum + r.stars, 0) / count;
        return (
          <Link key={card.id} href={`/cards/${card.id}`} className="card-tile">
            <CardImage src={card.imageUrl} name={card.name} className="card-tile-image" />
            <div className="card-tile-info">
              <strong>{card.name}</strong>
              <span>
                {card.set} #{card.cardNumber}
              </span>
              <span className="muted">
                {avg
                  ? `★ ${avg.toFixed(1)} (${count} rating${count === 1 ? "" : "s"})`
                  : "No ratings yet"}
              </span>
            </div>
          </Link>
        );
      })}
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
