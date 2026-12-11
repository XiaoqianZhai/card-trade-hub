"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";

export default function DeleteRatingButton({
  cardId,
  memberId,
}: {
  cardId: number;
  memberId: number;
}) {
  const router = useRouter();
  const [mine, setMine] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const sync = () => setMine(getActingAs()?.id === memberId);
    sync();
    return onActingAsChanged(sync);
  }, [memberId]);

  if (!mine) return null;

  async function handleDelete() {
    const me = getActingAs();
    if (!me) return;
    if (!window.confirm("Delete your rating?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/cards/${cardId}/ratings`, {
        method: "DELETE",
        headers: { "x-member-id": String(me.id) },
      });
      if (res.ok) {
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        window.alert(data?.error ?? `Could not delete the rating (${res.status}).`);
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button type="button" className="button-danger" onClick={handleDelete} disabled={deleting}>
      {deleting ? "Deleting…" : "Delete"}
    </button>
  );
}
