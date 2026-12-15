"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { PHY_BASE, PHY_STUDIO } from "@/data/physarium/meta";

/**
 * Physarium Basic: the advanced studio's layout and panel with a beginner's set
 * of controls, on a lighter run (src/lib/physarium/basicStudio.ts, basic.ts).
 */
export function PhysariumBasic() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let teardown: (() => void) | void;
    let cancelled = false;
    import("@/lib/physarium/basicStudio")
      .then((m) => { if (!cancelled) teardown = m.mountBasic(root, PHY_STUDIO); })
      .catch((err) => console.error("Physarium Basic failed to mount:", err));
    return () => { cancelled = true; teardown?.(); };
  }, []);

  return (
    <div className="studio-root">
      <header className="studio-head">
        <h1 className="studio-title">Physarium Basic</h1>
        <p className="studio-intro">
          Grow a slime mould: pick a preset, shape it, change its colours and texture, let it wander with random life, set it to
          music that pumps on the beat, and render it as an HD video with the soundtrack. The live view runs a quarter of the
          agents of the full studio, so it stays smooth on an older laptop or a phone. New to it? The <Link href={`${PHY_BASE}/manual#start`}>manual</Link> starts at the beginning.
        </p>
      </header>
      <div className="studio-wrap">
        <div ref={ref} />
      </div>
    </div>
  );
}
