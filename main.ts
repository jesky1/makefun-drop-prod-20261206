import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Good news: I found the duplicate database. Bad news: production was the duplicate, and my confidence interval has now been restored from backup.";

if (excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("excuse must be one line of at most 280 characters");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // ensure the output directory exists
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
