import { modelInfo } from "@/data/already-known/models";

/**
 * A model's maker mark: the Simple Icons path in the current text colour, or
 * a typographic monogram where there is no free mark. Decorative next to the
 * model's name, so it is hidden from assistive tech unless `label` is set.
 */
export function ModelMark({ id, size = 20, label = false }: { id: string; size?: number; label?: boolean }) {
  const m = modelInfo(id);
  const a11y = label ? { role: "img", "aria-label": m.maker } : { "aria-hidden": true as const };
  if (m.icon) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="ak-mark-icon" {...a11y}>
        <path d={m.icon} />
      </svg>
    );
  }
  return (
    <span className="ak-monogram" style={{ width: size, height: size, fontSize: Math.max(7, size * (m.monogram.length > 2 ? 0.32 : 0.46)) }} {...a11y}>
      {m.monogram}
    </span>
  );
}
