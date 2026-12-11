"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getActingAs, onActingAsChanged } from "@/lib/acting-member";

type CardOption = { id: number; name: string; set: string; cardNumber: string };

type Message = { type: "success" | "error"; text: string };

const TYPES = ["SELL", "TRADE", "WANT"] as const;
const CONDITIONS = ["MINT", "NEAR_MINT", "GOOD", "PLAYED"] as const;

export default function ListingForm({ cards }: { cards: CardOption[] }) {
  const router = useRouter();
  const [cardId, setCardId] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("SELL");
  const [condition, setCondition] = useState<(typeof CONDITIONS)[number]>("NEAR_MINT");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState<Message | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const sync = () => setSignedIn(getActingAs() !== null);
    sync();
    return onActingAsChanged(sync);
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const me = getActingAs();
    if (!me) {
      setMessage({ type: "error", text: "Pick who you are acting as first (top right)." });
      return;
    }
    if (!cardId) {
      setMessage({ type: "error", text: "Pick a card." });
      return;
    }
    const body: Record<string, unknown> = {
      cardId: Number(cardId),
      type,
      condition,
    };
    if (type === "SELL") {
      const dollars = Number(price);
      if (price === "" || !Number.isFinite(dollars) || Math.round(dollars * 100) <= 0) {
        setMessage({ type: "error", text: "Enter a price above $0." });
        return;
      }
      body.price = Math.round(dollars * 100);
    }
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "content-type": "application/json", "x-member-id": String(me.id) },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setMessage({ type: "success", text: "Listing posted! Taking you to Trades…" });
        setTimeout(() => router.push("/"), 900);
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
        Card
        <select value={cardId} onChange={(event) => setCardId(event.target.value)}>
          <option value="">Choose a card…</option>
          {cards.map((card) => (
            <option key={card.id} value={card.id}>
              {card.name} — {card.set} #{card.cardNumber}
            </option>
          ))}
        </select>
      </label>
      <label>
        Type
        <select
          value={type}
          onChange={(event) => setType(event.target.value as (typeof TYPES)[number])}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t === "SELL" ? "Sell" : t === "TRADE" ? "Trade" : "Want"}
            </option>
          ))}
        </select>
      </label>
      <label>
        Condition
        <select
          value={condition}
          onChange={(event) =>
            setCondition(event.target.value as (typeof CONDITIONS)[number])
          }
        >
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>
              {c === "MINT"
                ? "Mint"
                : c === "NEAR_MINT"
                  ? "Near mint"
                  : c === "GOOD"
                    ? "Good"
                    : "Played"}
            </option>
          ))}
        </select>
      </label>
      {type === "SELL" && (
        <label>
          Price (USD)
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="e.g. 12.50"
          />
        </label>
      )}
      <button type="submit" disabled={submitting}>
        {submitting ? "Posting…" : "Post listing"}
      </button>
      {!signedIn && (
        <p className="empty">Tip: pick who you are acting as before posting.</p>
      )}
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
    </form>
  );
}
