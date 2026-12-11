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
  {
    name: "Lugia",
    set: "30th Celebration",
    cardNumber: "121",
    imageUrl: "https://images.scrydex.com/pokemon/me55-121/small",
  },
  {
    name: "Rayquaza-EX",
    set: "30th Celebration: Classic Collection",
    cardNumber: "85",
    imageUrl: "https://images.scrydex.com/pokemon/me55c-85/small",
  },
  {
    name: "Gardevoir ex",
    set: "Paldean Fates",
    cardNumber: "217",
    imageUrl: "https://images.pokemontcg.io/sv4pt5/217.png",
  },
  {
    name: "Lucario",
    set: "30th Celebration",
    cardNumber: "83",
    imageUrl: "https://images.scrydex.com/pokemon/me55-83/small",
  },
  {
    name: "Greninja ex",
    set: "30th Celebration",
    cardNumber: "148",
    imageUrl: "https://images.scrydex.com/pokemon/me55-148/small",
  },
  {
    name: "Snorlax",
    set: "30th Celebration",
    cardNumber: "119",
    imageUrl: "https://images.scrydex.com/pokemon/me55-119/small",
  },
  {
    name: "Dragonite",
    set: "151",
    cardNumber: "149",
    imageUrl: "https://images.pokemontcg.io/sv3pt5/149.png",
  },
  {
    name: "Gyarados",
    set: "151",
    cardNumber: "130",
    imageUrl: "https://images.pokemontcg.io/sv3pt5/130.png",
  },
  {
    name: "Sylveon ex",
    set: "30th Celebration",
    cardNumber: "153",
    imageUrl: "https://images.scrydex.com/pokemon/me55-153/small",
  },
  {
    name: "Espeon",
    set: "30th Celebration",
    cardNumber: "69",
    imageUrl: "https://images.scrydex.com/pokemon/me55-69/small",
  },
  {
    name: "Vaporeon ex",
    set: "Prismatic Evolutions",
    cardNumber: "149",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/149.png",
  },
  {
    name: "Jolteon",
    set: "Delta Reign",
    cardNumber: "32",
    imageUrl: "https://images.scrydex.com/pokemon/me6-32/small",
  },
  {
    name: "Flareon",
    set: "Prismatic Evolutions",
    cardNumber: "13",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/13.png",
  },
  {
    name: "Leafeon ex",
    set: "Prismatic Evolutions",
    cardNumber: "144",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/144.png",
  },
  {
    name: "Glaceon ex",
    set: "Prismatic Evolutions",
    cardNumber: "150",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/150.png",
  },
  {
    name: "Bulbasaur",
    set: "Mega Evolution",
    cardNumber: "1",
    imageUrl: "https://images.pokemontcg.io/me1/1.png",
  },
  {
    name: "Squirtle",
    set: "Stellar Crown",
    cardNumber: "148",
    imageUrl: "https://images.pokemontcg.io/sv7/148.png",
  },
  {
    name: "Charmander",
    set: "Ascended Heroes",
    cardNumber: "20",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-20/small",
  },
  {
    name: "Psyduck",
    set: "Ascended Heroes",
    cardNumber: "226",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-226/small",
  },
  {
    name: "Jigglypuff",
    set: "Phantasmal Flames",
    cardNumber: "76",
    imageUrl: "https://images.pokemontcg.io/me2/76.png",
  },
  {
    name: "Mimikyu",
    set: "Phantasmal Flames",
    cardNumber: "42",
    imageUrl: "https://images.pokemontcg.io/me2/42.png",
  },
  {
    name: "Garchomp ex",
    set: "Paradox Rift",
    cardNumber: "219",
    imageUrl: "https://images.pokemontcg.io/sv4/219.png",
  },
  {
    name: "Arcanine",
    set: "Delta Reign",
    cardNumber: "19",
    imageUrl: "https://images.scrydex.com/pokemon/me6-19/small",
  },
];

