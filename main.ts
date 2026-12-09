import { createHash } from "node:crypto";
import { writeFileSync, readFileSync } from "node:fs";
import { JOKE } from "./joke.ts";

const path = "/output/entry.txt";

// One short line: printable ASCII, whitespace collapsed, at most 199 characters.
const normalize = (s: string) => s.replace(/\s+/g, " ").trim();
const text = normalize(JOKE);

if (!/^[\x20-\x7E]+$/.test(text) || text.length > 199) {
  console.error(`line must be 1-199 printable ASCII characters, got ${text.length}`);
  process.exit(1);
}

writeFileSync(path, text, "utf8");
const readBack = readFileSync(path, "utf8");
if (readBack !== text) {
  console.error("read-back mismatch");
  process.exit(1);
}
const digest = createHash("sha256").update(text).digest("hex");
console.log(`wrote ${text.length} characters (sha256 ${digest.slice(0, 12)}…) to ${path}`);