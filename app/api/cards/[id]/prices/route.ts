import { getPriceHistory } from "@/lib/data/cards";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const cardId = Number(id);
  const history =
    Number.isInteger(cardId) && cardId > 0 ? await getPriceHistory(cardId) : null;
  if (!history) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }
  return Response.json(history);
}
