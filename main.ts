// The End Is Nigh: Funniest Doomsday Prediction
// One line: the day the world ends, plus a short funny reason.
// The joke is fused to the date: 23:59:60 is the leap second, the one
// second of the year when every eye is on the midnight countdown
// instead of on the button.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "December 31, 2026, 23:59:60: in the leap second, while every eye is on the countdown, a pigeon steps on the big red button, and that ends the world.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace, one line.
if (line.length < 1 || line.length > 200 || line.trim() === "" || line.includes("\n")) {
  throw new Error("entry line fails the gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
