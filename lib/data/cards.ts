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

export async function getCards(): Promise<CardSummary[]> {
  const cards = await prisma.card.findMany({
    orderBy: [{ set: "asc" }, { cardNumber: "asc" }],
    include: {
      ratings: { select: { stars: true } },
      psaPops: { where: { grade: "10" }, select: { count: true } },
      priceHistory: { orderBy: { month: "asc" }, select: { priceCents: true } },
    },
  });

  return cards.map((card) => {
    const count = card.ratings.length;
    const prices = card.priceHistory;
    const firstPrice = prices[0]?.priceCents;
    const lastPrice = prices[prices.length - 1]?.priceCents;
    return {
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
    };
  });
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
