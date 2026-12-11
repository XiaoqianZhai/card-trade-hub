import { getPsaPop } from "@/lib/data/cards";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const cardId = Number(id);
  const pop =
    Number.isInteger(cardId) && cardId > 0 ? await getPsaPop(cardId) : null;
  if (!pop) {
    return Response.json({ error: "Card not found." }, { status: 404 });
  }
  return Response.json(pop);
}
