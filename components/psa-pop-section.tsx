import type { PsaPopSummary } from "@/lib/data/cards";

export default function PsaPopSection({ pop }: { pop: PsaPopSummary }) {
  const max = Math.max(...pop.grades.map((grade) => grade.count), 1);

  return (
    <div className="market-panel">
      <h3>PSA population</h3>
      <p className="market-stats">
        {pop.totalGraded.toLocaleString("en-US")} total graded
        {pop.psa10Share !== null && <> · {pop.psa10Share}% PSA 10</>}
      </p>
      <ul className="pop-bars">
        {pop.grades.map((grade) => (
          <li key={grade.grade}>
            <span className="pop-grade">
              {grade.grade === "6 and below" ? "6 or lower" : grade.grade}
            </span>
            <span className="pop-bar-track">
              <span
                className="pop-bar"
                style={{ width: `${Math.round((grade.count / max) * 100)}%` }}
              />
            </span>
            <span className="pop-count">{grade.count.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
