import { mkdirSync, writeFileSync } from "node:fs";

const line = "I auto-completed 'on my way to work' and believed myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