// Sample market data, not real PSA or market data. One entry per card, in the
// same order as `cards` above: base price in cents (Jan 2026), 12-month trend
// as a fraction, and the PSA 10 population. Popular cards cost more, and
// roughly a third of the cards trend down for a believable mix.
const marketStats: { base: number; trend: number; pop10: number }[] = [
  { base: 42000, trend: 0.22, pop10: 1850 }, // Charizard ex
  { base: 8900, trend: 0.15, pop10: 3200 }, // Pikachu
  { base: 68000, trend: 0.31, pop10: 950 }, // Umbreon ex
  { base: 15000, trend: -0.08, pop10: 2100 }, // Gengar ex
  { base: 12500, trend: 0.05, pop10: 2700 }, // Mewtwo
  { base: 3500, trend: -0.12, pop10: 4100 }, // Eevee
  { base: 95000, trend: 0.4, pop10: 210 }, // Charizard Classic Collection
  { base: 26000, trend: 0.12, pop10: 2400 }, // Pikachu ex
  { base: 48000, trend: 0.27, pop10: 780 }, // Umbreon
  { base: 22000, trend: -0.05, pop10: 1900 }, // Mewtwo ex
  { base: 31000, trend: 0.09, pop10: 640 }, // Gengar Classic Collection
  { base: 2800, trend: 0.18, pop10: 3800 }, // Eevee Delta Reign
  { base: 52000, trend: 0.19, pop10: 880 }, // Lugia
  { base: 44000, trend: 0.35, pop10: 560 }, // Rayquaza-EX
  { base: 1200, trend: -0.15, pop10: 5200 }, // Gardevoir ex
  { base: 900, trend: 0.03, pop10: 6100 }, // Lucario
  { base: 8500, trend: 0.21, pop10: 2300 }, // Greninja ex
  { base: 1100, trend: -0.06, pop10: 5800 }, // Snorlax
  { base: 1300, trend: 0.08, pop10: 4900 }, // Dragonite
  { base: 750, trend: -0.11, pop10: 6600 }, // Gyarados
  { base: 2400, trend: 0.14, pop10: 4400 }, // Sylveon ex
  { base: 1900, trend: 0.06, pop10: 5100 }, // Espeon
  { base: 2100, trend: -0.04, pop10: 4700 }, // Vaporeon ex
  { base: 800, trend: 0.02, pop10: 6900 }, // Jolteon
  { base: 850, trend: -0.09, pop10: 6500 }, // Flareon
  { base: 1600, trend: 0.11, pop10: 5400 }, // Leafeon ex
  { base: 1700, trend: 0.07, pop10: 5300 }, // Glaceon ex
  { base: 400, trend: 0.05, pop10: 8200 }, // Bulbasaur
  { base: 450, trend: -0.03, pop10: 7900 }, // Squirtle
  { base: 500, trend: 0.24, pop10: 7600 }, // Charmander
  { base: 350, trend: -0.07, pop10: 9100 }, // Psyduck
  { base: 300, trend: 0.01, pop10: 9800 }, // Jigglypuff
  { base: 600, trend: 0.13, pop10: 7200 }, // Mimikyu
  { base: 1400, trend: -0.1, pop10: 5600 }, // Garchomp ex
  { base: 550, trend: 0.04, pop10: 8700 }, // Arcanine
];

