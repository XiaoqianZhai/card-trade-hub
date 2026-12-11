import { prisma } from "@/lib/prisma";
import type { ListingWithRelations } from "@/lib/data/listings";

export type CardSummary = {
  id: number;
  name: string;
  set: string;
  cardNumber: string;
  imageUrl: string;
  ratingCount: number;
  averageRating: number | null;
  psa10Pop: number | null;
  priceChangePct: number | null;
};

export const CARDS_PER_PAGE = 24;

export type CardSort = "name" | "price" | "rating" | "change";

export type CardBrowserQuery = {
  q?: string;
  set?: string;
  sort?: CardSort;
  page?: number;
};

export type CardBrowserResult = {
  cards: CardSummary[];
  total: number;
  page: number;
  perPage: number;
  pageCount: number;
  sets: string[];
};

type CardRow = {
  id: number;
  name: string;
  set: string;
  cardNumber: string;
  imageUrl: string;
  ratings: { stars: number }[];
  psaPops: { count: number }[];
  priceHistory: { priceCents: number }[];
};

async function fetchCardRows(): Promise<CardRow[]> {
  return prisma.card.findMany({
    orderBy: [{ set: "asc" }, { cardNumber: "asc" }],
    include: {
      ratings: { select: { stars: true } },
      psaPops: { where: { grade: "10" }, select: { count: true } },
      priceHistory: { orderBy: { month: "asc" }, select: { priceCents: true } },
    },
  });
}

function toSummary(card: CardRow): { summary: CardSummary; latestPrice: number | null } {
  const count = card.ratings.length;
  const prices = card.priceHistory;
  const firstPrice = prices[0]?.priceCents;
  const lastPrice = prices[prices.length - 1]?.priceCents;
  return {
    summary: {
      id: card.id,
      name: card.name,
      set: card.set,
      cardNumber: card.cardNumber,
      imageUrl: card.imageUrl,
      ratingCount: count,
      averageRating:
        count === 0 ? null : card.ratings.reduce((sum, r) => sum + r.stars, 0) / count,
      psa10Pop: card.psaPops[0]?.count ?? null,
      priceChangePct:
        firstPrice && lastPrice
          ? Math.round(((lastPrice - firstPrice) / firstPrice) * 1000) / 10
          : null,
    },
    latestPrice: lastPrice ?? null,
  };
}

export async function getCards(): Promise<CardSummary[]> {
  const cards = await fetchCardRows();
  return cards.map((card) => toSummary(card).summary);
}

export async function getCardBrowser(query: CardBrowserQuery): Promise<CardBrowserResult> {
  const rows = await fetchCardRows();
  const rowsWithPrice = rows.map(toSummary);
  const sets = [...new Set(rows.map((row) => row.set))].sort((a, b) => a.localeCompare(b));

  let filtered = rowsWithPrice;
  if (query.q) {
    const needle = query.q.toLowerCase();
    filtered = filtered.filter((row) => row.summary.name.toLowerCase().includes(needle));
  }
  if (query.set) {
    filtered = filtered.filter((row) => row.summary.set === query.set);
  }

  const byName = (a: { summary: CardSummary }, b: { summary: CardSummary }) =>
    a.summary.name.localeCompare(b.summary.name) ||
    a.summary.set.localeCompare(b.summary.set) ||
    a.summary.cardNumber.localeCompare(b.summary.cardNumber, undefined, { numeric: true });

  switch (query.sort) {
    case "name":
      filtered.sort(byName);
      break;
    case "price":
      filtered.sort(
        (a, b) =>
          (b.latestPrice ?? -1) - (a.latestPrice ?? -1) ||
          (b.summary.priceChangePct ?? 0) - (a.summary.priceChangePct ?? 0) ||
          byName(a, b),
      );
      break;
    case "rating":
      filtered.sort(
        (a, b) =>
          (b.summary.averageRating ?? -1) - (a.summary.averageRating ?? -1) ||
          b.summary.ratingCount - a.summary.ratingCount ||
          byName(a, b),
      );
      break;
    case "change":
      filtered.sort(
        (a, b) =>
          (b.summary.priceChangePct ?? -Infinity) - (a.summary.priceChangePct ?? -Infinity) ||
          byName(a, b),
      );
      break;
  }

  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / CARDS_PER_PAGE));
  const page = Math.min(Math.max(1, query.page ?? 1), pageCount);
  const cards = filtered
    .slice((page - 1) * CARDS_PER_PAGE, page * CARDS_PER_PAGE)
    .map((row) => row.summary);

  return { cards, total, page, perPage: CARDS_PER_PAGE, pageCount, sets };
}

export type MarketOverview = {
  gainers: CardSummary[];
  losers: CardSummary[];
  priciest: { card: CardSummary; latestPriceCents: number | null }[];
  mostPopped: CardSummary[];
};

