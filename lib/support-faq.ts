// Keyword-matched FAQ for the auto-reply assistant. No external AI API — the
// answers are matched by counting keyword hits per entry, longest keywords
// weigh more, and an unchanged fallback covers everything else.
export type FaqEntry = {
  keywords: string[];
  answer: string;
};

export const FALLBACK_REPLY =
  "I'm not sure about that one. I can help with posting or finishing listings, rating cards, meetups, PSA population and the sample market data, and how the acting-as picker works. Try one of those!";

const FAQ: FaqEntry[] = [
  {
    keywords: ["mark", "done", "close", "finish"],
    answer:
      "Open the Trades page and find a listing you posted yourself — it has a “Mark done” button. Click it and the badge flips from Open to Done (and it leaves the Open filter). You can also delete your listings entirely.",
  },
  {
    keywords: ["post", "create", "new", "listing", "sell", "trade", "want", "price"],
    answer:
      "Go to the Trades page and click “New listing”. Pick a card, choose Sell, Trade or Want, set the condition (plus a price for Sell listings), then post. You can mark it done or delete it later.",
  },
  {
    keywords: ["rate", "rating", "stars", "star", "review", "comment", "art"],
    answer:
      "Open any card from the Cards binder, pick 1–5 stars, write a short comment and submit. It's one rating per member per card — submitting again updates your rating, and you can delete your own rating.",
  },
  {
    keywords: ["meetup", "meetups", "join", "signup", "sign up", "rsvp", "event"],
    answer:
      "Open the Meetups page to see upcoming trade nights and click “Sign up” while spots remain (the badge shows spots taken). To plan your own, use “New meetup” — pick a future date, a location and a max number of people.",
  },
  {
    keywords: ["psa", "pop", "population", "graded", "grading", "slab"],
    answer:
      "PSA population is how many copies of a card PSA has graded at each grade (10, 9, 8, 7, and 6 or lower). Every card page shows the bars. Note: the numbers on this site are sample data, not real PSA data.",
  },
  {
    keywords: ["real", "market", "price", "prices", "trend", "value", "worth", "data"],
    answer:
      "No — none of it is real. All PSA populations and price trends on this site are clearly-labeled sample data for the demo, not real PSA or market data.",
  },
  {
    keywords: ["acting", "acting as", "login", "log in", "account", "who am i", "member picker", "switch"],
    answer:
      "There are no accounts or logins. Use the “Acting as” chip in the header to pick which seeded member your browser is acting as. It's sent with every write request so the site knows whose listings, ratings and meetups are yours. Anyone can claim to be anyone — it's a deliberate scope decision for this community app.",
  },
];

export function answerFor(message: string): string {
  const text = message.toLowerCase();
  let best: FaqEntry | null = null;
  let bestScore = 0;

  for (const entry of FAQ) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (text.includes(keyword)) {
        score += keyword.includes(" ") ? keyword.length : keyword.length + 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best ? best.answer : FALLBACK_REPLY;
}
