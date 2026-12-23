import breedsData from "@/data/breeds.json";
import foodsData from "@/data/foods.json";
import consumablesData from "@/data/consumables.json";
import type { Breed, ConsumableItem, FoodItem, Species } from "./types";

export const breeds: Breed[] = breedsData as Breed[];
export const foods: FoodItem[] = foodsData as FoodItem[];
export const consumables: ConsumableItem[] = consumablesData as ConsumableItem[];

export function getBreedsBySpecies(species: Species): Breed[] {
  return breeds.filter((b) => b.species === species);
}

export function getBreedBySlug(species: Species, slug: string): Breed | undefined {
  return breeds.find((b) => b.species === species && b.slug === slug);
}

export function getFoodsBySpecies(species: Species): FoodItem[] {
  return foods.filter((f) => f.species === species);
}

export function getFoodBySlug(slug: string): FoodItem | undefined {
  return foods.find((f) => f.slug === slug);
}

export function getConsumablesBySpecies(species: Species): ConsumableItem[] {
  return consumables.filter((c) => c.species === species);
}
