import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const cards = [
  {
    name: "Charizard ex",
    set: "Paldean Fates",
    cardNumber: "54",
    imageUrl: "https://images.pokemontcg.io/sv4pt5/54.png",
  },
  {
    name: "Pikachu",
    set: "30th Celebration",
    cardNumber: "23",
    imageUrl: "https://images.scrydex.com/pokemon/me55-23/small",
  },
  {
    name: "Umbreon ex",
    set: "Prismatic Evolutions",
    cardNumber: "161",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/161.png",
  },
  {
    name: "Gengar ex",
    set: "30th Celebration",
    cardNumber: "90",
    imageUrl: "https://images.scrydex.com/pokemon/me55-90/small",
  },
  {
    name: "Mewtwo",
    set: "30th Celebration",
    cardNumber: "63",
    imageUrl: "https://images.scrydex.com/pokemon/me55-63/small",
  },
  {
    name: "Eevee",
    set: "30th Celebration",
    cardNumber: "116",
    imageUrl: "https://images.scrydex.com/pokemon/me55-116/small",
  },
  {
    name: "Charizard",
    set: "30th Celebration: Classic Collection",
    cardNumber: "4",
    imageUrl: "https://images.scrydex.com/pokemon/me55c-4/small",
  },
  {
    name: "Pikachu ex",
    set: "30th Celebration",
    cardNumber: "149",
    imageUrl: "https://images.scrydex.com/pokemon/me55-149/small",
  },
  {
    name: "Umbreon",
    set: "30th Celebration",
    cardNumber: "91",
    imageUrl: "https://images.scrydex.com/pokemon/me55-91/small",
  },
  {
    name: "Mewtwo ex",
    set: "30th Celebration",
    cardNumber: "151",
    imageUrl: "https://images.scrydex.com/pokemon/me55-151/small",
  },
  {
    name: "Gengar",
    set: "30th Celebration: Classic Collection",
    cardNumber: "94",
    imageUrl: "https://images.scrydex.com/pokemon/me55c-94/small",
  },
  {
    name: "Eevee",
    set: "Delta Reign",
    cardNumber: "114",
    imageUrl: "https://images.scrydex.com/pokemon/me6-114/small",
  },
];

async function main() {
  await prisma.signup.deleteMany();
  await prisma.meetup.deleteMany();
  await prisma.rating.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.card.deleteMany();
  await prisma.member.deleteMany();

  // create sequentially so ids are deterministic: Ava=1, Ben=2, Chloe=3, Dev=4
  const ava = await prisma.member.create({ data: { name: "Ava Chen" } });
  const ben = await prisma.member.create({ data: { name: "Ben Ortiz" } });
  const chloe = await prisma.member.create({ data: { name: "Chloe Park" } });
  const dev = await prisma.member.create({ data: { name: "Dev Patel" } });

  // ids 1-6 in this order
  const charizard = await prisma.card.create({ data: cards[0] });
  const pikachu = await prisma.card.create({ data: cards[1] });
  const umbreon = await prisma.card.create({ data: cards[2] });
  const gengar = await prisma.card.create({ data: cards[3] });
  const mewtwo = await prisma.card.create({ data: cards[4] });
  const eevee = await prisma.card.create({ data: cards[5] });

  // six more cards, ids 7-12, no listings or ratings yet
  for (const card of cards.slice(6)) {
    await prisma.card.create({ data: card });
  }

  await prisma.listing.createMany({
    data: [
      {
        cardId: charizard.id,
        memberId: ava.id,
        type: "SELL",
        price: 45000,
        condition: "NEAR_MINT",
      },
      {
        cardId: umbreon.id,
        memberId: ben.id,
        type: "TRADE",
        condition: "MINT",
      },
      {
        cardId: pikachu.id,
        memberId: chloe.id,
        type: "WANT",
        condition: "GOOD",
      },
      {
        cardId: gengar.id,
        memberId: dev.id,
        type: "SELL",
        price: 6000,
        condition: "GOOD",
      },
      {
        cardId: mewtwo.id,
        memberId: ava.id,
        type: "TRADE",
        condition: "NEAR_MINT",
      },
      {
        cardId: eevee.id,
        memberId: dev.id,
        type: "SELL",
        price: 2500,
        condition: "PLAYED",
        status: "DONE",
      },
    ],
  });

  await prisma.rating.createMany({
    data: [
      {
        cardId: charizard.id,
        memberId: ava.id,
        stars: 5,
        comment: "The 30th anniversary art is stunning in person.",
      },
      {
        cardId: charizard.id,
        memberId: ben.id,
        stars: 4,
        comment: "Classic Charizard, slightly busy background.",
      },
      {
        cardId: umbreon.id,
        memberId: chloe.id,
        stars: 5,
        comment: "Best looking ex card of the whole set.",
      },
      {
        cardId: umbreon.id,
        memberId: dev.id,
        stars: 4,
        comment: "Great colors, hard to find at a fair price.",
      },
      {
        cardId: pikachu.id,
        memberId: ava.id,
        stars: 4,
        comment: "Cheeky little art, love the gold accents.",
      },
      {
        cardId: gengar.id,
        memberId: ben.id,
        stars: 3,
        comment: "Decent but the pose feels stiff.",
      },
      {
        cardId: eevee.id,
        memberId: chloe.id,
        stars: 5,
        comment: "Adorable. Instant favorite.",
      },
    ],
  });

  const meetup = await prisma.meetup.create({
    data: {
      title: "Saturday Trade Night",
      description:
        "Casual trades, deck chats and snack runs. Bring your binders and your duplicates.",
      location: "Mission City Grind, Santa Clara",
      startsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      maxAttendees: 10,
      creatorId: ava.id,
    },
  });

  await prisma.signup.createMany({
    data: [
      { meetupId: meetup.id, memberId: ben.id },
      { meetupId: meetup.id, memberId: chloe.id },
    ],
  });

  console.log(
    "Seed complete: 4 members, 12 cards, 6 listings, 7 ratings, 1 meetup with 2 signups",
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
