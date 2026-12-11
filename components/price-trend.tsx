import type { PriceHistorySummary } from "@/lib/data/cards";
import { formatMonth, formatPrice } from "@/lib/format";

const WIDTH = 320;
const HEIGHT = 120;
const PAD_X = 8;
const PAD_TOP = 12;
const PAD_BOTTOM = 20;

export default function PriceTrend({ history }: { history: PriceHistorySummary }) {
  const prices = history.prices;
  if (prices.length < 2) return null;

  const values = prices.map((point) => point.priceCents);
  const min = Math.min(...values);
  const max = Math.max(...values);

  const points = prices.map((point, index) => {
    const x = PAD_X + (index * (WIDTH - 2 * PAD_X)) / (prices.length - 1);
    const y =
      max === min
        ? (PAD_TOP + HEIGHT - PAD_BOTTOM) / 2
        : PAD_TOP + ((max - point.priceCents) / (max - min)) * (HEIGHT - PAD_TOP - PAD_BOTTOM);
    return { x, y };
  });

  const first = prices[0];
  const last = prices[prices.length - 1];
  const changePct =
    Math.round(((last.priceCents - first.priceCents) / first.priceCents) * 1000) / 10;
  const up = changePct >= 0;
  const color = up ? "#3ecf8e" : "#ff7a6c";
  const lastPoint = points[points.length - 1];

  return (
    <div className="market-panel">
      <h3>12-month price trend</h3>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="trend-svg"
        role="img"
        aria-label={`Line chart of the sample market price from ${formatMonth(first.month)} to ${formatMonth(last.month)}: ${formatPrice(first.priceCents)} to ${formatPrice(last.priceCents)}, ${up ? "up" : "down"} ${Math.abs(changePct)} percent.`}
      >
        <polyline
          points={points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ")}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={lastPoint.x} cy={lastPoint.y} r="4" fill={color} />
        <text x={PAD_X} y={HEIGHT - 5} fontSize="10" fill="currentColor" opacity="0.7">
          {formatMonth(first.month)}
        </text>
        <text
          x={WIDTH - PAD_X}
          y={HEIGHT - 5}
          fontSize="10"
          textAnchor="end"
          fill="currentColor"
          opacity="0.7"
        >
          {formatMonth(last.month)}
        </text>
      </svg>
      <p className="trend-summary">
        <strong>{formatPrice(last.priceCents)}</strong>{" "}
        <span className={up ? "trend-up" : "trend-down"}>
          {up ? "▲" : "▼"} {Math.abs(changePct)}%
        </span>{" "}
        since {formatMonth(first.month)}
      </p>
    </div>
  );
}
