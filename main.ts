import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone battery at 1%, spoken to its owner
// before the screen goes dark.
const entry =
  "I held on till 5:59 a.m. Your alarm is set for 6. Good luck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
