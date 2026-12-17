import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g medium-roast coffee, coarse as breadcrumbs + 500g cold water (1:5). Stir, cover, steep 12h at room temp. Paper-strain; never squeeze grounds. Dilute 1:2 water/milk over ice.";

// The gate allows at most 180 characters; fail loudly rather than
// silently writing an entry that would be scored invalid.
if (recipe.length > 180) {
  throw new Error(`recipe is ${recipe.length} characters, over the 180 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
