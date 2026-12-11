import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CardImage from "@/components/card-image";
import RateForm from "@/components/rate-form";
import DeleteRatingButton from "@/components/delete-rating-button";

export const dynamic = "force-dynamic";

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  const card = await prisma.card.findUnique({
    where: { id },
    include: {
      ratings: { orderBy: { createdAt: "desc" }, include: { member: true } },
    },
  });
  if (!card) notFound();

  const count = card.ratings.length;
  const avg =
    count === 0 ? null : card.ratings.reduce((sum, r) => sum + r.stars, 0) / count;

  return (
    <main className="container card-detail">
      <CardImage src={card.imageUrl} name={card.name} className="card-detail-image" />
      <section>
        <h1>{card.name}</h1>
        <p className="muted">
          {card.set} #{card.cardNumber}
        </p>
        <p className="average">
          {avg
            ? `★ ${avg.toFixed(1)} · ${count} rating${count === 1 ? "" : "s"}`
            : "No ratings yet"}
        </p>
        <RateForm
          cardId={card.id}
          ratings={card.ratings.map((r) => ({
            memberId: r.memberId,
            stars: r.stars,
            comment: r.comment,
          }))}
        />
        <h2>Ratings</h2>
        {count === 0 ? (
          <p className="empty">No ratings yet. Be the first to rate this card.</p>
        ) : (
          <ul className="rating-list">
            {card.ratings.map((rating) => (
              <li key={rating.id} className="rating-item">
                <div className="rating-head">
                  <strong>{rating.member.name}</strong>
                  <span className="muted">
                    {"★".repeat(rating.stars)}
                    {"☆".repeat(5 - rating.stars)} ({rating.stars}/5)
                  </span>
                  <DeleteRatingButton cardId={card.id} memberId={rating.memberId} />
                </div>
                <p>{rating.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
