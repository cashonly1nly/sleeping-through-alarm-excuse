// Candidates drafted:
// - "My cat sat on my face and I thought the darkness was still night."
// - "I heard it, but my pillow filed a noise complaint and I had to respect the process."
// - "I woke up at 7, checked I was awake, and celebrated by sleeping till 9."
// Revision 2: tighten to a mutterable setup + payoff. "Very responsible,
// wrong reality" lands the joke faster than explaining the return to sleep.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line = "Sorry, my alarm went off in my dream and I turned it off there — very responsible, wrong reality.";

if (line.trim().length === 0 || line.length < 1 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

const target = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = target.endsWith(".txt") ? target : join(target, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== line) {
  throw new Error("Read-back mismatch");
}

console.log(line);
