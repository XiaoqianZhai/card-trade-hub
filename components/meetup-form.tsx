"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getActingAs } from "@/lib/acting-member";

type MeetupValues = {
  id: number;
  title: string;
  description: string;
  location: string;
  startsAt: string;
  maxAttendees: number;
};

type Props =
  | { mode: "create" }
  | { mode: "edit"; meetup: MeetupValues };

type Message = { type: "success" | "error"; text: string };

function toLocalInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function MeetupForm(props: Props) {
  const router = useRouter();
  const editing = props.mode === "edit";
  const [title, setTitle] = useState(editing ? props.meetup.title : "");
  const [description, setDescription] = useState(editing ? props.meetup.description : "");
  const [location, setLocation] = useState(editing ? props.meetup.location : "");
  const [startsAt, setStartsAt] = useState(
    editing ? toLocalInputValue(new Date(props.meetup.startsAt)) : "",
  );
  const [maxAttendees, setMaxAttendees] = useState(
    editing ? String(props.meetup.maxAttendees) : "",
  );
  const [message, setMessage] = useState<Message | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const me = getActingAs();
    if (!me) {
      setMessage({ type: "error", text: "Pick who you are acting as first (top right)." });
      return;
    }
    if (title.trim() === "") {
      setMessage({ type: "error", text: "Title can't be blank." });
      return;
    }
    if (location.trim() === "") {
      setMessage({ type: "error", text: "Location can't be blank." });
      return;
    }
    if (startsAt === "" || new Date(startsAt).getTime() <= Date.now()) {
      setMessage({ type: "error", text: "Start time must be in the future." });
      return;
    }
    const max = Number(maxAttendees);
    if (maxAttendees === "" || !Number.isInteger(max) || max < 1) {
      setMessage({ type: "error", text: "Max people must be at least 1." });
      return;
    }

    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch(editing ? `/api/meetups/${props.meetup.id}` : "/api/meetups", {
        method: editing ? "PATCH" : "POST",
        headers: { "content-type": "application/json", "x-member-id": String(me.id) },
        body: JSON.stringify({
          title,
          description,
          location,
          startsAt: new Date(startsAt).toISOString(),
          maxAttendees: max,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        if (editing) {
          setMessage({ type: "success", text: "Meetup updated." });
          router.refresh();
        } else {
          setMessage({ type: "success", text: "Meetup created! Taking you there…" });
          setTimeout(() => router.push(`/meetups/${data.id}`), 900);
        }
      } else {
        setMessage({
          type: "error",
          text: data?.error ?? `Something went wrong (${res.status}).`,
        });
      }
    } catch {
      setMessage({ type: "error", text: "Could not reach the server. Try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="rate-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Saturday Trade Night"
        />
      </label>
      <label>
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What's the plan?"
        />
      </label>
      <label>
        Location
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Where do we meet?"
        />
      </label>
      <label>
        Starts at
        <input
          type="datetime-local"
          value={startsAt}
          onChange={(event) => setStartsAt(event.target.value)}
        />
      </label>
      <label>
        Max people
        <input
          type="number"
          min="1"
          step="1"
          value={maxAttendees}
          onChange={(event) => setMaxAttendees(event.target.value)}
          placeholder="e.g. 8"
        />
      </label>
      <button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : editing ? "Save changes" : "Create meetup"}
      </button>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
    </form>
  );
}
