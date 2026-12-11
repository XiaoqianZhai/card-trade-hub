import Link from "next/link";
import CardImage from "@/components/card-image";
import ListingActions from "@/components/listing-actions";
import { formatCondition, formatListingType, formatPrice } from "@/lib/format";

type ListingRowData = {
  id: number;
  memberId: number;
  status: "OPEN" | "DONE";
  type: "SELL" | "TRADE" | "WANT";
  price: number | null;
  condition: "MINT" | "NEAR_MINT" | "GOOD" | "PLAYED";
  card: { id: number; name: string; set: string; cardNumber: string; imageUrl: string };
  member: { id: number; name: string };
};

export default function ListingRow({ listing }: { listing: ListingRowData }) {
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
        <span className="muted">posted by {listing.member.name}</span>
      </div>
      <div className="listing-meta">
        <span className={`badge badge-${listing.type}`}>{formatListingType(listing.type)}</span>
        <span className="muted">{formatCondition(listing.condition)}</span>
        {listing.type === "SELL" && listing.price !== null && (
          <strong>{formatPrice(listing.price)}</strong>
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
