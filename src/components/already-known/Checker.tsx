"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { findFlags, type Flag } from "@/lib/already-known/flag";
import { AK_BASE, VERDICT_LABEL } from "@/data/already-known/meta";
import type { Case } from "@/data/already-known/types";

/**
 * The text checker. Runs entirely in the browser: nothing typed here is sent
 * anywhere. Marks phrases, explains why, and shows the register's record when
 * the same sentence names a site in it.
 */
export function Checker({ cases, samples }: { cases: Case[]; samples: { label: string; text: string }[] }) {
  const [text, setText] = useState(samples[0]?.text ?? "");
  const [active, setActive] = useState<number | null>(null);
  const flags = useMemo(() => findFlags(text, cases), [text, cases]);
  const current: Flag | undefined = active === null ? undefined : flags[active];

  // Split the text into plain runs and marked runs.
  const parts: React.ReactNode[] = [];
  let at = 0;
  flags.forEach((f, i) => {
    if (f.start > at) parts.push(text.slice(at, f.start));
    const holds = f.cases.length > 0 && f.cases.every((c) => c.verdict === "holds");
    parts.push(
      <button
        key={i}
        type="button"
        className="ak-mark"
        data-holds={holds}
        aria-pressed={active === i}
        onClick={() => setActive(active === i ? null : i)}
      >
        {text.slice(f.start, f.end)}
      </button>,
    );
    at = f.end;
  });
  if (at < text.length) parts.push(text.slice(at));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">Try</span>
          {samples.map((s) => (
            <button
              key={s.label}
              type="button"
              className="ak-chip ak-focus"
              onClick={() => {
                setText(s.text);
                setActive(null);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <label htmlFor="ak-text" className="sr-only">
          Text to check
        </label>
        <textarea
          id="ak-text"
          className="ak-input"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setActive(null);
          }}
          placeholder="Paste a paragraph from a guidebook, a museum label, an encyclopedia or a chatbot answer."
        />
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
          Checked in your browser. Nothing you paste leaves this page.
        </p>
      </div>

      <div aria-live="polite">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
          {flags.length === 0 ? "Nothing flagged" : `${flags.length} phrase${flags.length === 1 ? "" : "s"} flagged · select one`}
        </p>
        <div className="ak-marked mt-3 text-[16px]">{parts}</div>

        {current && (
          <div className="mt-6 border-t-2 border-ink pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">{"“"}{current.phrase}{"”"}</p>
            <p className="mt-2 text-[15px] leading-[1.7] text-ink">{current.rule.why}</p>
            {current.cases.map((c) => (
              <div key={c.slug} className="ak-ruled mt-4" data-verdict={c.verdict}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
                  In the register · {c.site} · {VERDICT_LABEL[c.verdict]}
                </p>
                <p className="ak-rewrite mt-2 text-[16px] leading-[1.45]">{c.rewrite}</p>
                <Link href={`${AK_BASE}/${c.slug}`} className="mt-2 inline-block border-b border-ink font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent">
                  The evidence →
                </Link>
              </div>
            ))}
            {current.cases.length === 0 && (
              <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">
                No site from the register is named in this sentence, so this is a prompt to check, not a finding.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
