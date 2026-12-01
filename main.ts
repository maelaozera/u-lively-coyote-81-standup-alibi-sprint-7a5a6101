// Standup Alibi Sprint — writes one funny excuse for missing the morning
// standup to /output/entry.txt.
//
// The program is fully deterministic: the same sentence is written on every
// run, with no network access and no files read from outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: one sentence, concrete, with an unexpected twist that still
// sounds like something a real person would actually say.
const ENTRY =
  "I missed standup because my neighbour's parrot learned to say 'meeting cancelled' and I've spent twenty minutes arguing with a bird about my calendar.";

// The gate allows 1-180 UTF-8 characters; refuse to write anything that
// does not fit, so a bad edit fails loudly instead of shipping silently.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-180`);
}

// One sentence only: no line breaks inside the text, and not only
// whitespace — the gate rejects a file that is only whitespace.
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
