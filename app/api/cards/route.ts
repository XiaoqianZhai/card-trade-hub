import { getCards } from "@/lib/data/cards";

export async function GET() {
  const cards = await getCards();
  return Response.json(cards);
}
