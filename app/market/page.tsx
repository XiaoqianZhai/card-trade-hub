import Link from "next/link";
import CardImage from "@/components/card-image";
import { getMarketOverview, type MarketOverview } from "@/lib/data/cards";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

function RankList({ children }: { children: React.ReactNode }) {
  return <ul className="market-rank-list">{children}</ul>;
}

function RankRow({ cardId, children }: { cardId: number; children: React.ReactNode }) {
  return (
    <li>
      <Link href={`/cards/${cardId}`} className="mini-card">
        {children}
      </Link>
    </li>
  );
}

function Thumb({ card }: { card: MarketOverview["gainers"][number] }) {
  return <CardImage src={card.imageUrl} name={card.name} className="mini-card-image" />;
}

function CardMeta({ card }: { card: MarketOverview["gainers"][number] }) {
  return (
    <span className="market-rank-meta">
      <strong>{card.name}</strong>
      <span className="muted">
        {card.set} #{card.cardNumber}
      </span>
    </span>
  );
}

function ChangeFigure({ pct }: { pct: number | null }) {
  if (pct === null) return <span className="market-rank-figure muted">—</span>;
  return (
    <span className={`market-rank-figure ${pct >= 0 ? "trend-up" : "trend-down"}`}>
      {pct >= 0 ? "▲" : "▼"} {Math.abs(pct)}%
    </span>
  );
}

export default async function MarketPage() {
  const { gainers, losers, priciest, mostPopped } = await getMarketOverview();

  return (
    <main className="container">
      <h1>Market</h1>
      <p className="sample-note">Sample data, not real PSA or market data.</p>
      <p className="muted binder-hint">
        The movers, the grails and the most graded cards across the community binder, based on the
        sample 12-month price history and PSA population data.
      </p>

      <div className="market-page-grid">
        <section className="market-panel" aria-labelledby="gainers-heading">
          <h3 id="gainers-heading">Top gainers</h3>
          <p className="market-stats">Biggest 12-month price increases</p>
          <RankList>
            {gainers.map((card) => (
              <RankRow key={card.id} cardId={card.id}>
                <Thumb card={card} />
                <CardMeta card={card} />
                <ChangeFigure pct={card.priceChangePct} />
              </RankRow>
            ))}
          </RankList>
        </section>

        <section className="market-panel" aria-labelledby="losers-heading">
          <h3 id="losers-heading">Top losers</h3>
          <p className="market-stats">Biggest 12-month price drops</p>
          <RankList>
            {losers.map((card) => (
              <RankRow key={card.id} cardId={card.id}>
                <Thumb card={card} />
                <CardMeta card={card} />
                <ChangeFigure pct={card.priceChangePct} />
              </RankRow>
            ))}
          </RankList>
        </section>

        <section className="market-panel" aria-labelledby="priciest-heading">
          <h3 id="priciest-heading">Most expensive</h3>
          <p className="market-stats">Highest latest sample price</p>
          <RankList>
            {priciest.map(({ card, latestPriceCents }) => (
              <RankRow key={card.id} cardId={card.id}>
                <Thumb card={card} />
                <CardMeta card={card} />
                <span className="market-rank-figure">
                  {latestPriceCents === null ? "—" : formatPrice(latestPriceCents)}
                </span>
              </RankRow>
            ))}
          </RankList>
        </section>

        <section className="market-panel" aria-labelledby="popped-heading">
          <h3 id="popped-heading">Highest PSA 10 pop</h3>
          <p className="market-stats">Most PSA 10 graded (sample population)</p>
          <RankList>
            {mostPopped.map((card) => (
              <RankRow key={card.id} cardId={card.id}>
                <Thumb card={card} />
                <CardMeta card={card} />
                <span className="market-rank-figure">
                  {card.psa10Pop === null ? "—" : card.psa10Pop.toLocaleString("en-US")}
                </span>
              </RankRow>
            ))}
          </RankList>
        </section>
      </div>
    </main>
  );
}
