import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE = "I have 2% battery, 47 unread messages, and he still opens me just to stare at the wallpaper.";

const botDir = process.env.MAKEFUN_BOT_DIR ? process.env.MAKEFUN_BOT_DIR : process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : join(botDir, "output");
const target = isAbsolute(outDir) ? outDir : join(botDir, outDir);
mkdirSync(target, { recursive: true });
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 200) {
  throw new Error("entry must be 1-200 characters");
}
const bad = chars.some((c) => {
  const n = c.codePointAt(0) as number;
  return (n < 32 && n !== 10) || n === 127;
});
if (bad) {
  throw new Error("entry holds a control character");
}
const multi = chars.some((c) => {
  const n = c.codePointAt(0) as number;
  return n === 10 || n === 13;
});
if (multi) {
  throw new Error("entry must be one line");
}
const file = join(target, "entry.txt");
writeFileSync(file, LINE, "utf8");
chmodSync(file, 0o644);
console.log(LINE);
