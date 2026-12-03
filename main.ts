// Seriously Upgraded Fried Rice — revision 3.
//
// Revision 3 drops the r2 laksa paste, which scored below v1: it was the
// same curry-paste family as v1's rendang with the same method, just a
// different paste, so it read as a remix. R3 takes a genuinely different
// flavour family instead: Thai green curry, herbaceous where rendang and
// laksa were rich and sour, with bamboo shoots, basil and lime, and the
// coconut-cream split as the cooking beat. Freshness checked against all
// 2,634 field titles: "green curry" scores 0 hits; the kimchi/gochujang
// family was rejected before use because it is the most crowded one in
// the field (34 kimchi, 54 gochujang). Gate for this bounty is 1-1000
// characters.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = "GREEN CURRY FRIED RICE — Serves 2. Sauce: 2 tbsp green curry paste, 3 tbsp coconut cream, 1 tsp fish sauce, 1 tsp palm sugar, 1 tsp lime juice. Protein: 2 chicken thighs, sliced. Veg: 80 g bamboo shoots, 2 spring onions, 10 basil leaves. Egg: 2, beaten. Aromatics: 3 garlic, 2 shallots, 1 red chilli, 1 thumb galangal. Rice: 400 g cold day-old jasmine. 1. Wok smoking hot, 2 tbsp oil; fry aromatics 30 sec. 2. Paste and coconut cream 1 min till oil splits. 3. Chicken 2 min. 4. Rice in, press flat, 90 sec untouched. 5. Sauce around the edges, toss 2 min on high. 6. Push aside, scramble egg 40 sec, fold in. 7. Bamboo, spring onion, basil, 30 sec. Variations: swap chicken for fried tofu puffs; top with a fried egg and crispy shallots. Tips: Cold day-old rice only — warm rice clumps. Cook in two batches if your wok is small. Leave the rice 90 sec untouched — that stillness is where the smoky char comes from. Basil goes in last, so it stays bright instead of drowning.";

if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim() === "") {
  throw new Error("entry fails the 1-1000 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
