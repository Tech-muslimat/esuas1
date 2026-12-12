import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Everyday Kitchen Recipes",
  description: "Simple Ethiopian home recipes, pantry staples, and weekend cooking notes.",
};

interface RecipeCard {
  id: string;
  title: string;
  prepTime: string;
  servings: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

const RECIPES: RecipeCard[] = [
  {
    id: "teff-injera",
    title: "Traditional Teff Injera",
    prepTime: "30 min active · 3 days fermentation",
    servings: "8–10 flatbreads",
    summary: "Soft, spongy fermented teff flatbread prepared for everyday family meals.",
    ingredients: [
      "3 cups ivory or brown teff flour",
      "4 cups cool filtered water (plus extra for mixing)",
      "1/4 cup warm starter (ersho) or 1 tsp active dry yeast",
      "1/2 tsp fine sea salt",
    ],
    steps: [
      "Whisk teff flour and 3 1/2 cups water in a clean bowl until smooth, then cover loosely and ferment at room temperature for 48 to 72 hours.",
      "Pour off any clear liquid on top, stir in a small boiled-and-cooled flour slurry (absit) with 1/2 cup warm water, and rest 2 to 3 hours until bubbly.",
      "Heat a dry nonstick pan or clay mitad over medium heat, pour batter in a spiral from outside inward, cover with a lid once holes form, and steam for 1 to 2 minutes.",
    ],
  },
  {
    id: "chickpea-shiro",
    title: "Spiced Chickpea Shiro Stew",
    prepTime: "25 minutes",
    servings: "4 servings",
    summary: "Warm, comforting roasted chickpea stew simmered with onions, garlic, and mild spices.",
    ingredients: [
      "1 cup seasoned roasted chickpea flour (shiro)",
      "2 medium red onions, finely diced",
      "3 cloves garlic, minced, and 1 tbsp fresh ginger",
      "3 tbsp sunflower or spiced oil, plus 3 cups warm water",
      "1 large ripe tomato, grated (optional)",
    ],
    steps: [
      "Slowly cook finely diced red onions in a dry pot over medium-low heat until soft, then add oil, garlic, ginger, and grated tomato.",
      "Pour in warm water gradually and bring to a gentle simmer.",
      "Whisk in the chickpea shiro flour steadily to avoid lumps, then simmer covered on low heat for 12 to 15 minutes, stirring occasionally until thickened.",
    ],
  },
  {
    id: "lentil-misir",
    title: "Red Lentil Misir Wot",
    prepTime: "35 minutes",
    servings: "4–6 servings",
    summary: "Hearty split red lentils cooked slowly with aromatic herbs and pantry spices.",
    ingredients: [
      "1 1/2 cups split red lentils, rinsed clean",
      "2 red onions, finely chopped",
      "3 tbsp cooking oil and 1 tbsp mild or spiced berbere",
      "3 1/2 cups water or light vegetable broth",
      "Salt and 2 cloves garlic to taste",
    ],
    steps: [
      "Sauté onions slowly until golden, stir in oil, garlic, and spice paste, and cook 2 minutes with a splash of water.",
      "Add rinsed red lentils and 3 1/2 cups water, stirring gently so nothing sticks.",
      "Simmer partially covered for 20 to 25 minutes until lentils are tender and creamy, adjusting salt at the end.",
    ],
  },
  {
    id: "barley-besso",
    title: "Roasted Barley Besso Breakfast",
    prepTime: "10 minutes",
    servings: "2 servings",
    summary: "Quick roasted barley flour mixed with warm water, honey, and cardamom for busy mornings.",
    ingredients: [
      "1 cup finely milled roasted barley flour (besso)",
      "1 cup warm water or warm milk",
      "1 tbsp honey or brown sugar",
      "Pinch of ground cardamom and salt",
    ],
    steps: [
      "Place roasted barley flour, salt, and cardamom into a mixing bowl.",
      "Drizzle in warm water or milk gradually while stirring to form either a smooth drink or soft dough.",
      "Sweeten lightly with honey and serve fresh with tea or coffee.",
    ],
  },
];

export default function NeutralRecipesPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1f2937]">
      <header className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#111827]">
              Everyday Kitchen Recipes
            </h1>
            <p className="text-sm text-[#6b7280]">
              Simple home cooking notes, pantry staples, and weekend meal ideas.
            </p>
          </div>
          <span className="rounded-full border border-[#e5e7eb] bg-[#f9fafb] px-3 py-1 text-xs font-medium text-[#4b5563]">
            Home Pantry Notes
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-5 py-8">
        <section className="grid gap-5 md:grid-cols-2">
          {RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b7280]">
                  <span className="font-semibold text-[#374151]">{recipe.prepTime}</span>
                  <span>{recipe.servings}</span>
                </div>
                <h2 className="font-serif text-xl font-bold text-[#111827]">{recipe.title}</h2>
                <p className="text-sm leading-relaxed text-[#4b5563]">{recipe.summary}</p>

                <div className="space-y-1.5 pt-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
                    Ingredients
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-[#374151]">
                    {recipe.ingredients.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 pt-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#6b7280]">
                    Preparation
                  </h3>
                  <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#374151]">
                    {recipe.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 text-sm text-[#4b5563]">
          <h2 className="font-serif text-base font-bold text-[#111827]">
            Kitchen Storage &amp; Spice Tips
          </h2>
          <p className="mt-1.5 leading-relaxed">
            Store whole spices and roasted flours in airtight glass jars away from direct heat. Warm a dry pan lightly before toasting cumin, coriander, or fenugreek seeds for stews and sauces.
          </p>
        </section>
      </main>
    </div>
  );
}
