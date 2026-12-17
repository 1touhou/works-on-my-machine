import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It works on my machine because the config lives in my memory, the database is a file named final2, and the only test was asking myself if it looked done, and I passed unanimously.";

if (
  entry.length < 1 ||
  entry.length > 280 ||
  entry.includes("\n") ||
  entry.includes("\r") ||
  entry.trim().length === 0
) {
  throw new Error("Entry must be a single non-empty line of 1-280 characters.");
}

const entryBytes = Buffer.byteLength(entry, "utf8");
if (entryBytes !== entry.length) {
  throw new Error(
    `Entry must be plain ASCII so character and byte counts agree (${entry.length} chars, ${entryBytes} bytes).`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

// Read back what actually landed on disk and verify it byte for byte,
// so a truncated or re-encoded write fails here instead of at the gate.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(entry, "utf8"))) {
  throw new Error(
    `Written entry.txt (${written.length} bytes) does not match the entry (${entryBytes} bytes).`,
  );
}
console.log(`${entry.length} characters (${entryBytes} bytes), verified on disk: ${entry}`);
