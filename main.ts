import { writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = "LAKSA FRIED RICE — Serves 2. Sauce: 2 tbsp laksa paste, 2 tbsp coconut cream, 1 tsp tamarind, 1 tsp fish sauce, 1 tsp palm sugar. Protein: 150 g prawns, or 2 chicken thighs, sliced. Veg: 80 g bean sprouts, 2 spring onions. Egg: 2, beaten. Aromatics: 3 garlic, 2 shallots, 1 lemongrass, 1 thumb galangal, 1 red chilli, 6 laksa leaves. Rice: 400 g cold day-old jasmine. 1. Wok smoking hot, 2 tbsp oil; fry aromatics 30 sec. 2. Laksa paste 1 min till oil splits. 3. Prawns 1 min. 4. Rice in, press flat, 90 sec untouched. 5. Sauce around the edges, toss 2 min on high. 6. Push aside, scramble egg 40 sec, fold in. 7. Sprouts, spring onion, laksa leaves, 30 sec. Variations: swap prawns for fried tofu puffs; top with a fried egg and extra chilli. Tips: Cold day-old rice only — warm rice clumps. Cook in two batches if your wok is small. Leave the rice 90 sec untouched — that stillness makes the smoke, and the first forkful hits like a midnight hawker stall moved in and refused to leave.";

if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim() === "") {
  throw new Error("entry fails the 1-1000 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