async function main() {
  // One statement: wipes every table and restarts the id sequences, so
  // reseeding without dropping the Docker volume still produces the exact
  // same ids (and therefore the same market data) every time.
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE "Member", "Card", "Listing", "Rating", "Meetup", "Signup", "PsaPop", "PriceHistory" RESTART IDENTITY CASCADE',
  );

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

  // cards 7-35 in this order; none of them are referenced by the original
  // listings/ratings below, the ones with names get their own further down
  const extraCards: { id: number }[] = [];
  for (const card of cards.slice(6)) {
    extraCards.push(await prisma.card.create({ data: card }));
  }
  const [lugia, rayquaza, gardevoir, lucario, greninja, snorlax, dragonite, gyarados, sylveon, espeon, vaporeon, jolteon, , , , , , , charmander, , , , mimikyu, garchomp, arcanine] =
    extraCards;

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
      // listings on the newer cards, ids 7-22
      {
        cardId: lugia.id,
        memberId: ava.id,
        type: "SELL",
        price: 9500,
        condition: "MINT",
      },
      {
        cardId: rayquaza.id,
        memberId: ben.id,
        type: "TRADE",
        condition: "NEAR_MINT",
      },
      {
        cardId: gardevoir.id,
        memberId: chloe.id,
        type: "SELL",
        price: 1800,
        condition: "MINT",
      },
      {
        cardId: lucario.id,
        memberId: dev.id,
        type: "WANT",
        condition: "NEAR_MINT",
      },
      {
        cardId: greninja.id,
        memberId: ava.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: snorlax.id,
        memberId: ben.id,
        type: "SELL",
        price: 1500,
        condition: "NEAR_MINT",
      },
      {
        cardId: dragonite.id,
        memberId: chloe.id,
        type: "WANT",
        condition: "GOOD",
      },
      {
        cardId: gyarados.id,
        memberId: dev.id,
        type: "SELL",
        price: 900,
        condition: "GOOD",
        status: "DONE",
      },
      {
        cardId: sylveon.id,
        memberId: ava.id,
        type: "WANT",
        condition: "MINT",
      },
      {
        cardId: espeon.id,
        memberId: ben.id,
        type: "TRADE",
        condition: "NEAR_MINT",
      },
      {
        cardId: vaporeon.id,
        memberId: chloe.id,
        type: "SELL",
        price: 2200,
        condition: "MINT",
      },
      {
        cardId: jolteon.id,
        memberId: dev.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: charmander.id,
        memberId: ava.id,
        type: "SELL",
        price: 600,
        condition: "NEAR_MINT",
      },
      {
        cardId: mimikyu.id,
        memberId: ben.id,
        type: "WANT",
        condition: "GOOD",
      },
      {
        cardId: garchomp.id,
        memberId: chloe.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: arcanine.id,
        memberId: dev.id,
        type: "SELL",
        price: 400,
        condition: "PLAYED",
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
      // ratings on the newer cards
      {
        cardId: lugia.id,
        memberId: ava.id,
        stars: 5,
        comment: "The showdown art belongs in a frame.",
      },
      {
        cardId: rayquaza.id,
        memberId: ben.id,
        stars: 5,
        comment: "Gold border makes it pop.",
      },
      {
        cardId: gardevoir.id,
        memberId: chloe.id,
        stars: 4,
        comment: "Soft palette, lovely pose.",
      },
      {
        cardId: lucario.id,
        memberId: dev.id,
        stars: 4,
        comment: "Clean aura effects.",
      },
      {
        cardId: greninja.id,
        memberId: ava.id,
        stars: 4,
        comment: "Water trails everywhere, so good.",
      },
      {
        cardId: snorlax.id,
        memberId: ben.id,
        stars: 3,
        comment: "Cute but very static.",
      },
      {
        cardId: dragonite.id,
        memberId: dev.id,
        stars: 5,
        comment: "Big friendly dragon, great colors.",
      },
      {
        cardId: sylveon.id,
        memberId: chloe.id,
        stars: 5,
        comment: "Ribbons everywhere. Adorable.",
      },
      {
        cardId: vaporeon.id,
        memberId: ava.id,
        stars: 5,
        comment: "Aquatic masterpiece.",
      },
      {
        cardId: jolteon.id,
        memberId: ben.id,
        stars: 4,
        comment: "Spiky and full of energy.",
      },
      {
        cardId: charmander.id,
        memberId: chloe.id,
        stars: 5,
        comment: "Starter art that hits nostalgia hard.",
      },
      {
        cardId: mimikyu.id,
        memberId: dev.id,
        stars: 5,
        comment: "Weird little guy, incredible art.",
      },
    ],
  });

  // Sample PSA populations and 12-month price history (Jan-Dec 2026) for
  // every card. Fully deterministic: the numbers are pure functions of the
  // card id and month index, so every reseed produces identical data.
  for (let cardId = 1; cardId <= cards.length; cardId++) {
    const { base, trend, pop10 } = marketStats[cardId - 1];

    await prisma.psaPop.createMany({
      data: [
        { cardId, grade: "10", count: pop10 },
        { cardId, grade: "9", count: Math.round(pop10 * (1.2 + (cardId % 5) * 0.15)) },
        { cardId, grade: "8", count: Math.round(pop10 * (0.8 + (cardId % 3) * 0.2)) },
        { cardId, grade: "7", count: Math.round(pop10 * (0.35 + (cardId % 4) * 0.1)) },
        { cardId, grade: "6 and below", count: Math.round(pop10 * (0.5 + (cardId % 6) * 0.15)) },
      ],
    });

    await prisma.priceHistory.createMany({
      data: Array.from({ length: 12 }, (_, monthIndex) => ({
        cardId,
        month: `2026-${String(monthIndex + 1).padStart(2, "0")}`,
        priceCents: Math.max(
          50,
          Math.round(
            base *
              (1 + (trend * monthIndex) / 11) *
              (1 + (((cardId * 7 + monthIndex * 13) % 9) - 4) / 200),
          ),
        ),
      })),
    });
  }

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
    "Seed complete: 4 members, 35 cards, 22 listings, 19 ratings, sample PSA pops and 12-month price history for all 35 cards, 1 meetup with 2 signups",
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
