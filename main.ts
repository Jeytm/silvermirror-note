import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Morning, love: you're capable, you're adored, and there's toothpaste on your chin — fix one, keep the other two.";

if (note.length < 1 || note.length > 140) {
  throw new Error(`mirror note must be 1-140 characters, got ${note.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
