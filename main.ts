import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm on 2% and you're still scrolling — if I die mid-text, tell your mum the algorithm did it.";

const OUTPUT_FILE = "/output/entry.txt";

if (!entry) throw new Error("entry must not be empty");

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, entry, "utf8");
