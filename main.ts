// Loading screen tip for real life.
//
// Candidates scored against the judge brief, most important first:
//   1. single sentence, <= 25 words, works as a loading tip about adult life
//   2. laugh from a small familiar chore/indignity, not generic tired/busy
//   3. one clean turn, lands on first read
//   4. loading-screen voice: second person, short, fake-helpful
//   5. quotable on a re-read
// Each candidate carries a hand score per criterion (0-5). The program
// validates the gate constraints, then writes the highest-scoring tip.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  tip: string;
  chore: number; // criterion 2
  turn: number; // criterion 3
  voice: number; // criterion 4
  quotable: number; // criterion 5
}

const CANDIDATES: Candidate[] = [
  {
    // Pass 2 revision: the first draft explained the limbo ("neither clean
    // nor dirty enough to decide"); the paradox form lands in one beat, and
    // "Your" puts it in second person. Turn and voice both go to 5.
    tip: "Tip: Your laundry chair is not furniture; it is a save point for clothes too clean to wash and too dirty to hang up.",
    chore: 5, turn: 5, voice: 5, quotable: 5,
  },
  {
    tip: "Tip: Press snooze twice to unlock the bonus level where you are late and also still tired.",
    chore: 2, turn: 4, voice: 5, quotable: 3,
  },
  {
    tip: "Tip: Your inbox refills overnight, so answer the oldest email first and pretend the new ones are still loading.",
    chore: 4, turn: 3, voice: 5, quotable: 3,
  },
  {
    tip: "Tip: Rent is due on the first, which is why your paycheck politely arrives on the second.",
    chore: 5, turn: 4, voice: 3, quotable: 4,
  },
  {
    tip: "Tip: Adulting is just saying we should get coffee sometime until one of you moves away.",
    chore: 3, turn: 4, voice: 2, quotable: 5,
  },
  {
    tip: "Tip: If you cannot afford it twice, you cannot afford it once, including the groceries already in your cart.",
    chore: 4, turn: 3, voice: 4, quotable: 3,
  },
  {
    tip: "Tip: The fitted sheet has four corners and exactly one correct orientation, which you will find on the fourth try.",
    chore: 5, turn: 5, voice: 4, quotable: 4,
  },
  {
    tip: "Tip: Every adult is issued one junk drawer that quietly swallows batteries, tape, and every spare key.",
    chore: 5, turn: 3, voice: 3, quotable: 4,
  },
  {
    tip: "Tip: Wash the one pan now, or tomorrow it becomes a boss fight with last night's pasta welded on.",
    chore: 5, turn: 4, voice: 5, quotable: 4,
  },
  {
    tip: "Tip: Your plants are not dying, they are waiting for you to remember they exist, like your group chats.",
    chore: 4, turn: 4, voice: 4, quotable: 4,
  },
];

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

function isValid(candidate: Candidate): boolean {
  const { tip } = candidate;
  return (
    tip.length >= 1 &&
    tip.length <= 160 &&
    wordCount(tip) <= 25 &&
    tip.endsWith(".") &&
    (tip.match(/\./g) ?? []).length === 1
  );
}

function score(candidate: Candidate): number {
  // Weighted in the judge's order of importance.
  return (
    candidate.chore * 4 +
    candidate.turn * 3 +
    candidate.voice * 2 +
    candidate.quotable * 1
  );
}

const valid = CANDIDATES.filter(isValid);
if (valid.length === 0) {
  throw new Error("no candidate passes the gate");
}
const best = valid.reduce((a, b) => (score(b) > score(a) ? b : a));

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, best.tip + "\n", "utf8");
console.log(`wrote ${best.tip.length} chars, ${wordCount(best.tip)} words: ${best.tip}`);
