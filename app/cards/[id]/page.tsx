import Link from "next/link";
import { notFound } from "next/navigation";
import { getCardDetail, getPsaPop, getPriceHistory } from "@/lib/data/cards";
import CardImage from "@/components/card-image";
import RateForm from "@/components/rate-form";
import DeleteRatingButton from "@/components/delete-rating-button";
import ListingRow from "@/components/listing-row";
import Avatar from "@/components/avatar";
import Stars from "@/components/stars";
import PsaPopSection from "@/components/psa-pop-section";
import PriceTrend from "@/components/price-trend";

export const dynamic = "force-dynamic";

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const card = await getCardDetail(id);
  if (!card) notFound();

  const [pop, history] = await Promise.all([getPsaPop(id), getPriceHistory(id)]);

  return (
    <main className="container">
      <div className="card-detail">
        <CardImage src={card.imageUrl} name={card.name} className="card-detail-image" tilt />
        <section>
        <h1>{card.name}</h1>
        <p className="muted">
          {card.set} #{card.cardNumber}
        </p>
        <p className="average">
          {card.averageRating ? (
            <>
              <span
                className="stars-gold average-star"
                role="img"
                aria-label={`Rated ${card.averageRating.toFixed(1)} out of 5 from ${card.ratingCount} rating${card.ratingCount === 1 ? "" : "s"}`}
              >
                ★
              </span>{" "}
              {card.averageRating.toFixed(1)} · {card.ratingCount} rating
              {card.ratingCount === 1 ? "" : "s"}
            </>
          ) : (
            "No ratings yet"
          )}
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
        {card.ratings.length === 0 ? (
          <p className="empty">No ratings yet. Be the first to rate this card.</p>
        ) : (
          <ul className="rating-list">
            {card.ratings.map((rating) => (
              <li key={rating.id} className="rating-item">
                <div className="rating-head">
                  <Avatar member={rating.member} />
                  <Link href={`/members/${rating.member.id}`} className="poster">
                    <strong>{rating.member.name}</strong>
                  </Link>
                  <Stars stars={rating.stars} />
                  <span className="muted">({rating.stars}/5)</span>
                  <DeleteRatingButton cardId={card.id} memberId={rating.memberId} />
                </div>
                <p>{rating.comment}</p>
              </li>
            ))}
          </ul>
        )}
        <h2>Open listings</h2>
        {card.openListings.length === 0 ? (
          <p className="empty">No open listings for this card yet.</p>
        ) : (
          <div className="listing-list">
            {card.openListings.map((listing) => (
              <ListingRow key={listing.id} listing={listing} />
            ))}
          </div>
        )}
        </section>
      </div>
      {pop && history && history.prices.length >= 2 && (
        <section className="market" aria-labelledby="market-heading">
          <h2 id="market-heading">Market data</h2>
          <p className="sample-note">Sample data, not real PSA or market data.</p>
          <div className="market-grid">
            <PsaPopSection pop={pop} />
            <PriceTrend history={history} />
          </div>
        </section>
      )}
    </main>
  );
}
