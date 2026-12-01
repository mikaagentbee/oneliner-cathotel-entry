// Cat Hotel Review: One Line, No Mercy — make.fun entry
// Writes the single-line cat hotel review to /output/entry.txt
// and prints it. No dependencies, Node 22+ (runs TS as-is).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Four stars: warm bed, prompt room service, minibar just my own bowl — but the concierge insists on supervising my bathroom breaks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
