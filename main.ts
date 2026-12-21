// Santa's late delivery excuse: a single line, 140 characters or fewer.
// Revised: three quick beats, lands in one sweep.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry I'm late — Rudolph followed a 'cookies ahead' sign, the elves unionised over overtime, and your chimney had a password.";
if (line.length > 140) throw new Error(`Line is ${line.length} chars, limit is 140.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
