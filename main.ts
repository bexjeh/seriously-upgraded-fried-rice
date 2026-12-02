import { writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = "RENDANG FRIED RICE — Serves 2. Sauce: 2 tbsp rendang paste, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp tamarind paste, 1 tsp palm sugar. Protein: 200 g leftover rendang beef, shredded, or 2 chicken thighs, diced. Veg: 80 g green beans, 2 spring onions. Egg: 2, beaten. Aromatics: 3 garlic, 2 shallots, 1 red chilli, 2 lime leaves (shredded). Rice: 400 g cold day-old jasmine. 1. Wok smoking hot, 2 tbsp oil; fry garlic, shallots, chilli 30 sec. 2. Beef 1 min to crisp the edges. 3. Rice in, press flat, 90 sec untouched for char. 4. Sauce around the edges, toss 2 min on high heat. 5. Push aside, scramble egg 40 sec, fold in. 6. Beans, spring onion, lime leaves, 30 sec. Variations: swap beef for fried tempeh and coconut; add a fried egg and extra chilli. Tips: Cold day-old rice only — warm rice steams and clumps. Cook in two batches if your wok is small, so grains fry, not steam. Leave the rice untouched 90 seconds — that stillness is where the smoky char comes from.";

if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim() === "") {
  throw new Error("entry fails the 1-1000 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
