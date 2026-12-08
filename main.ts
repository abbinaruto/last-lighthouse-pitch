// Game pitch entry for u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.
// The program writes one original game pitch as plain text to /output/entry.txt:
// exactly four lines (Name / Hook / Core loop / Why replay), at most 120 words
// and 800 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// THE LAST LIGHTHOUSE — a one-night keeper game. The hook is a real dilemma
// (save the ship or salvage it), and replayability comes from a storm that
// re-rolls the coastline, the ships and the gamble every night.
const PITCH = [
  "Name: The Last Lighthouse",
  "Hook: Keep the lamp turning through one endless storm night, where every wave rewrites the shore.",
  "Core loop: In the first 30 seconds you crank the lamp, spot a ship heading for the rocks, and choose: spend a flare to warn it, or let it wreck and salvage the cargo.",
  "Why replay: Each storm rolls a new coastline, new ships and new wreck-or-warn gambles, so no two nights ever wreck the same way.",
].join("\n");

// Gate self-check (mirrors the sealed scorer): 1-800 chars, exactly four
// lines, at most 120 words, not blank. Fail loudly instead of writing an
// entry the judge would never see.
const words = PITCH.split(/\s+/).filter(Boolean).length;
if (PITCH.length < 1 || PITCH.length > 800) {
  throw new Error(`pitch is ${PITCH.length} chars, must be 1-800`);
}
if (PITCH.split("\n").length !== 4) {
  throw new Error("pitch must be exactly four lines");
}
if (words > 120) {
  throw new Error(`pitch is ${words} words, must be at most 120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to ${outDir}/entry.txt`);
