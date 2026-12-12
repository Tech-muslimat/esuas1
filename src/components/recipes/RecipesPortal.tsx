"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Check,
  ChefHat,
  Clock,
  Flame,
  Search,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export type RecipeCategory = "All" | "Stews & Mains" | "Flatbreads" | "Breakfast";

export interface KitchenRecipe {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<RecipeCategory, "All">;
  prepTime: string;
  cookTime: string;
  servingsBase: number;
  servingsUnit: string;
  difficulty: "Easy" | "Weekend Project";
  dietaryTags: string[];
  imageSrc: string;
  imageAlt: string;
  summary: string;
  chefNote: string;
  ingredients: { item: string; metric: string }[];
  steps: string[];
}

export const KITCHEN_RECIPES: KitchenRecipe[] = [
  {
    id: "teff-injera",
    title: "Traditional Teff Injera",
    subtitle: "Naturally fermented, lacy sourdough flatbread",
    category: "Flatbreads",
    prepTime: "30 min active",
    cookTime: "3 days ferment · 15 min bake",
    servingsBase: 8,
    servingsUnit: "flatbreads",
    difficulty: "Weekend Project",
    dietaryTags: ["Naturally Gluten-Free", "Plant-Based", "Family Staple"],
    imageSrc: "/images/recipes/injera-platter.jpg",
    imageAlt: "Soft rolled teff injera flatbread served with spiced lentils on a ceramic platter",
    summary:
      "Soft, spongy fermented teff flatbread with hundreds of delicate 'eyes' ready to scoop up warm home stews.",
    chefNote:
      "Mixing a small warm starch slurry (absit) before baking gives the batter its signature supple texture and subtle tang.",
    ingredients: [
      { item: "Ivory or brown teff flour", metric: "3 cups" },
      { item: "Cool filtered water (for mixing)", metric: "3 1/2 cups" },
      { item: "Active starter (ersho) or mild yeast", metric: "1/4 cup" },
      { item: "Warm water for final batter adjustment", metric: "1/2 cup" },
      { item: "Fine sea salt", metric: "1/2 tsp" },
    ],
    steps: [
      "Whisk teff flour, 3 1/2 cups water, and starter in a clean glass or stoneware bowl until smooth, then cover with a breathable cloth for 48 to 72 hours at room temperature.",
      "Carefully ladle off any clear liquid on top. Boil 1 cup water, whisk 1/2 cup fermented batter into it to make a glossy absit porridge, let cool, and stir back into the bowl with salt.",
      "Let the batter bubble for 2 to 3 hours until light and pourable. Heat a dry nonstick skillet or clay mitad over medium heat.",
      "Pour batter in an even spiral from the outer edge inward. Wait until tiny holes form across the surface, cover with a dome lid, and steam for 60 to 90 seconds before lifting onto a woven platter.",
    ],
  },
  {
    id: "chickpea-shiro",
    title: "Spiced Chickpea Shiro Stew",
    subtitle: "Velvety roasted chickpea stew with garlic & sweet onions",
    category: "Stews & Mains",
    prepTime: "10 min",
    cookTime: "20 min",
    servingsBase: 4,
    servingsUnit: "servings",
    difficulty: "Easy",
    dietaryTags: ["30-Min Dinner", "High Protein", "Plant-Based"],
    imageSrc: "/images/recipes/shiro-stew.jpg",
    imageAlt: "Velvety spiced chickpea shiro stew served in a terracotta clay pot",
    summary:
      "Warm, comforting roasted chickpea flour simmered gently with caramelized red onions, ginger, and aromatic herbs.",
    chefNote:
      "Sweating the red onions dry in the pot before adding oil unlocks deep sweetness without heavy cooking fat.",
    ingredients: [
      { item: "Seasoned roasted chickpea flour (shiro)", metric: "1 cup" },
      { item: "Red onions, finely diced", metric: "2 medium" },
      { item: "Garlic cloves, minced & fresh ginger", metric: "3 cloves + 1 tbsp" },
      { item: "Sunflower or spiced oil", metric: "3 tbsp" },
      { item: "Warm water", metric: "3 cups" },
      { item: "Ripe tomato, finely grated", metric: "1 large" },
    ],
    steps: [
      "Cook finely diced red onions in a dry heavy saucepan over medium-low heat for 5 minutes until softened and fragrant.",
      "Stir in oil, minced garlic, fresh ginger, and grated tomato, letting the base cook down for 3 minutes.",
      "Gradually pour in 3 cups warm water and bring to a gentle simmer.",
      "Whisk in the chickpea shiro flour steadily in a thin stream so no lumps form. Reduce heat to low, cover partially, and simmer 12 to 15 minutes until thick and glossy.",
    ],
  },
  {
    id: "lentil-misir",
    title: "Red Lentil Misir Wot",
    subtitle: "Slow-simmered split red lentils in warm spice glaze",
    category: "Stews & Mains",
    prepTime: "10 min",
    cookTime: "25 min",
    servingsBase: 4,
    servingsUnit: "servings",
    difficulty: "Easy",
    dietaryTags: ["One-Pot Meal", "Plant-Based", "Budget-Friendly"],
    imageSrc: "/images/recipes/misir-wot.jpg",
    imageAlt: "Red lentil misir wot in a stoneware bowl on an oak kitchen table",
    summary:
      "Hearty split red lentils cooked gently with sweet caramelized onions, garlic, and warm berbere pantry spices.",
    chefNote:
      "Rinse red lentils three times until the water runs clear so the finished stew stays silky rather than pasty.",
    ingredients: [
      { item: "Split red lentils, rinsed clean", metric: "1 1/2 cups" },
      { item: "Red onions, finely chopped", metric: "2 large" },
      { item: "Mild or medium berbere spice blend", metric: "1 tbsp" },
      { item: "Cooking oil", metric: "3 tbsp" },
      { item: "Warm water or vegetable stock", metric: "3 1/2 cups" },
      { item: "Garlic cloves, crushed & sea salt", metric: "2 cloves" },
    ],
    steps: [
      "Slowly sweat chopped red onions in a wide pot with a splash of water until translucent and sweet, about 8 minutes.",
      "Add cooking oil, berbere spice, and crushed garlic; stir for 2 minutes on gentle heat with a tablespoon of water so the spices bloom without scorching.",
      "Fold in the rinsed red lentils and pour in 3 1/2 cups warm water, stirring gently from the bottom.",
      "Simmer partially covered for 20 to 25 minutes until the lentils turn creamy and tender, seasoning with salt just before serving.",
    ],
  },
  {
    id: "barley-besso",
    title: "Roasted Barley Besso Bowl",
    subtitle: "Toasted grain morning bowl with honey & cardamom",
    category: "Breakfast",
    prepTime: "5 min",
    cookTime: "5 min",
    servingsBase: 2,
    servingsUnit: "bowls",
    difficulty: "Easy",
    dietaryTags: ["10-Min Morning", "Nutty & Warm", "Pantry Staple"],
    imageSrc: "/images/recipes/besso-breakfast.svg",
    imageAlt: "Warm roasted barley breakfast bowl drizzled with honey beside spiced tea",
    summary:
      "Nutty roasted barley flour whisked with warm milk or water, golden honey, and freshly crushed cardamom for busy mornings.",
    chefNote:
      "Drizzle the liquid slowly while whisking so you can choose a silky warm porridge or a hearty spoonable breakfast.",
    ingredients: [
      { item: "Finely milled roasted barley flour (besso)", metric: "1 cup" },
      { item: "Warm milk or filtered water", metric: "1 1/4 cups" },
      { item: "Wildflower honey", metric: "1 tbsp" },
      { item: "Ground cardamom", metric: "1/4 tsp" },
      { item: "Pinch of flaky sea salt & sliced seasonal fruit", metric: "To serve" },
    ],
    steps: [
      "Whisk roasted barley flour, ground cardamom, and a pinch of sea salt together in a warm ceramic bowl.",
      "Pour in warm milk or water in a steady stream while stirring until velvety and completely smooth.",
      "Top with a ribbon of honey and fresh seasonal figs, banana slices, or toasted seeds, and enjoy immediately with hot tea.",
    ],
  },
];

