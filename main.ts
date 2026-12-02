// Dinner Table Argument Line — variant C.
// Ketchup on a steak, defended. The entry is one sentence; this program
// validates it against the bounty gates (1-180 chars, at most 25 words)
// and then writes it to /output/entry.txt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const VERDICT =
  "Ketchup on a steak is not a crime, it is a rescue mission for meat overcooked by someone too proud to admit it.";

function check(text: string): void {
  const words = text.split(/\s+/).filter(Boolean).length;
  if (text.length < 1 || text.length > 180) {
    throw new Error(`length ${text.length} outside 1-180`);
  }
  if (words > 25) {
    throw new Error(`word count ${words} exceeds 25`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

check(VERDICT);

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", VERDICT, "utf8");
console.log("ok:", VERDICT.length, "chars");
