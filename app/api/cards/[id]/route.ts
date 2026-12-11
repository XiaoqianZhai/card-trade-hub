import { getCardDetail } from "@/lib/data/cards";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const cardId = Number(id);
  const card =
    Number.isInteger(cardId) && cardId > 0 ? await getCardDetail(cardId) : null;
  if (!card) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }
  return Response.json(card);
}
