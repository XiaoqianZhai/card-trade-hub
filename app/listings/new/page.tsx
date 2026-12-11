import { prisma } from "@/lib/prisma";
import ListingForm from "@/components/listing-form";

export const dynamic = "force-dynamic";

export default async function NewListingPage() {
  const cards = await prisma.card.findMany({
    orderBy: [{ set: "asc" }, { cardNumber: "asc" }],
  });

  return (
    <main className="container">
      <h1>New listing</h1>
      <ListingForm
        cards={cards.map((card) => ({
          id: card.id,
          name: card.name,
          set: card.set,
          cardNumber: card.cardNumber,
        }))}
      />
    </main>
  );
}
