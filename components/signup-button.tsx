"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";

type Props = {
  meetupId: number;
  maxAttendees: number;
  signupMemberIds: number[];
};

type Message = { type: "success" | "error"; text: string };

export default function SignupButton({ meetupId, maxAttendees, signupMemberIds }: Props) {
  const router = useRouter();
  const [acting, setActing] = useState<{ id: number; name: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    const sync = () => setActing(getActingAs());
    sync();
    return onActingAsChanged(sync);
  }, []);

  const signedUp = acting !== null && signupMemberIds.includes(acting.id);
  const full = signupMemberIds.length >= maxAttendees;

  async function toggle() {
    if (!acting) {
      setMessage({ type: "error", text: "Pick who you are acting as first (top right)." });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/meetups/${meetupId}/signups`, {
        method: signedUp ? "DELETE" : "POST",
        headers: { "x-member-id": String(acting.id) },
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setMessage({
          type: "success",
          text: signedUp ? "Signup cancelled." : "You're signed up!",
        });
        router.refresh();
      } else {
        setMessage({
          type: "error",
          text: data?.error ?? `Something went wrong (${res.status}).`,
        });
      }
    } catch {
      setMessage({ type: "error", text: "Could not reach the server. Try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="signup-box">
      <button type="button" onClick={toggle} disabled={busy || (!signedUp && full)}>
        {busy
          ? "Saving…"
          : signedUp
            ? "Cancel my signup"
            : full
              ? "Meetup full"
              : "Sign up"}
      </button>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
    </div>
  );
}
