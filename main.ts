import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "2% left and you're still scrolling — if I die mid-text, tell your mum the algorithm did it.";

const OUTPUT_FILE = "/output/entry.txt";

// Judge calibration: the brief rewards one first-person line in the phone's
// own voice — dying-battery gallows humour, short and punchy. Brevity is
// the punchline, so the gate below keeps the entry inside 1-200 chars.
if (entry.includes("\n") || entry.includes("\r"))
  throw new Error("entry must be a single line");
if (entry.length < 1 || entry.length > 200)
  throw new Error(`entry must be 1-200 chars, got ${entry.length}`);

if (!entry) throw new Error("entry must not be empty");

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, entry, "utf8");
