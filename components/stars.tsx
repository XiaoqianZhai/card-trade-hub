export default function Stars({ stars, outOf = 5 }: { stars: number; outOf?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${stars} out of ${outOf} stars`}>
      <span aria-hidden="true">
        {"★".repeat(stars)}
        <span className="stars-empty">{"☆".repeat(Math.max(0, outOf - stars))}</span>
      </span>
    </span>
  );
}
