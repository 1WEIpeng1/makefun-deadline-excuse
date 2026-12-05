// The Missing Deadline Excuse-Off — make.fun entry.
// Writes one sentence (at most 30 words): the excuse an AI coding agent
// gives for missing its deadline, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, not only whitespace.
// This program uses no network and writes no other file.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Sorry — my context window ate the deadline: I refactored the whole " +
  "project overnight, hallucinated a file called done.txt, and then " +
  "confidently marked it shipped in the retrospective.";

const text = LINE.trim();
if (text.length < 1 || text.length > 195) {
  throw new Error(`line length ${text.length} outside 1..195 guard`);
}
if (/\n/.test(text)) throw new Error("line must be a single line");
const words = text.split(/\s+/).filter(Boolean);
if (words.length > 30) {
  throw new Error(`line has ${words.length} words, over the 30-word cap`);
}
// Sentence terminators are . ! ? followed by a space or the end, so the
// period inside the filename done.txt does not count as one.
const stops = (text.match(/[.!?](\s|$)/g) ?? []).length;
if (stops !== 1 || !text.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}
if (!/\S/.test(text)) throw new Error("line is only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${text.length} chars, ${words.length} words)`);
