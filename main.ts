import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I tell the 6:40 alarm that tonight I'm in bed by ten with my phone charging in the kitchen, and believing it for exactly as long as it takes to stand up is the whole trick.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