const CATEGORIES: RecipeCategory[] = ["All", "Stews & Mains", "Flatbreads", "Breakfast"];

export function RecipesPortal() {
  const [category, setCategory] = useState<RecipeCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(KITCHEN_RECIPES[0].id);
  const [batchMultiplier, setBatchMultiplier] = useState<1 | 2>(1);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Keep browser navigation pinned inside the kitchen portal so history back stays here
  useEffect(() => {
    if (typeof window === "undefined") return;
    document.title = "Everyday Kitchen Recipes";
    try {
      window.history.replaceState({ kitchenIndex: true }, "", "/recipes");
      window.history.pushState({ kitchenPin: true }, "", "/recipes");
    } catch {
      // Ignore restricted history API calls in non-standard environments
    }

    const handlePopState = () => {
      try {
        window.history.pushState({ kitchenPin: true }, "", "/recipes");
      } catch {
        // Keep user safely on recipe page
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KITCHEN_RECIPES.filter((recipe) => {
      const matchesCat = category === "All" || recipe.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        recipe.title.toLowerCase().includes(q) ||
        recipe.summary.toLowerCase().includes(q) ||
        recipe.ingredients.some((ing) => ing.item.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery]);

  const activeRecipe = useMemo(() => {
    return (
      KITCHEN_RECIPES.find((r) => r.id === selectedId) ??
      filteredRecipes[0] ??
      KITCHEN_RECIPES[0]
    );
  }, [filteredRecipes, selectedId]);

  const toggleIngredient = (recipeId: string, itemLabel: string) => {
    const key = `${recipeId}::${itemLabel}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1f1a17]">
      {/* Top Editorial Utility Bar */}
      <div className="border-b border-[#e8dfd4] bg-[#f3ede3] px-4 py-2 text-center text-xs font-medium text-[#5c5146]">
        Fresh seasonal home cooking · Tested pantry recipes · Addis Kitchen Journal
      </div>

      {/* Main Masthead */}
      <header className="sticky top-0 z-20 border-b border-[#e5ddd1] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b54528] text-white shadow-xs">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1a1512]">
                Everyday Kitchen Recipes
              </h1>
              <p className="text-xs text-[#6a5f54]">
                Honest family cooking, spice pantry notes &amp; warm breads
              </p>
            </div>
          </div>

          <nav aria-label="Recipe categories" className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={
                    active
                      ? "rounded-full bg-[#1f1a17] px-3.5 py-1.5 text-xs font-semibold text-white transition"
                      : "rounded-full border border-[#e3dacd] bg-[#faf7f2] px-3.5 py-1.5 text-xs font-semibold text-[#4f463d] hover:border-[#b54528]/50 hover:text-[#b54528] transition"
                  }
                >
                  {cat}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-5 py-8">
        {/* Search & Editorial Intro Strip */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#e8dfd4] pb-6">
          <div className="space-y-1 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b54528]">
              This Week on the Table
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a1512]">
              Warm Stews, Fermented Flatbread &amp; Quick Pantry Mornings
            </h2>
          </div>

          <label className="relative block w-full sm:w-72">
            <span className="sr-only">Search recipes or ingredients</span>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#85796d]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipes or ingredients..."
              className="w-full rounded-xl border border-[#ded4c6] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1f1a17] placeholder:text-[#8d8174] focus:border-[#b54528] focus:outline-none"
            />
          </label>
        </section>

        {/* Active / Featured Recipe Workspace */}
        <section
          aria-label="Featured recipe details"
          className="overflow-hidden rounded-3xl border border-[#e4dbd0] bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-12">
            <div className="relative lg:col-span-5 min-h-[260px] lg:min-h-[420px] bg-[#efe9df]">
              <Image
                src={activeRecipe.imageSrc}
                alt={activeRecipe.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#b54528] shadow-xs">
                {activeRecipe.category}
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5e544a]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#b54528]" aria-hidden="true" />
                      Prep {activeRecipe.prepTime}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 text-[#b54528]" aria-hidden="true" />
                      {activeRecipe.cookTime}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-[#b54528]" aria-hidden="true" />
                      {activeRecipe.servingsBase * batchMultiplier} {activeRecipe.servingsUnit}
                    </span>
                  </div>

                  <div className="inline-flex items-center rounded-lg border border-[#e3dacd] bg-[#faf7f2] p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setBatchMultiplier(1)}
                      className={
                        batchMultiplier === 1
                          ? "rounded-md bg-[#1f1a17] px-2.5 py-1 text-white"
                          : "px-2.5 py-1 text-[#5e544a]"
                      }
                    >
                      1× Batch
                    </button>
                    <button
                      type="button"
                      onClick={() => setBatchMultiplier(2)}
                      className={
                        batchMultiplier === 2
                          ? "rounded-md bg-[#1f1a17] px-2.5 py-1 text-white"
                          : "px-2.5 py-1 text-[#5e544a]"
                      }
                    >
                      2× Batch
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a1512]">
                    {activeRecipe.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6a5f54]">{activeRecipe.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#3c342d]">{activeRecipe.summary}</p>

                <div className="flex flex-wrap gap-2">
                  {activeRecipe.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#d9e5dc] bg-[#f1f7f2] px-3 py-0.5 text-xs font-semibold text-[#2d5d3f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#ece3d6] bg-[#faf7f2] p-4 text-xs leading-relaxed text-[#4f463d]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#b54528] mr-1.5">
                    <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
                    Kitchen Note:
                  </span>
                  {activeRecipe.chefNote}
                </div>
              </div>

              <div className="grid gap-6 border-t border-[#efe7dc] pt-5 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6a5f54]">
                    Ingredients {batchMultiplier === 2 ? "(Doubled)" : ""}
                  </h4>
                  <ul className="space-y-2">
                    {activeRecipe.ingredients.map((ing) => {
                      const key = `${activeRecipe.id}::${ing.item}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={ing.item}>
                          <button
                            type="button"
                            onClick={() => toggleIngredient(activeRecipe.id, ing.item)}
                            className="flex w-full items-start gap-2.5 text-left text-sm group"
                          >
                            <span
                              className={
                                checked
                                  ? "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#2f6b48] bg-[#2f6b48] text-white"
                                  : "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#c9beb0] bg-white group-hover:border-[#b54528]"
                              }
                            >
                              {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                            </span>
                            <span
                              className={
                                checked
                                  ? "line-through text-[#8c8073]"
                                  : "text-[#2c251f]"
                              }
                            >
                              <strong className="font-semibold text-[#1a1512]">
                                {ing.metric}
                              </strong>{" "}
                              {ing.item}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6a5f54]">
                    Preparation Steps
                  </h4>
                  <ol className="space-y-2.5 text-sm leading-relaxed text-[#3c342d]">
                    {activeRecipe.steps.map((step, idx) => (
                      <li key={step} className="flex gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f3ece1] text-xs font-bold text-[#8a3a22]">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Browse All Recipe Cards */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1a1512]">
              Browse All Kitchen Recipes
            </h2>
            <span className="text-xs font-semibold text-[#6a5f54]">
              {filteredRecipes.length} {filteredRecipes.length === 1 ? "dish" : "dishes"}
            </span>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="rounded-2xl border border-[#e5ddd1] bg-white p-8 text-center space-y-2">
              <p className="font-serif text-lg font-semibold text-[#1a1512]">
                No dishes matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-[#b54528] hover:underline"
              >
                Show all recipes
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredRecipes.map((recipe) => {
                const isSelected = recipe.id === activeRecipe.id;
                return (
                  <article
                    key={recipe.id}
                    className={
                      isSelected
                        ? "flex flex-col overflow-hidden rounded-2xl border-2 border-[#b54528] bg-white shadow-sm"
                        : "flex flex-col overflow-hidden rounded-2xl border border-[#e5ddd1] bg-white shadow-xs hover:border-[#b54528]/50 transition"
                    }
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#efe9df]">
                      <Image
                        src={recipe.imageSrc}
                        alt={recipe.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#b54528]">
                          <span>{recipe.category}</span>
                          <span className="text-[#6a5f54]">{recipe.prepTime}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold leading-snug text-[#1a1512]">
                          {recipe.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#5e544a] line-clamp-2">
                          {recipe.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(recipe.id);
                          window.scrollTo({ top: 140, behavior: "smooth" });
                        }}
                        className={
                          isSelected
                            ? "w-full rounded-xl bg-[#b54528] px-3 py-2 text-xs font-bold text-white"
                            : "w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-3 py-2 text-xs font-bold text-[#1f1a17] hover:bg-[#f2ebe0]"
                        }
                      >
                        {isSelected ? "Viewing Recipe" : "View Recipe"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Culinary Pantry & Spice Tips */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#e5ddd1] bg-white p-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2f6b48]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pantry Storage Guide</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1a1512]">
              Keeping Teff, Chickpea Shiro &amp; Whole Spices Fresh
            </h3>
            <p className="text-sm leading-relaxed text-[#4f463d]">
              Store roasted flours and whole spices in airtight glass jars inside a cool, dark
              cupboard away from stove steam. Dry-toasting fenugreek, cumin, or coriander seeds for
              60 seconds in a cast-iron skillet revives their fragrance right before grinding.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e5ddd1] bg-white p-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b54528]">
              <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Weekend Prep Shortcut</span>
            </div>
            <h3 className="font-serif text-lg font-bold text-[#1a1512]">
              Sweet Caramelized Onion Base in 20 Minutes
            </h3>
            <p className="text-sm leading-relaxed text-[#4f463d]">
              Chopping an extra batch of red onions and simmering them slowly until jammy cuts
              weeknight stew prep in half. Portion the cooled onion base into clean jars and keep
              chilled for up to four days for instant shiro or lentil bowls.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5ddd1] bg-[#f3ede3] py-6 text-center text-xs text-[#6a5f54]">
        Everyday Kitchen Recipes · Simple Pantry Notes &amp; Family Cooking Archive
      </footer>
    </div>
  );
}
