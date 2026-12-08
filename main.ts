// Best AI Shorts Formula — Lock Hook, Caption & Retention — entry for make.fun
// u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// Writes the hook/caption/retention formula to <output>/entry.txt.
// Deterministic: the same fixed text on every run, no input, no network,
// no timestamps, no randomness.
//
// Built for the example Short "I Let My AI Farm a Testnet While I Slept"
// (30 s, faceless): the hook plants a payoff ("proof 0:28"), captions
// highlight the proof numbers ($ and times) in bold yellow, the beat map
// walks the night 02:00/03:30/05:00, the 0:18 failure re-hooks, and the
// ending loops back to the opening alarm while the "Tomorrow" question
// carries the series into the next Short.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// HOOK: exact first-two-seconds template (frame + first line + open loop).
// CAPTIONS: word-by-word, bold yellow on $/times, low third — yellow marks
// the proof numbers the hook promises (the balance and the night's times),
// so the eye lands on the evidence, not on filler words.
// BEATS: the example Short applied beat by beat, with the failure as the
// re-hook and the loop ending that also opens the next Short in the series.
// TOOLS: the chain and settings that rerun the same kind of Short tomorrow.
const FORMULA =
  "HOOK 0-2s: 06:00 alarm close-up; VO 'My AI earned while I slept — proof 0:28.' " +
  "CAPTIONS word-by-word, bold yellow $/times, low third. " +
  "BEATS 02:00/03:30/05:00; 0:18 failure; 0:24 balance now; " +
  "0:28 'Tomorrow: can it survive?' LOOP end=start. " +
  "TOOLS ElevenLabs + CapCut, 9:16/30fps.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Guard the gate the scorer enforces: entry.txt must be 1-280 chars.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} chars, must be 1-280`);
}
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
