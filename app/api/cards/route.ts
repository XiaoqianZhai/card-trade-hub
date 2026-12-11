import { getCards, getCardBrowser, type CardSort } from "@/lib/data/cards";

const SORTS: CardSort[] = ["name", "price", "rating", "change"];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || undefined;
  const set = searchParams.get("set")?.trim() || undefined;
  const sortParam = searchParams.get("sort");
  const pageParam = searchParams.get("page");

  // no params: the full list, same as before the binder got search/filter/sort
  if (!q && !set && !sortParam && !pageParam) {
    const cards = await getCards();
    return Response.json(cards);
  }

  const sort = SORTS.includes(sortParam as CardSort) ? (sortParam as CardSort) : undefined;
  const page = pageParam === null ? undefined : Number.parseInt(pageParam, 10);
  const result = await getCardBrowser({
    q,
    set,
    sort,
    page: page !== undefined && Number.isFinite(page) && page > 0 ? page : undefined,
  });
  return Response.json(result);
}
