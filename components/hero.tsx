import Link from "next/link";
import CardImage from "@/components/card-image";
import type { CardSummary } from "@/lib/data/cards";

const FAN_IDS = [1, 3, 5, 2, 4];
const FAN_STYLES = [
  { transform: "rotate(-10deg) translateY(22px)" },
  { transform: "rotate(-5deg) translateY(7px)" },
  { transform: "rotate(0deg) translateY(0px)" },
  { transform: "rotate(5deg) translateY(7px)" },
  { transform: "rotate(10deg) translateY(22px)" },
];

export default function Hero({ cards }: { cards: CardSummary[] }) {
  const fan = FAN_IDS.map((id) => cards.find((card) => card.id === id)).filter(
    (card): card is CardSummary => card !== undefined,
  );

  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <p className="hero-eyebrow">The collector&rsquo;s vault</p>
        <h1 className="hero-title">
          Your binder deserves <span className="highlight">better than a group chat</span>
        </h1>
        <p className="hero-tagline">
          Trade, rate the art and plan trade nights with local Pokemon card collectors.
        </p>
        <div className="hero-actions">
          <Link href="/cards" className="button-primary">
            Browse the binder
          </Link>
          <Link href="/market" className="button-secondary">
            Peek at the market
          </Link>
        </div>
        <div className="hero-fan" aria-hidden="true">
          {fan.map((card, index) => (
            <div key={card.id} className="hero-card" style={FAN_STYLES[index]}>
              <CardImage src={card.imageUrl} name={card.name} className="hero-card-image" tilt />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
