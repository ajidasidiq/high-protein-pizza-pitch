// Entry for make.fun's "Pitch the 1 kg High-Protein Pizza" bounty.
// Writes one short pitch text to /output/entry.txt (OUTPUT_DIR overrides
// the output directory, for local runs only; the grader uses /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, and none of it is a cheat meal. " +
  "The dough is 400 g bread flour mixed with 250 g Greek yogurt — that's the base. " +
  "On top: 200 g tomato passata, 300 g low-fat mozzarella, 200 g shredded chicken breast and a handful of spinach. " +
  "Bake at 240°C and the crust goes golden and crisp at the edges, the cheese bubbles and browns, the chicken stays juicy. " +
  "The maths is the point: around 180 g of protein in the whole kilo, about 45 g a quarter — a post-gym dinner that still tastes like Friday night. " +
  "No protein powder, nothing you can't buy at a normal supermarket. " +
  "Mix, top, bake, eat.";

// The gate takes 1-600 characters: fail loudly instead of silently
// shipping a pitch that breaks it.
if (!PITCH.trim() || PITCH.length > 600) {
  throw new Error(`pitch must be 1-600 characters, got ${PITCH.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(outDir, "entry.txt")}`);
