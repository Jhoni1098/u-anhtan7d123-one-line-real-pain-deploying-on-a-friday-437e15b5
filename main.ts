// One Line, Real Pain: Deploying on a Friday
// Final entry: staging confidence vs. production scale. The draft spelled
// out "three users" and buried the punch; numerals, a colon setup and the
// 40,000-user escalation land the same pain in far fewer characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "I deployed Friday because staging was green: 3 users, 2 were me refreshing, and prod had the other 40,000.";

function validate(line: string): void {
  const chars: number = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("entry must be printable ASCII");
  }
  if (!/friday/i.test(line) || !/deploy/i.test(line)) {
    throw new Error("entry must be about deploying on a Friday");
  }
}

validate(entry);

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Read back and re-validate exactly what the gate will see.
const written: string = readFileSync(outPath, "utf8");
validate(written);
if (written !== entry) {
  throw new Error("written entry does not match the validated line");
}
console.log(`${[...written].length} chars: ${written}`);
