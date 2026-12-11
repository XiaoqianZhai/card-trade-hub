import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/avatar";
import CardImage from "@/components/card-image";
import ListingRow from "@/components/listing-row";
import Stars from "@/components/stars";
import { getMemberProfile } from "@/lib/data/members";
import { formatDateShort, formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const member = await getMemberProfile(id);
  if (!member) notFound();

  const upcomingSignups = member.signups.filter((signup) => signup.meetup.startsAt > new Date());

  return (
    <main className="container">
      <div className="profile-head">
        <Avatar member={member} size={84} />
        <div>
          <h1>{member.name}</h1>
          <p className="muted">Member since {formatDateShort(member.createdAt)}</p>
          <p className="member-stats">
            <span className="badge badge-SELL">{member.listings.length} listings</span>
            <span className="badge badge-TRADE">{member.ratings.length} ratings</span>
            <span className="badge badge-OPEN">{member.meetups.length} meetups hosted</span>
          </p>
        </div>
      </div>

      <h2>Listings</h2>
      {member.listings.length === 0 ? (
        <p className="empty">No listings yet.</p>
      ) : (
        <div className="listing-list">
          {member.listings.map((listing) => (
            <ListingRow key={listing.id} listing={listing} />
          ))}
        </div>
      )}

      <h2>Art ratings</h2>
      {member.ratings.length === 0 ? (
        <p className="empty">No ratings yet.</p>
      ) : (
        <ul className="profile-rating-list">
          {member.ratings.map((rating) => (
            <li key={rating.id} className="profile-rating-item">
              <Link href={`/cards/${rating.card.id}`} className="mini-card">
                <CardImage
                  src={rating.card.imageUrl}
                  name={rating.card.name}
                  className="mini-card-image"
                />
                <span className="market-rank-meta">
                  <strong>{rating.card.name}</strong>
                  <span className="muted">
                    {rating.card.set} #{rating.card.cardNumber}
                  </span>
                  <span>
                    <Stars stars={rating.stars} /> <span className="muted">({rating.stars}/5)</span>
                  </span>
                  <span className="muted">{rating.comment}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <h2>Meetups</h2>
      {member.meetups.length === 0 && upcomingSignups.length === 0 ? (
        <p className="empty">No meetups hosted or signed up for yet.</p>
      ) : (
        <div className="meetup-list">
          {member.meetups.map((meetup) => (
            <Link key={`hosted-${meetup.id}`} href={`/meetups/${meetup.id}`} className="meetup-card">
              <strong>{meetup.title}</strong>
              <span>{formatDateTime(meetup.startsAt)}</span>
              <span className="muted">{meetup.location}</span>
              <span>
                <span className="badge badge-OPEN">
                  {meetup.signups.length}/{meetup.maxAttendees} spots taken
                </span>{" "}
                <span className="muted">hosted</span>
              </span>
            </Link>
          ))}
          {upcomingSignups.map((signup) => (
            <Link
              key={`signup-${signup.id}`}
              href={`/meetups/${signup.meetup.id}`}
              className="meetup-card"
            >
              <strong>{signup.meetup.title}</strong>
              <span>{formatDateTime(signup.meetup.startsAt)}</span>
              <span className="muted">{signup.meetup.location}</span>
              <span>
                <span className="badge badge-OPEN">
                  {signup.meetup.signups.length}/{signup.meetup.maxAttendees} spots taken
                </span>{" "}
                <span className="muted">signed up</span>
              </span>
              <span className="muted poster">
                <Avatar member={signup.meetup.creator} size={20} /> hosted by{" "}
                {signup.meetup.creator.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
