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
  // cards 36-100
  {
    name: "Mew ex",
    set: "30th Celebration",
    cardNumber: "152",
    imageUrl: "https://images.scrydex.com/pokemon/me55-152/small",
  },
  {
    name: "Mew ex",
    set: "30th Celebration",
    cardNumber: "158",
    imageUrl: "https://images.scrydex.com/pokemon/me55-158/small",
  },
  {
    name: "Blastoise ex",
    set: "Stellar Crown",
    cardNumber: "30",
    imageUrl: "https://images.pokemontcg.io/sv7/30.png",
  },
  {
    name: "Blastoise ex",
    set: "151",
    cardNumber: "184",
    imageUrl: "https://images.pokemontcg.io/sv3pt5/184.png",
  },
  {
    name: "Venusaur ex",
    set: "Stellar Crown",
    cardNumber: "1",
    imageUrl: "https://images.pokemontcg.io/sv7/1.png",
  },
  {
    name: "Venusaur ex",
    set: "151",
    cardNumber: "182",
    imageUrl: "https://images.pokemontcg.io/sv3pt5/182.png",
  },
  {
    name: "Alakazam",
    set: "Mega Evolution",
    cardNumber: "56",
    imageUrl: "https://images.pokemontcg.io/me1/56.png",
  },
  {
    name: "Alakazam",
    set: "Twilight Masquerade",
    cardNumber: "82",
    imageUrl: "https://images.pokemontcg.io/sv6/82.png",
  },
  {
    name: "Ninetales",
    set: "30th Celebration",
    cardNumber: "10",
    imageUrl: "https://images.scrydex.com/pokemon/me55-10/small",
  },
  {
    name: "Ninetales",
    set: "Chaos Rising",
    cardNumber: "9",
    imageUrl: "https://images.scrydex.com/pokemon/me4-9/small",
  },
  {
    name: "Vulpix",
    set: "30th Celebration",
    cardNumber: "9",
    imageUrl: "https://images.scrydex.com/pokemon/me55-9/small",
  },
  {
    name: "Vulpix",
    set: "Chaos Rising",
    cardNumber: "8",
    imageUrl: "https://images.scrydex.com/pokemon/me4-8/small",
  },
  {
    name: "Togepi",
    set: "Ascended Heroes",
    cardNumber: "80",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-80/small",
  },
  {
    name: "Togepi",
    set: "Surging Sparks",
    cardNumber: "70",
    imageUrl: "https://images.pokemontcg.io/sv8/70.png",
  },
  {
    name: "Cyndaquil",
    set: "Astral Radiance",
    cardNumber: "23",
    imageUrl: "https://images.pokemontcg.io/swsh10/23.png",
  },
  {
    name: "Totodile",
    set: "Ascended Heroes",
    cardNumber: "41",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-41/small",
  },
  {
    name: "Totodile",
    set: "Temporal Forces",
    cardNumber: "39",
    imageUrl: "https://images.pokemontcg.io/sv5/39.png",
  },
  {
    name: "Chikorita",
    set: "Ascended Heroes",
    cardNumber: "8",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-8/small",
  },
  {
    name: "Chikorita",
    set: "Mega Evolution",
    cardNumber: "8",
    imageUrl: "https://images.pokemontcg.io/me1/8.png",
  },
  {
    name: "Ho-Oh",
    set: "30th Celebration",
    cardNumber: "12",
    imageUrl: "https://images.scrydex.com/pokemon/me55-12/small",
  },
  {
    name: "Ho-Oh",
    set: "Chaos Rising",
    cardNumber: "10",
    imageUrl: "https://images.scrydex.com/pokemon/me4-10/small",
  },
  {
    name: "Suicune",
    set: "Phantasmal Flames",
    cardNumber: "26",
    imageUrl: "https://images.pokemontcg.io/me2/26.png",
  },
  {
    name: "Suicune",
    set: "Prismatic Evolutions",
    cardNumber: "24",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/24.png",
  },
  {
    name: "Tyranitar",
    set: "Journey Together",
    cardNumber: "95",
    imageUrl: "https://images.pokemontcg.io/sv9/95.png",
  },
  {
    name: "Tyranitar ex",
    set: "Prismatic Evolutions",
    cardNumber: "64",
    imageUrl: "https://images.pokemontcg.io/sv8pt5/64.png",
  },
  {
    name: "Scizor ex",
    set: "30th Celebration: Classic Collection",
    cardNumber: "108",
    imageUrl: "https://images.scrydex.com/pokemon/me55c-108/small",
  },
  {
    name: "Scizor ex",
    set: "Temporal Forces",
    cardNumber: "111",
    imageUrl: "https://images.pokemontcg.io/sv5/111.png",
  },
  {
    name: "Lapras",
    set: "30th Celebration",
    cardNumber: "131",
    imageUrl: "https://images.scrydex.com/pokemon/me55-131/small",
  },
  {
    name: "Lapras",
    set: "30th Celebration",
    cardNumber: "17",
    imageUrl: "https://images.scrydex.com/pokemon/me55-17/small",
  },
  {
    name: "Ditto",
    set: "30th Celebration",
    cardNumber: "115",
    imageUrl: "https://images.scrydex.com/pokemon/me55-115/small",
  },
  {
    name: "Ditto",
    set: "Paldean Fates",
    cardNumber: "201",
    imageUrl: "https://images.pokemontcg.io/sv4pt5/201.png",
  },
  {
    name: "Magikarp",
    set: "30th Celebration: Classic Collection",
    cardNumber: "203",
    imageUrl: "https://images.scrydex.com/pokemon/me55c-203/small",
  },
  {
    name: "Magikarp",
    set: "151",
    cardNumber: "129",
    imageUrl: "https://images.pokemontcg.io/sv3pt5/129.png",
  },
  {
    name: "Raichu",
    set: "Ascended Heroes",
    cardNumber: "56",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-56/small",
  },
  {
    name: "Raichu",
    set: "Temporal Forces",
    cardNumber: "52",
    imageUrl: "https://images.pokemontcg.io/sv5/52.png",
  },
  {
    name: "Marill",
    set: "30th Celebration",
    cardNumber: "67",
    imageUrl: "https://images.scrydex.com/pokemon/me55-67/small",
  },
  {
    name: "Marill",
    set: "Ascended Heroes",
    cardNumber: "232",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-232/small",
  },
  {
    name: "Celebi",
    set: "Mega Evolution",
    cardNumber: "12",
    imageUrl: "https://images.pokemontcg.io/me1/12.png",
  },
  {
    name: "Celebi",
    set: "Stellar Crown",
    cardNumber: "4",
    imageUrl: "https://images.pokemontcg.io/sv7/4.png",
  },
  {
    name: "Jirachi ex",
    set: "30th Celebration",
    cardNumber: "102",
    imageUrl: "https://images.scrydex.com/pokemon/me55-102/small",
  },
  {
    name: "Jirachi ex",
    set: "30th Celebration",
    cardNumber: "155",
    imageUrl: "https://images.scrydex.com/pokemon/me55-155/small",
  },
  {
    name: "Darkrai",
    set: "Delta Reign",
    cardNumber: "63",
    imageUrl: "https://images.scrydex.com/pokemon/me6-63/small",
  },
  {
    name: "Giratina",
    set: "Delta Reign",
    cardNumber: "45",
    imageUrl: "https://images.scrydex.com/pokemon/me6-45/small",
  },
  {
    name: "Giratina VSTAR",
    set: "Crown Zenith Galarian Gallery",
    cardNumber: "GG69",
    imageUrl: "https://images.pokemontcg.io/swsh12pt5gg/GG69.png",
  },
  {
    name: "Dialga",
    set: "30th Celebration",
    cardNumber: "103",
    imageUrl: "https://images.scrydex.com/pokemon/me55-103/small",
  },
  {
    name: "Arceus & Dialga & Palkia-GX",
    set: "Cosmic Eclipse",
    cardNumber: "156",
    imageUrl: "https://images.pokemontcg.io/sm12/156.png",
  },
  {
    name: "Zoroark ex",
    set: "Delta Reign",
    cardNumber: "67",
    imageUrl: "https://images.scrydex.com/pokemon/me6-67/small",
  },
  {
    name: "Hydreigon",
    set: "30th Celebration",
    cardNumber: "99",
    imageUrl: "https://images.scrydex.com/pokemon/me55-99/small",
  },
  {
    name: "Volcarona",
    set: "Black Bolt",
    cardNumber: "100",
    imageUrl: "https://images.pokemontcg.io/zsv10pt5/100.png",
  },
  {
    name: "Sprigatito",
    set: "Delta Reign",
    cardNumber: "105",
    imageUrl: "https://images.scrydex.com/pokemon/me6-105/small",
  },
  {
    name: "Fuecoco ex",
    set: "30th Celebration",
    cardNumber: "147",
    imageUrl: "https://images.scrydex.com/pokemon/me55-147/small",
  },
  {
    name: "Quaxly",
    set: "Surging Sparks",
    cardNumber: "50",
    imageUrl: "https://images.pokemontcg.io/sv8/50.png",
  },
  {
    name: "Pawmot",
    set: "Delta Reign",
    cardNumber: "39",
    imageUrl: "https://images.scrydex.com/pokemon/me6-39/small",
  },
  {
    name: "Miraidon",
    set: "Delta Reign",
    cardNumber: "42",
    imageUrl: "https://images.scrydex.com/pokemon/me6-42/small",
  },
  {
    name: "Koraidon",
    set: "30th Celebration",
    cardNumber: "86",
    imageUrl: "https://images.scrydex.com/pokemon/me55-86/small",
  },
  {
    name: "Ceruledge",
    set: "Phantasmal Flames",
    cardNumber: "20",
    imageUrl: "https://images.pokemontcg.io/me2/20.png",
  },
  {
    name: "Tinkaton",
    set: "Mega Evolution",
    cardNumber: "98",
    imageUrl: "https://images.pokemontcg.io/me1/98.png",
  },
  {
    name: "Terapagos",
    set: "Ascended Heroes",
    cardNumber: "178",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-178/small",
  },
  {
    name: "Pecharunt",
    set: "Ascended Heroes",
    cardNumber: "143",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-143/small",
  },
  {
    name: "Rowlet",
    set: "Perfect Order",
    cardNumber: "10",
    imageUrl: "https://images.scrydex.com/pokemon/me3-10/small",
  },
  {
    name: "Litten",
    set: "Temporal Forces",
    cardNumber: "167",
    imageUrl: "https://images.pokemontcg.io/sv5/167.png",
  },
  {
    name: "Popplio",
    set: "Pitch Black",
    cardNumber: "18",
    imageUrl: "https://images.scrydex.com/pokemon/me5-18/small",
  },
  {
    name: "Lycanroc",
    set: "30th Celebration",
    cardNumber: "138",
    imageUrl: "https://images.scrydex.com/pokemon/me55-138/small",
  },
  {
    name: "Dragapult ex",
    set: "Ascended Heroes",
    cardNumber: "160",
    imageUrl: "https://images.scrydex.com/pokemon/me2pt5-160/small",
  },
  {
    name: "Ampharos",
    set: "Chaos Rising",
    cardNumber: "29",
    imageUrl: "https://images.scrydex.com/pokemon/me4-29/small",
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
  { base: 30000, trend: 0.18, pop10: 1400 }, // Mew ex #152
  { base: 26000, trend: -0.06, pop10: 1600 }, // Mew ex #158
  { base: 3600, trend: 0.08, pop10: 4300 }, // Blastoise ex Stellar Crown
  { base: 5200, trend: 0.12, pop10: 3600 }, // Blastoise ex 151
  { base: 3200, trend: -0.05, pop10: 4600 }, // Venusaur ex Stellar Crown
  { base: 4800, trend: 0.09, pop10: 3900 }, // Venusaur ex 151
  { base: 2200, trend: 0.15, pop10: 5100 }, // Alakazam Mega Evolution
  { base: 1400, trend: -0.08, pop10: 6200 }, // Alakazam Twilight Masquerade
  { base: 6400, trend: 0.2, pop10: 2900 }, // Ninetales 30th Celebration
  { base: 1200, trend: 0.04, pop10: 6800 }, // Ninetales Chaos Rising
  { base: 5800, trend: 0.16, pop10: 3100 }, // Vulpix 30th Celebration
  { base: 900, trend: -0.1, pop10: 7400 }, // Vulpix Chaos Rising
  { base: 1100, trend: 0.06, pop10: 7000 }, // Togepi Ascended Heroes
  { base: 700, trend: -0.04, pop10: 8100 }, // Togepi Surging Sparks
  { base: 600, trend: 0.1, pop10: 8400 }, // Cyndaquil
  { base: 800, trend: 0.02, pop10: 7800 }, // Totodile Ascended Heroes
  { base: 450, trend: -0.09, pop10: 9300 }, // Totodile Temporal Forces
  { base: 750, trend: 0.13, pop10: 8000 }, // Chikorita Ascended Heroes
  { base: 550, trend: -0.02, pop10: 8800 }, // Chikorita Mega Evolution
  { base: 8200, trend: 0.23, pop10: 2600 }, // Ho-Oh 30th Celebration
  { base: 1800, trend: 0.07, pop10: 5900 }, // Ho-Oh Chaos Rising
  { base: 1600, trend: -0.07, pop10: 6300 }, // Suicune Phantasmal Flames
  { base: 2400, trend: 0.11, pop10: 5600 }, // Suicune Prismatic Evolutions
  { base: 3900, trend: 0.17, pop10: 4200 }, // Tyranitar Journey Together
  { base: 5600, trend: -0.11, pop10: 3300 }, // Tyranitar ex Prismatic Evolutions
  { base: 13000, trend: 0.26, pop10: 1100 }, // Scizor ex Classic Collection
  { base: 2900, trend: 0.05, pop10: 4900 }, // Scizor ex Temporal Forces
  { base: 7400, trend: 0.14, pop10: 2800 }, // Lapras 30th Celebration #131
  { base: 6900, trend: -0.05, pop10: 3000 }, // Lapras 30th Celebration #17
  { base: 5100, trend: 0.19, pop10: 3400 }, // Ditto 30th Celebration
  { base: 2100, trend: 0.03, pop10: 5800 }, // Ditto Paldean Fates
  { base: 9800, trend: 0.29, pop10: 1900 }, // Magikarp Classic Collection
  { base: 1100, trend: -0.13, pop10: 7600 }, // Magikarp 151
  { base: 1300, trend: 0.08, pop10: 7200 }, // Raichu Ascended Heroes
  { base: 650, trend: -0.03, pop10: 9000 }, // Raichu Temporal Forces
  { base: 4700, trend: 0.12, pop10: 3700 }, // Marill 30th Celebration
  { base: 950, trend: 0.06, pop10: 8300 }, // Marill Ascended Heroes
  { base: 2900, trend: 0.18, pop10: 4800 }, // Celebi Mega Evolution
  { base: 1500, trend: -0.06, pop10: 6700 }, // Celebi Stellar Crown
  { base: 18000, trend: 0.24, pop10: 1300 }, // Jirachi ex #102
  { base: 15500, trend: -0.09, pop10: 1450 }, // Jirachi ex #155
  { base: 1700, trend: 0.09, pop10: 6100 }, // Darkrai Delta Reign
  { base: 3200, trend: 0.15, pop10: 4500 }, // Giratina Delta Reign
  { base: 16000, trend: 0.32, pop10: 1050 }, // Giratina VSTAR Galarian Gallery
  { base: 8800, trend: 0.21, pop10: 2500 }, // Dialga 30th Celebration
  { base: 26500, trend: 0.37, pop10: 720 }, // Arceus & Dialga & Palkia-GX
  { base: 4300, trend: -0.1, pop10: 3900 }, // Zoroark ex Delta Reign
  { base: 6100, trend: 0.1, pop10: 3300 }, // Hydreigon 30th Celebration
  { base: 2300, trend: 0.14, pop10: 5400 }, // Volcarona Black Bolt
  { base: 850, trend: 0.04, pop10: 8600 }, // Sprigatito Delta Reign
  { base: 7500, trend: -0.08, pop10: 3000 }, // Fuecoco ex 30th Celebration
  { base: 500, trend: 0.07, pop10: 9200 }, // Quaxly Surging Sparks
  { base: 600, trend: -0.04, pop10: 9400 }, // Pawmot Delta Reign
  { base: 3400, trend: 0.16, pop10: 4100 }, // Miraidon Delta Reign
  { base: 5900, trend: 0.22, pop10: 3600 }, // Koraidon 30th Celebration
  { base: 1900, trend: 0.05, pop10: 6400 }, // Ceruledge Phantasmal Flames
  { base: 2600, trend: -0.07, pop10: 5300 }, // Tinkaton Mega Evolution
  { base: 4400, trend: 0.2, pop10: 4300 }, // Terapagos Ascended Heroes
  { base: 2800, trend: 0.11, pop10: 5200 }, // Pecharunt Ascended Heroes
  { base: 700, trend: -0.05, pop10: 8900 }, // Rowlet Perfect Order
  { base: 400, trend: 0.03, pop10: 9600 }, // Litten Temporal Forces
  { base: 550, trend: 0.09, pop10: 9100 }, // Popplio Pitch Black
  { base: 6300, trend: 0.17, pop10: 3500 }, // Lycanroc 30th Celebration
  { base: 7800, trend: 0.25, pop10: 3100 }, // Dragapult ex Ascended Heroes
  { base: 1600, trend: -0.06, pop10: 6900 }, // Ampharos Chaos Rising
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
  for (const card of cards.slice(6, 35)) {
    extraCards.push(await prisma.card.create({ data: card }));
  }
  const [lugia, rayquaza, gardevoir, lucario, greninja, snorlax, dragonite, gyarados, sylveon, espeon, vaporeon, jolteon, , , , , , , charmander, , , , mimikyu, garchomp, arcanine] =
    extraCards;

  // cards 36-100 in this order; newCards[i] has id 36+i, in the same order
  // as the `cards` array entries from index 35
  const newCards: { id: number }[] = [];
  for (const card of cards.slice(35)) {
    newCards.push(await prisma.card.create({ data: card }));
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

  // listings on cards 36-100; newCards[i] is id 36+i (0 = Mew ex #152)
  await prisma.listing.createMany({
    data: [
      {
        cardId: newCards[0].id,
        memberId: ava.id,
        type: "SELL",
        price: 38000,
        condition: "MINT",
      },
      {
        cardId: newCards[3].id,
        memberId: ben.id,
        type: "SELL",
        price: 5200,
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[5].id,
        memberId: chloe.id,
        type: "TRADE",
        condition: "MINT",
      },
      {
        cardId: newCards[6].id,
        memberId: dev.id,
        type: "WANT",
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[8].id,
        memberId: ava.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: newCards[13].id,
        memberId: ben.id,
        type: "SELL",
        price: 700,
        condition: "MINT",
      },
      {
        cardId: newCards[14].id,
        memberId: chloe.id,
        type: "WANT",
        condition: "GOOD",
      },
      {
        cardId: newCards[16].id,
        memberId: dev.id,
        type: "SELL",
        price: 450,
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[19].id,
        memberId: ava.id,
        type: "SELL",
        price: 8500,
        condition: "MINT",
      },
      {
        cardId: newCards[22].id,
        memberId: ben.id,
        type: "TRADE",
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[23].id,
        memberId: chloe.id,
        type: "SELL",
        price: 3900,
        condition: "GOOD",
      },
      {
        cardId: newCards[25].id,
        memberId: dev.id,
        type: "SELL",
        price: 12500,
        condition: "MINT",
      },
      {
        cardId: newCards[27].id,
        memberId: ava.id,
        type: "WANT",
        condition: "GOOD",
      },
      {
        cardId: newCards[30].id,
        memberId: ben.id,
        type: "SELL",
        price: 2100,
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[32].id,
        memberId: chloe.id,
        type: "SELL",
        price: 1100,
        condition: "PLAYED",
        status: "DONE",
      },
      {
        cardId: newCards[33].id,
        memberId: dev.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: newCards[43].id,
        memberId: ava.id,
        type: "SELL",
        price: 15500,
        condition: "NEAR_MINT",
      },
      {
        cardId: newCards[45].id,
        memberId: ben.id,
        type: "SELL",
        price: 28000,
        condition: "MINT",
      },
      {
        cardId: newCards[46].id,
        memberId: chloe.id,
        type: "WANT",
        condition: "MINT",
      },
      {
        cardId: newCards[53].id,
        memberId: dev.id,
        type: "SELL",
        price: 3400,
        condition: "NEAR_MINT",
        status: "DONE",
      },
      {
        cardId: newCards[54].id,
        memberId: ava.id,
        type: "TRADE",
        condition: "GOOD",
      },
      {
        cardId: newCards[63].id,
        memberId: ben.id,
        type: "SELL",
        price: 7800,
        condition: "MINT",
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

  // ratings on cards 36-100; newCards[i] is id 36+i (0 = Mew ex #152)
  await prisma.rating.createMany({
    data: [
      {
        cardId: newCards[0].id,
        memberId: ava.id,
        stars: 5,
        comment: "Mew floating over the hologram foil is unreal.",
      },
      {
        cardId: newCards[1].id,
        memberId: ben.id,
        stars: 4,
        comment: "Second Mew ex is lovely too, slightly softer art.",
      },
      {
        cardId: newCards[3].id,
        memberId: chloe.id,
        stars: 5,
        comment: "Blastoise with the cannon pose, always a winner.",
      },
      {
        cardId: newCards[4].id,
        memberId: dev.id,
        stars: 3,
        comment: "Fine art, but the background is very plain.",
      },
      {
        cardId: newCards[5].id,
        memberId: ava.id,
        stars: 4,
        comment: "151 starters complete, the trio looks great together.",
      },
      {
        cardId: newCards[7].id,
        memberId: ben.id,
        stars: 4,
        comment: "Spoons everywhere. Very Alakazam.",
      },
      {
        cardId: newCards[9].id,
        memberId: chloe.id,
        stars: 5,
        comment: "Nine tails rendered beautifully, warm palette.",
      },
      {
        cardId: newCards[10].id,
        memberId: dev.id,
        stars: 5,
        comment: "Tiny Vulpix, huge charm.",
      },
      {
        cardId: newCards[12].id,
        memberId: ava.id,
        stars: 4,
        comment: "Togepi egg art is adorable.",
      },
      {
        cardId: newCards[14].id,
        memberId: ben.id,
        stars: 5,
        comment: "Cyndaquil's flames glow on this one.",
      },
      {
        cardId: newCards[18].id,
        memberId: chloe.id,
        stars: 4,
        comment: "Sweet starter art, a bit safe.",
      },
      {
        cardId: newCards[21].id,
        memberId: dev.id,
        stars: 4,
        comment: "Crisp aurora effects around Suicune.",
      },
      {
        cardId: newCards[28].id,
        memberId: ava.id,
        stars: 5,
        comment: "Lapras under the stars, gorgeous gold frame.",
      },
      {
        cardId: newCards[29].id,
        memberId: ben.id,
        stars: 4,
        comment: "Ditto doing its thing. Always fun.",
      },
      {
        cardId: newCards[43].id,
        memberId: chloe.id,
        stars: 5,
        comment: "The GG gallery art is the best Giratina ever printed.",
      },
      {
        cardId: newCards[47].id,
        memberId: dev.id,
        stars: 3,
        comment: "Three heads are cool, composition is cramped.",
      },
      {
        cardId: newCards[49].id,
        memberId: ava.id,
        stars: 5,
        comment: "Sprigatito in the flower field, instant classic.",
      },
      {
        cardId: newCards[57].id,
        memberId: ben.id,
        stars: 5,
        comment: "Terapagos shimmer looks amazing in person.",
      },
      {
        cardId: newCards[63].id,
        memberId: chloe.id,
        stars: 4,
        comment: "Dragapult ex pops right off the card.",
      },
      {
        cardId: newCards[64].id,
        memberId: dev.id,
        stars: 4,
        comment: "Ampharos lighthouse art, warm and cozy.",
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
    "Seed complete: 4 members, 100 cards, 44 listings, 39 ratings, sample PSA pops and 12-month price history for all 100 cards, 1 meetup with 2 signups",
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
