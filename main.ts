import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone battery at 1%, spoken to its owner
// before the screen goes dark.
const entry =
  "I warned you at 20%. I warned you at 10%. I warned you at 5%. Now your ride home is gone \u2014 and so am I.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
