import { existsSync, mkdirSync, accessSync, constants, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One dish, exactly one trick: the bird's own golden fat, stirred back in at the end.
// The humour comes from the cooking itself, not from a slogan.
const line =
  "Grandma's chicken soup: simmer the whole bird 90 minutes, then stir in one spoon of its own golden fat at the end; Dad calls it medicine, then quietly asks for thirds.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must not contain a newline");
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length} characters) to ${outputDir}`);
