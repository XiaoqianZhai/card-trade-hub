import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

async function findCard(id: string) {
  const cardId = Number(id);
  if (!Number.isInteger(cardId) || cardId <= 0) return null;
  return prisma.card.findUnique({ where: { id: cardId } });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const card = await findCard(id);
  if (!card) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }

  const rawMemberId = request.headers.get("x-member-id");
  const memberId = rawMemberId === null ? NaN : Number(rawMemberId);
  const member =
    Number.isInteger(memberId) && memberId > 0
      ? await prisma.member.findUnique({ where: { id: memberId } })
      : null;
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
  const { stars, comment } = (body ?? {}) as { stars?: unknown; comment?: unknown };

  if (typeof stars !== "number" || !Number.isInteger(stars) || stars < 1 || stars > 5) {
    return Response.json(
      { error: "Stars must be a whole number from 1 to 5." },
      { status: 400 },
    );
  }

  if (typeof comment !== "string" || comment.trim().length === 0) {
    return Response.json({ error: "Comment can't be blank." }, { status: 400 });
  }

  const data = { stars, comment: comment.trim() };
  const existing = await prisma.rating.findUnique({
    where: { cardId_memberId: { cardId: card.id, memberId: member.id } },
  });

  const rating = existing
    ? await prisma.rating.update({ where: { id: existing.id }, data })
    : await prisma.rating.create({
        data: { ...data, cardId: card.id, memberId: member.id },
      });

  return Response.json(rating, { status: existing ? 200 : 201 });
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const card = await findCard(id);
  if (!card) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }

  const rawMemberId = request.headers.get("x-member-id");
  const memberId = rawMemberId === null ? NaN : Number(rawMemberId);
  const member =
    Number.isInteger(memberId) && memberId > 0
      ? await prisma.member.findUnique({ where: { id: memberId } })
      : null;
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  const existing = await prisma.rating.findUnique({
    where: { cardId_memberId: { cardId: card.id, memberId: member.id } },
  });
  if (!existing) {
    return Response.json(
      { error: "You haven't rated this card." },
      { status: 404 },
    );
  }

  await prisma.rating.delete({ where: { id: existing.id } });
  return Response.json({ ok: true });
}
