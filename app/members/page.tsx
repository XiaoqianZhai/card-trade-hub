import Link from "next/link";
import Avatar from "@/components/avatar";
import { getMembersWithCounts } from "@/lib/data/members";
import { formatDateShort } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MembersPage() {
  const members = await getMembersWithCounts();

  return (
    <main className="container">
      <h1>Members</h1>
      <p className="muted binder-hint">
        The collectors behind the listings, ratings and trade nights. Open a profile to see their
        activity.
      </p>
      <div className="member-grid">
        {members.map((member) => (
          <Link key={member.id} href={`/members/${member.id}`} className="member-card">
            <Avatar member={member} size={64} />
            <span className="member-card-name">{member.name}</span>
            <span className="muted">Joined {formatDateShort(member.createdAt)}</span>
            <span className="member-stats">
              <span className="badge badge-SELL">{member._count.listings} listings</span>
              <span className="badge badge-TRADE">{member._count.ratings} ratings</span>
              <span className="badge badge-OPEN">
                {member._count.meetups} meetups · {member._count.signups} signups
              </span>
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
