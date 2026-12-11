import { notFound } from "next/navigation";
import { getMeetupDetail } from "@/lib/data/meetups";
import { formatDateTime } from "@/lib/format";
import SignupButton from "@/components/signup-button";
import MeetupManage from "@/components/meetup-manage";
import Avatar from "@/components/avatar";

export const dynamic = "force-dynamic";

export default async function MeetupDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const meetup = await getMeetupDetail(id);
  if (!meetup) notFound();

  return (
    <main className="container">
      <h1>{meetup.title}</h1>
      <p>
        {formatDateTime(meetup.startsAt)} · {meetup.location}
      </p>
      <p className="muted poster">
        <Avatar member={meetup.creator} /> Hosted by {meetup.creator.name}
      </p>
      {meetup.description && <p className="meetup-description">{meetup.description}</p>}
      <p className="average">
        {meetup.signups.length}/{meetup.maxAttendees} spots taken
      </p>
      <SignupButton
        meetupId={meetup.id}
        maxAttendees={meetup.maxAttendees}
        signupMemberIds={meetup.signups.map((s) => s.memberId)}
      />
      <MeetupManage
        meetup={{
          id: meetup.id,
          title: meetup.title,
          description: meetup.description,
          location: meetup.location,
          startsAt: meetup.startsAt.toISOString(),
          maxAttendees: meetup.maxAttendees,
        }}
        creatorId={meetup.creatorId}
      />
      <h2>Signed up ({meetup.signups.length})</h2>
      {meetup.signups.length === 0 ? (
        <p className="empty">Nobody has signed up yet.</p>
      ) : (
        <ul className="signup-list">
          {meetup.signups.map((signup) => (
            <li key={signup.id}>
              <Avatar member={signup.member} /> {signup.member.name}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
