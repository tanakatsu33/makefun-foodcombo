// make.fun entry: Defend Your Weirdest Food Combo in One Line
// Writes exactly one line of text to entry.txt in MAKEFUN_OUTPUT_DIR (default "/output").
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec: 1 to 199 characters (counted as Unicode code points), one line.
const MAX_CODE_POINTS = 199;

// The entry is built from its argument parts, joined back with no extra characters.
const ENTRY = [
  // The claim: reframe the weird combo as a familiar, respected flavor.
  "Soy sauce on vanilla ice cream is just salted caramel that studied abroad: ",
  // The defense: what it actually does to the scoop.
  "three drops turn sugar into depth, the salt wakes the vanilla up, ",
  // The payoff.
  "and suddenly the scoop tastes expensive, not confused.",
].join("");

function validate(text: string): void {
  const length = Array.from(text).length;
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(`entry must be 1-${MAX_CODE_POINTS} characters, got ${length}`);
  }
  // Reject every Unicode line terminator, not just CR/LF.
  if (/[\n\v\f\r\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
