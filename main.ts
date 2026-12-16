import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Milo the cat knocked my 6:30 alarm off the nightstand, slept through my 9 a.m. meeting, then sat on my laptop like he'd fired me for being late; he had.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, `${line}\n`, "utf8");
