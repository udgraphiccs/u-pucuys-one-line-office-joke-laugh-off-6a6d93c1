import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Office Joke Laugh-Off: a single original office joke.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. The judge wants office life at the centre
// (meeting, manager, deadline, cubicle or commute), a real laugh on
// first read, and a fresh twist rather than recycled printer,
// meeting or Monday material.
//
// Angle: hybrid work's absurd loop. The commute is real, the office
// is real, and then the actual collaboration still happens through a
// screen with the person at the next desk. The specific "40 minutes"
// repeated twice and the closing "desk next to mine" carry the twist
// without any setup throat-clearing or explained punchline.
const joke =
  "I commute 40 minutes to the office to join a video call with colleagues who also commuted 40 minutes to join the same call from the desk next to mine.";

const chars = [...joke].length;
if (chars < 1 || chars > 200) {
  throw new Error(`joke must be 1-200 characters, got ${chars}`);
}
if (joke.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (joke.includes("\n") || joke.includes("\r")) {
  throw new Error("joke must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars): ${joke}`);
