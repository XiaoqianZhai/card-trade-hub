import { prisma } from "@/lib/prisma";

export type ListingFilters = {
  type?: "SELL" | "TRADE" | "WANT";
  status?: "OPEN" | "DONE";
};

export type ListingWithRelations = {
  id: number;
  memberId: number;
  status: "OPEN" | "DONE";
  type: "SELL" | "TRADE" | "WANT";
  price: number | null;
  condition: "MINT" | "NEAR_MINT" | "GOOD" | "PLAYED";
  card: { id: number; name: string; set: string; cardNumber: string; imageUrl: string };
  member: { id: number; name: string };
  createdAt: Date;
};

export async function getListings(filters: ListingFilters = {}): Promise<ListingWithRelations[]> {
  return prisma.listing.findMany({
    where: {
      ...(filters.type ? { type: filters.type } : {}),
      ...(filters.status ? { status: filters.status } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { card: true, member: true },
  });
}
