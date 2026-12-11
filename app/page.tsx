import Link from "next/link";
import ListingRow from "@/components/listing-row";
import { getListings } from "@/lib/data/listings";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ type?: string; status?: string }>;
};

const VALID_TYPES = ["SELL", "TRADE", "WANT"];
const VALID_STATUSES = ["OPEN", "DONE"];

export default async function TradesPage({ searchParams }: PageProps) {
  const { type, status } = await searchParams;
  const typeFilter = type && VALID_TYPES.includes(type) ? (type as "SELL" | "TRADE" | "WANT") : undefined;
  const statusFilter = status && VALID_STATUSES.includes(status) ? (status as "OPEN" | "DONE") : undefined;
  const filtered = Boolean(typeFilter || statusFilter);

  const listings = await getListings({ type: typeFilter, status: statusFilter });

  return (
    <main className="container">
      <div className="page-head">
        <h1>Trades</h1>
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
    </main>
  );
}
