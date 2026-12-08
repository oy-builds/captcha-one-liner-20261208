// Funniest CAPTCHA One-Liner — entry for
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes exactly one line (<=200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You hovered over 'I'm not a robot' for nine seconds. A robot clicks instantly. A human clicks instantly. So what exactly are you?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