const MARKET_ROWS = 5;

export async function getMarketOverview(): Promise<MarketOverview> {
  const rows = await fetchCardRows().then((cards) => cards.map(toSummary));

  const byChangeDesc = [...rows].sort(
    (a, b) =>
      (b.summary.priceChangePct ?? -Infinity) - (a.summary.priceChangePct ?? -Infinity) ||
      byNameSummary(a.summary, b.summary),
  );
  const byPriceDesc = [...rows].sort(
    (a, b) => (b.latestPrice ?? -1) - (a.latestPrice ?? -1) || byNameSummary(a.summary, b.summary),
  );
  const byPopDesc = [...rows].sort(
    (a, b) =>
      (b.summary.psa10Pop ?? -1) - (a.summary.psa10Pop ?? -1) || byNameSummary(a.summary, b.summary),
  );

  return {
    gainers: byChangeDesc
      .filter((row) => (row.summary.priceChangePct ?? 0) > 0)
      .slice(0, MARKET_ROWS)
      .map((row) => row.summary),
    losers: [...byChangeDesc]
      .reverse()
      .filter((row) => (row.summary.priceChangePct ?? 0) < 0)
      .slice(0, MARKET_ROWS)
      .map((row) => row.summary),
    priciest: byPriceDesc.slice(0, MARKET_ROWS).map((row) => ({
      card: row.summary,
      latestPriceCents: row.latestPrice,
    })),
    mostPopped: byPopDesc.slice(0, MARKET_ROWS).map((row) => row.summary),
  };
}

function byNameSummary(a: CardSummary, b: CardSummary) {
  return (
    a.name.localeCompare(b.name) || a.set.localeCompare(b.set) || a.id - b.id
  );
}

// Deliberately NOT a CardSummary: the market fields live only in getCards
// (binder/home badges), so the /api/cards/[id] response stays unchanged.
export type CardDetail = {
  id: number;
  name: string;
  set: string;
  cardNumber: string;
  imageUrl: string;
  ratingCount: number;
  averageRating: number | null;
  ratings: {
    id: number;
    memberId: number;
    stars: number;
    comment: string;
    createdAt: Date;
    member: { id: number; name: string };
  }[];
  openListings: ListingWithRelations[];
};

export async function getCardDetail(id: number): Promise<CardDetail | null> {
  const card = await prisma.card.findUnique({
    where: { id },
    include: {
      ratings: { orderBy: { createdAt: "desc" }, include: { member: true } },
      listings: {
        where: { status: "OPEN" },
        orderBy: { createdAt: "desc" },
        include: { card: true, member: true },
      },
    },
  });
  if (!card) return null;

  const count = card.ratings.length;
  return {
    id: card.id,
    name: card.name,
    set: card.set,
    cardNumber: card.cardNumber,
    imageUrl: card.imageUrl,
    ratingCount: count,
    averageRating:
      count === 0 ? null : card.ratings.reduce((sum, r) => sum + r.stars, 0) / count,
    ratings: card.ratings.map((rating) => ({
      id: rating.id,
      memberId: rating.memberId,
      stars: rating.stars,
      comment: rating.comment,
      createdAt: rating.createdAt,
      member: { id: rating.member.id, name: rating.member.name },
    })),
    openListings: card.listings,
  };
}

const GRADE_ORDER = ["10", "9", "8", "7", "6 and below"];

export type PsaPopSummary = {
  cardId: number;
  totalGraded: number;
  psa10Share: number | null;
  grades: { grade: string; count: number }[];
};

export async function getPsaPop(cardId: number): Promise<PsaPopSummary | null> {
  const card = await prisma.card.findUnique({
    where: { id: cardId },
    select: { id: true },
  });
  if (!card) return null;

  const pops = await prisma.psaPop.findMany({ where: { cardId } });
  const total = pops.reduce((sum, pop) => sum + pop.count, 0);
  const psa10 = pops.find((pop) => pop.grade === "10")?.count ?? 0;
  return {
    cardId,
    totalGraded: total,
    psa10Share: total > 0 ? Math.round((psa10 / total) * 1000) / 10 : null,
    grades: [...pops]
      .sort((a, b) => GRADE_ORDER.indexOf(a.grade) - GRADE_ORDER.indexOf(b.grade))
      .map((pop) => ({ grade: pop.grade, count: pop.count })),
  };
}

export type PriceHistorySummary = {
  cardId: number;
  prices: { month: string; priceCents: number }[];
};

export async function getPriceHistory(cardId: number): Promise<PriceHistorySummary | null> {
  const card = await prisma.card.findUnique({
    where: { id: cardId },
    select: { id: true },
  });
  if (!card) return null;

  const prices = await prisma.priceHistory.findMany({
    where: { cardId },
    orderBy: { month: "asc" },
    select: { month: true, priceCents: true },
  });
  return { cardId, prices };
}
