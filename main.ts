// Midnight Toast Recipe Contest — entry program.
//
// Writes one short toast recipe to /output/entry.txt (the grader's
// output directory, taken from MAKEFUN_OUTPUT_DIR first). The recipe
// itself is a single constant below: one slice of bread, four pantry
// ingredients, quantities and steps a first-time cook can follow in
// five minutes, written to make a hungry judge want it at midnight.
//
// Standard library only; no network, no input files. The output is
// byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// One slice of sourdough, four pantry staples: salted butter, runny
// honey, flaky sea salt, smoked paprika. The twist is frying the
// bread in butter browned until nutty, then finishing it with honey
// and paprika while it is still crackling hot.
const RECIPE = [
  "Midnight Brown-Butter Honey Toast",
  "",
  "1 thick slice sourdough, 1 tbsp salted butter, 1 tsp runny honey,",
  "a pinch of flaky sea salt, a pinch of smoked paprika.",
  "",
  "Melt the butter in a pan over medium heat until it foams and smells",
  "nutty, about 2 minutes. Lay the bread in and fry 2 minutes a side,",
  "until deep gold and crackling. Slide it onto a plate, drizzle",
  "the honey so it pools in the crumb, then scatter salt and paprika.",
  "The first bite is buttery and crisp, then the honey turns",
  "warm and amber, then the paprika leaves a slow smoky glow.",
  "Eat it standing up, straight off the board, too hot to hold.",
].join("\n");

function outputDir(): string {
  // The grader's output directory is read-only under the bot path, so
  // prefer MAKEFUN_OUTPUT_DIR whenever the harness sets it.
  const preferred =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
  if (preferred !== undefined && preferred !== "") {
    return preferred;
  }
  return join(scriptDir, "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE + "\n", "utf8");
