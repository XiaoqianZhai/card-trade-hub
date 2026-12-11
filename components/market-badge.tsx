export default function MarketBadge({
  psa10Pop,
  priceChangePct,
}: {
  psa10Pop: number | null;
  priceChangePct: number | null;
}) {
  if (psa10Pop === null && priceChangePct === null) return null;

  return (
    <span className="market-badge">
      {psa10Pop !== null && (
        <span title="PSA 10 population (sample data)">PSA 10 · {psa10Pop.toLocaleString("en-US")}</span>
      )}
      {priceChangePct !== null && (
        <span className={priceChangePct >= 0 ? "trend-up" : "trend-down"}>
          {priceChangePct >= 0 ? "▲" : "▼"} {Math.abs(priceChangePct)}%
        </span>
      )}
    </span>
  );
}
