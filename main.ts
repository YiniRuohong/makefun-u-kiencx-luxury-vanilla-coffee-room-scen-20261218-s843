import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { entry } from "./sentence.ts";

export function validateSentence(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new RangeError(
      `entry must be 1-199 characters, got ${text.length}`,
    );
  }
  return text;
}

async function main(): Promise<void> {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const text = validateSentence(entry);

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${text}\n`, "utf8");

  console.log(text.length);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === import.meta.filename;

if (invokedDirectly) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  });
}