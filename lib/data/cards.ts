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
};

export async function getCards(): Promise<CardSummary[]> {
  const cards = await prisma.card.findMany({
    orderBy: [{ set: "asc" }, { cardNumber: "asc" }],
    include: { ratings: { select: { stars: true } } },
  });

  return cards.map((card) => {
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
    };
  });
}

export type CardDetail = CardSummary & {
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
