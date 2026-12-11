import { prisma } from "@/lib/prisma";
import { getActingMember } from "@/lib/api";
import { CardCondition, ListingType } from "@/app/generated/prisma/enums";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? undefined;
  const status = url.searchParams.get("status") ?? undefined;

  const listings = await prisma.listing.findMany({
    where: {
      ...(type ? { type: type as keyof typeof ListingType } : {}),
      ...(status ? { status: status as "OPEN" | "DONE" } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { card: true, member: true },
  });
  return Response.json(listings);
}

export async function POST(request: Request) {
  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  const { cardId, type, condition, price } = (body ?? {}) as {
    cardId?: unknown;
    type?: unknown;
    condition?: unknown;
    price?: unknown;
  };

  const id = typeof cardId === "number" ? cardId : NaN;
  const card =
    Number.isInteger(id) && id > 0
      ? await prisma.card.findUnique({ where: { id } })
      : null;
  if (!card) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }

  if (typeof type !== "string" || !(type in ListingType)) {
    return Response.json(
      { error: "Type must be SELL, TRADE or WANT." },
      { status: 400 },
    );
  }

  if (typeof condition !== "string" || !(condition in CardCondition)) {
    return Response.json(
      { error: "Condition must be MINT, NEAR_MINT, GOOD or PLAYED." },
      { status: 400 },
    );
  }

  const hasPrice = price !== undefined && price !== null;
  if (type === "SELL") {
    if (!hasPrice || typeof price !== "number" || !Number.isInteger(price) || price <= 0) {
      return Response.json(
        { error: "A sale listing needs a price above $0." },
        { status: 400 },
      );
    }
  } else if (hasPrice) {
    return Response.json(
      { error: "Only sale listings have a price." },
      { status: 400 },
    );
  }

  const listing = await prisma.listing.create({
    data: {
      cardId: card.id,
      memberId: member.id,
      type: type as ListingType,
      condition: condition as CardCondition,
      ...(type === "SELL" ? { price } : {}),
    },
    include: { card: true, member: true },
  });
  return Response.json(listing, { status: 201 });
}
