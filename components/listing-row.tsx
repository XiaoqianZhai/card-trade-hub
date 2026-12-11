import Link from "next/link";
import Avatar from "@/components/avatar";
import CardImage from "@/components/card-image";
import ListingActions from "@/components/listing-actions";
import { formatCondition, formatListingType, formatPrice } from "@/lib/format";
import type { ListingWithRelations } from "@/lib/data/listings";

export default function ListingRow({ listing }: { listing: ListingWithRelations }) {
  return (
    <div className="listing-row">
      <Link href={`/cards/${listing.card.id}`} className="listing-thumb-link">
        <CardImage src={listing.card.imageUrl} name={listing.card.name} className="listing-thumb" />
      </Link>
      <div className="listing-info">
        <Link href={`/cards/${listing.card.id}`} className="listing-card-name">
          {listing.card.name}
        </Link>
        <span className="muted">
          {listing.card.set} #{listing.card.cardNumber}
        </span>
        <span className="muted listing-poster">
          <Link href={`/members/${listing.member.id}`} className="poster">
            <Avatar member={listing.member} size={22} /> {listing.member.name}
          </Link>
        </span>
      </div>
      <div className="listing-meta">
        <span className={`badge badge-${listing.type}`}>{formatListingType(listing.type)}</span>
        <span className={`badge badge-cond-${listing.condition}`}>
          {formatCondition(listing.condition)}
        </span>
        {listing.type === "SELL" && listing.price !== null && (
          <strong className="listing-price">{formatPrice(listing.price)}</strong>
        )}
        {listing.status === "DONE" ? (
          <span className="badge badge-DONE">Done</span>
        ) : (
          <span className="badge badge-OPEN">Open</span>
        )}
        <ListingActions listingId={listing.id} memberId={listing.memberId} status={listing.status} />
      </div>
    </div>
  );
}
