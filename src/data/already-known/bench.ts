import type { BenchRun } from "./types";
import run from "./bench-results.json";

/**
 * The stored benchmark run, written by `scripts/already-known-bench.mts`.
 * A snapshot with its date, never regenerated at request time: the page shows
 * what the models said on the day, and says which day.
 */
export const BENCH: BenchRun | null = (run as BenchRun).answers?.length ? (run as BenchRun) : null;
