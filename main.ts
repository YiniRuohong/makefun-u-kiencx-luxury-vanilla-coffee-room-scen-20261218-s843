import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { count, label, preview } from "./log.ts";
import { entry } from "./sentence.ts";

const LIMIT = 199;

export function assertEntry(text: string): void {
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  if (text.length < 1 || text.length > LIMIT) {
    throw new RangeError(`entry must be 1-${LIMIT} characters, got ${text.length}`);
  }
}

export function validateEntry(text: string): string {
  assertEntry(text);
  return text;
}

function main(): void {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const text = validateEntry(entry);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${text}\n`, "utf8");

  console.log(text);
  console.log(`length: ${text.length}`);
}

main();
