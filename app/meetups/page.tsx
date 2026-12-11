import Link from "next/link";
import Avatar from "@/components/avatar";
import { getUpcomingMeetups } from "@/lib/data/meetups";
import { formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MeetupsPage() {
  const meetups = await getUpcomingMeetups();

  return (
    <main className="container">
      <div className="page-head">
        <h1>Meetups</h1>
        <Link href="/meetups/new" className="button-link">
          New meetup
        </Link>
      </div>
      {meetups.length === 0 ? (
        <p className="empty">No upcoming meetups. Plan one!</p>
      ) : (
        <div className="meetup-list">
          {meetups.map((meetup) => (
            <Link key={meetup.id} href={`/meetups/${meetup.id}`} className="meetup-card">
              <strong>{meetup.title}</strong>
              <span>{formatDateTime(meetup.startsAt)}</span>
              <span className="muted">{meetup.location}</span>
              <span>
                <span className="badge badge-OPEN">
                  {meetup.signups.length}/{meetup.maxAttendees} spots taken
                </span>
              </span>
              <span className="muted poster">
                <Avatar member={meetup.creator} size={20} /> hosted by {meetup.creator.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
