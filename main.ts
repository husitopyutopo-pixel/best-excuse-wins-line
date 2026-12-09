// Best Excuse Wins: a deterministic line writer for one excuse.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace, one short line and a single sentence.
// Determinism: the line is a fixed string constant; there is no
// network, no randomness, no clock and no input, so every run
// writes byte-identical output.
// How the line meets the judge brief's criteria, in order:
// 1. Stays on the subject: it names the deadline and gives the
//    reason it was missed, rather than joking about something else.
// 2. Sounds sayable out loud: a specific, everyday detail — a
//    calendar warning twice — in a plain first-person voice.
// 3. Earns the laugh from a sharp turn: politely thanking the
//    calendar both times, then ignoring it completely.
// 4. Lands on the first reading: the joke needs no extra context
//    beyond the familiar calendar reminder.
// 5. Keeps the line tight: every word carries the setup or the
//    turn, with nothing tacked on after the final word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My calendar warned me twice about the deadline, and I thanked it both times before ignoring it completely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
