"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";
import MeetupForm from "@/components/meetup-form";

type MeetupValues = {
  id: number;
  title: string;
  description: string;
  location: string;
  startsAt: string;
  maxAttendees: number;
};

export default function MeetupManage({ meetup, creatorId }: { meetup: MeetupValues; creatorId: number }) {
  const router = useRouter();
  const [mine, setMine] = useState(false);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setMine(getActingAs()?.id === creatorId);
    sync();
    return onActingAsChanged(sync);
  }, [creatorId]);

  if (!mine) return null;

  async function handleDelete() {
    if (!window.confirm("Delete this meetup and its signups?")) return;
    setDeleting(true);
    setMessage(null);
    try {
      const me = getActingAs();
      const res = await fetch(`/api/meetups/${meetup.id}`, {
        method: "DELETE",
        headers: { "x-member-id": String(me?.id ?? "") },
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        router.push("/meetups");
      } else {
        setMessage(data?.error ?? `Something went wrong (${res.status}).`);
        setDeleting(false);
      }
    } catch {
      setMessage("Could not reach the server. Try again.");
      setDeleting(false);
    }
  }

  return (
    <div className="meetup-manage">
      <div className="listing-actions">
        <button type="button" onClick={() => setEditing(!editing)}>
          {editing ? "Close editor" : "Edit meetup"}
        </button>
        <button type="button" className="button-danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting…" : "Delete meetup"}
        </button>
      </div>
      {message && <p className="message error">{message}</p>}
      {editing && <MeetupForm mode="edit" meetup={meetup} />}
    </div>
  );
}
