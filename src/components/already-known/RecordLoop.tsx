/**
 * The loop the project is about: a colonial record becomes the web, the web
 * becomes training data, a model's answer becomes new web text, and the next
 * model learns from that. Drawn, not charted: there are no quantities here.
 *
 * The dashes travel round the ring (CSS, `.ak-loop__flow`), and stop under
 * reduced motion. The stages are a real ordered list for a screen reader;
 * the SVG is decoration.
 */
const STAGES = [
  { t: "The colonial record", d: "Survey reports and travel books write “discovered” the day a European arrives." },
  { t: "The open web", d: "Encyclopedias, guidebooks and news copy the line, and keep copying it." },
  { t: "Training data", d: "Models are trained on crawls of that web, plus digitised old books." },
  { t: "Model answers", d: "Asked about the place, the model says it plainly, as fact." },
  { t: "New text", d: "Answers become essays, travel posts and articles, and go back on the web." },
];

export function RecordLoop() {
  const n = STAGES.length;
  const R = 150;
  const C = 200;
  const pts = STAGES.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  });
  return (
    <div className="ak-loop grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <svg viewBox="0 0 400 400" className="ak-loop__svg mx-auto w-full max-w-[420px]" aria-hidden="true">
        <circle cx={C} cy={C} r={R} className="ak-loop__ring" />
        <circle cx={C} cy={C} r={R} className="ak-loop__flow" />
        {pts.map((p, i) => (
          <g key={i} className="ak-loop__node" style={{ "--i": i } as React.CSSProperties}>
            <circle cx={p.x} cy={p.y} r={22} />
            <text x={p.x} y={p.y} dy="0.35em" textAnchor="middle">
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        ))}
        <text x={C} y={C - 8} textAnchor="middle" className="ak-loop__core">
          each round
        </text>
        <text x={C} y={C + 14} textAnchor="middle" className="ak-loop__core">
          sounds more certain
        </text>
      </svg>
      <ol className="grid gap-px border-y border-ink/15">
        {STAGES.map((s, i) => (
          <li key={s.t} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t border-ink/15 py-4 first:border-t-0">
            <span className="font-mono text-[20px] font-medium text-accent">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-[17px] font-bold leading-[1.3] text-ink">{s.t}</p>
              <p className="mt-1 text-[14.5px] leading-[1.65] text-ink-70">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
