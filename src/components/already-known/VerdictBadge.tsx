import { VERDICT_LABEL } from "@/data/already-known/meta";
import type { Verdict } from "@/data/already-known/types";

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  return (
    <span className="ak-badge" data-verdict={verdict}>
      {VERDICT_LABEL[verdict]}
    </span>
  );
}
