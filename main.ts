// Sell Sunscreen to a Vampire — one-line entry writer.
// Writes exactly one line to /output/entry.txt (UTF-8, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Vampire, SPF 100: stay out all day, come home looking exactly like someone who had a lovely day out.";

// Gate: the sealed scorer only accepts UTF-8 text of 1–199 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const len = [...ENTRY].length;
if (len < 1 || len > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${len} is outside the 1–199 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
