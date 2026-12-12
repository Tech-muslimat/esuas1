import type { Metadata } from "next";
import { RecipesPortal } from "@/components/recipes/RecipesPortal";

export const metadata: Metadata = {
  title: "Everyday Kitchen Recipes",
  description: "Simple Ethiopian home recipes, pantry staples, and weekend cooking notes.",
};

export default function NeutralRecipesPage() {
  return <RecipesPortal />;
}
