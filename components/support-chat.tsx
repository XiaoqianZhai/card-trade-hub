"use client";

import { useEffect, useRef, useState } from "react";

type ChatMessage = { from: "bot" | "user"; text: string };

const WELCOME: ChatMessage = {
  from: "bot",
  text: "Welcome to Card Trade Hub! I'm the auto-reply assistant. Pick a question below or type your own about listings, ratings, meetups, PSA population or the sample market data.",
};

const QUICK_QUESTIONS = [
  "How do I post a listing?",
  "How do I mark a listing done?",
  "How do I rate a card?",
  "How do meetups work?",
  "What does PSA pop mean?",
  "Is the market data real?",
  "How does acting-as work?",
];

export default function SupportChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const firstOpen = useRef(true);

  useEffect(() => {
    if (open) {
      if (firstOpen.current) {
        firstOpen.current = false;
      }
      inputRef.current?.focus();
    } else {
      firstOpen.current = true;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setDraft("");
    setMessages((current) => [...current, { from: "user", text: message }]);
    setBusy(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setMessages((current) => [
        ...current,
        {
          from: "bot",
          text: res.ok ? data.reply : "Sorry, something went wrong. Please try again.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { from: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="support-root">
      {open && (
        <section className="support-panel" role="dialog" aria-label="Auto-reply assistant">
          <div className="support-head">
            <strong id="support-title">Auto-reply assistant</strong>
            <button
              type="button"
              className="support-close"
              aria-label="Close support chat"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
            >
              ✕
            </button>
          </div>
          <ul className="support-messages" ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <li key={index} className={`support-msg ${message.from}`}>
                {message.text}
              </li>
            ))}
            {busy && (
              <li className="support-msg bot" aria-label="Assistant is typing">
                …
              </li>
            )}
          </ul>
          <div className="support-chips" aria-label="Suggested questions">
            {QUICK_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                className="support-chip"
                onClick={() => send(question)}
              >
                {question}
              </button>
            ))}
          </div>
          <form
            className="support-form"
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={draft}
              maxLength={500}
              placeholder="Ask about listings, ratings, meetups…"
              aria-label="Your question"
              onChange={(event) => setDraft(event.target.value)}
            />
            <button type="submit" disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      )}
      <button
        ref={toggleRef}
        type="button"
        className="support-toggle"
        aria-label={open ? "Close support chat" : "Open support chat"}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
          <path
            d="M4 5.5h16v10.5H9.5L4 20.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
