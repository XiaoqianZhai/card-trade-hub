"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";

type Props = {
  listingId: number;
  memberId: number;
  status: "OPEN" | "DONE";
};

type Message = { type: "success" | "error"; text: string };

export default function ListingActions({ listingId, memberId, status }: Props) {
  const router = useRouter();
  const [mine, setMine] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    const sync = () => setMine(getActingAs()?.id === memberId);
    sync();
    return onActingAsChanged(sync);
  }, [memberId]);

  if (!mine) return null;

  async function markDone() {
    setBusy(true);
    setMessage(null);
    try {
      const me = getActingAs();
      const res = await fetch(`/api/listings/${listingId}`, {
        method: "PATCH",
        headers: { "x-member-id": String(me?.id ?? "") },
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setMessage({ type: "success", text: "Marked as done." });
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

  async function remove() {
    if (!window.confirm("Delete this listing?")) return;
    setBusy(true);
    setMessage(null);
    try {
      const me = getActingAs();
      const res = await fetch(`/api/listings/${listingId}`, {
        method: "DELETE",
        headers: { "x-member-id": String(me?.id ?? "") },
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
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
    <div className="listing-actions">
      {status === "OPEN" && (
        <button type="button" onClick={markDone} disabled={busy}>
          Mark done
        </button>
      )}
      <button type="button" className="button-danger" onClick={remove} disabled={busy}>
        Delete
      </button>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
    </div>
  );
}
