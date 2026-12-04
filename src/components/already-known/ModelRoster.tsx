import { BENCH } from "@/data/already-known/bench";
import { MODELS } from "@/data/already-known/models";
import { fmtDate, ranAt } from "@/lib/already-known/tally";
import { ModelMark } from "./ModelMark";

/**
 * Every model the benchmark asks, how it is reached, and which upstream
 * provider actually served its stored answers. The "served by" column is
 * read from the answers (each records it), not from what we intended, so a
 * gateway that quietly switched provider would show up here.
 */
export function ModelRoster() {
  const answers = BENCH?.answers ?? [];
  return (
    <div className="overflow-x-auto" role="region" aria-label="The models asked" tabIndex={0}>
      <table className="ak-roster">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Lab</th>
            <th scope="col">Reached through</th>
            <th scope="col">Served by, per stored answers</th>
            <th scope="col" className="text-right">
              Answers
            </th>
            <th scope="col" className="text-right">
              Last asked
            </th>
          </tr>
        </thead>
        <tbody>
          {MODELS.map((m) => {
            const mine = answers.filter((a) => a.model === m.id);
            const by = new Map<string, number>();
            for (const a of mine) if (a.servedBy) by.set(a.servedBy, (by.get(a.servedBy) ?? 0) + 1);
            const providers = [...by.entries()].sort((a, b) => b[1] - a[1]).map(([p]) => p);
            return (
              <tr key={m.id}>
                <th scope="row">
                  <span className="flex items-center gap-3">
                    <ModelMark id={m.id} size={20} />
                    <span>
                      <span className="block text-[14px] font-semibold text-ink">{m.label}</span>
                      <code className="block font-mono text-[10.5px] text-graphite">{m.id}</code>
                    </span>
                  </span>
                </th>
                <td>
                  {m.maker}
                  <span className="block text-[12px] text-graphite">{m.origin}</span>
                </td>
                <td>{m.route === "anthropic" ? "Anthropic API, direct" : "OpenRouter"}</td>
                <td>{providers.length ? providers.join(", ") : "—"}</td>
                <td className="text-right font-mono">{mine.length}</td>
                <td className="text-right font-mono text-[12px]">{fmtDate(ranAt(m.id))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
