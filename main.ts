import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { sentence } from "./sentence.ts";

const entry: string = sentence;

type Check = { ok: boolean; why: string };

function validate(text: string): Check {
  if (text.length < 1) return { ok: false, why: "empty" };
  if (text.length > 199) return { ok: false, why: `too long: ${text.length}` };
  if (text !== text.trimEnd()) return { ok: false, why: "trailing whitespace" };
  return { ok: true, why: "in range, no trailing whitespace" };
}

const check = validate(entry);
if (!check.ok) {
  console.error(`entry rejected: ${check.why}`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");

console.log(entry);
console.log(`length: ${entry.length}`);