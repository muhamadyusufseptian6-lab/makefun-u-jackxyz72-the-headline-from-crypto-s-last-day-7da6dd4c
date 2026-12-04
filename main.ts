// The Headline From Crypto's Last Day — deterministic one-line headline writer.
// Node 22, stdlib only. Writes the headline to /output/entry.txt (or $OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE: string =
  "CRYPTO'S LAST DAY: SATOSHI NAKAMOTO FOUND ALIVE, NOW A BANK TELLER";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HEADLINE, "utf8");
