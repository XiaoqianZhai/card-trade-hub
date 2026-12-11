"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";

type Props = {
  cardId: number;
  ratings: { memberId: number; stars: number; comment: string }[];
};

type Message = { type: "success" | "error"; text: string };

export default function RateForm({ cardId, ratings }: Props) {
  const router = useRouter();
  const [memberId, setMemberId] = useState<number | null>(null);
  const [stars, setStars] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState<Message | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const sync = () => {
      const me = getActingAs();
      setMemberId(me?.id ?? null);
      const mine = me ? ratings.find((r) => r.memberId === me.id) : undefined;
      setStars(mine ? String(mine.stars) : "");
      setComment(mine?.comment ?? "");
    };
    sync();
    return onActingAsChanged(sync);
  }, [ratings]);

  const hasRating = memberId !== null && ratings.some((r) => r.memberId === memberId);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const me = getActingAs();
    if (!me) {
      setMessage({ type: "error", text: "Pick who you are acting as first (top right)." });
      return;
    }
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/cards/${cardId}/ratings`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-member-id": String(me.id) },
        body: JSON.stringify({ stars: Number(stars), comment }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setMessage({ type: "success", text: "Rating saved." });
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
      setSubmitting(false);
    }
  }

  return (
    <form className="rate-form" onSubmit={handleSubmit}>
      <h2>{hasRating ? "Update your rating" : "Rate this card"}</h2>
      <label>
        Stars
        <select value={stars} onChange={(event) => setStars(event.target.value)}>
          <option value="">Choose…</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        Comment
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="What do you think of the art?"
        />
      </label>
      <button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : hasRating ? "Update rating" : "Submit rating"}
      </button>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
    </form>
  );
}
