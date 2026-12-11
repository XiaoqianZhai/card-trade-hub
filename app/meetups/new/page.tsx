import MeetupForm from "@/components/meetup-form";

export const dynamic = "force-dynamic";

export default function NewMeetupPage() {
  return (
    <main className="container">
      <h1>New meetup</h1>
      <MeetupForm mode="create" />
    </main>
  );
}
