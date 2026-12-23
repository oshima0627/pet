export type Species = "dog" | "cat";
export type LifeStage = "puppy" | "adult" | "senior";

export interface FeedingPoint {
  weightKg: number;
  gramsPerDay: number;
}

export interface OtherPackage {
  grams: number;
  priceYen: number;
}

export interface Breed {
  slug: string;
  species: Species;
  name: string;
  sizeCategory: string;
  weightMinKg: number;
  weightMaxKg: number;
  typicalWeightKg: number;
  summary: string;
  recommendedSheetSize: string;
  defaultDailySheets: number;
}

export interface FoodItem {
  slug: string;
  species: Species;
  brand: string;
  name: string;
  category: string;
  lifeStages: LifeStage[];
  packageGrams: number;
  priceYen: number;
  priceType: string;
  priceNote: string;
  otherPackages: OtherPackage[];
  kcalPer100g: number | null;
  feedingGuideBasis: string;
  feedingTable: FeedingPoint[];
  stageTables?: Partial<Record<LifeStage, FeedingPoint[]>>;
  highlights: string[];
  affiliateChannel: "asp" | "amazon";
  officialUrl: string;
  amazonKeyword: string;
  sourceUrl: string;
  feedingSourceUrl?: string;
  verifiedAt: string;
}

export interface ConsumableItem {
  slug: string;
  species: Species;
  kind: "litter" | "cat-sheet" | "sheet";
  brand: string;
  name: string;
  specLabel: string;
  unitAmount: number;
  unitLabel: string;
  priceYen: number | null;
  priceType: string;
  bulkPriceNote: string;
  monthlyUsagePerPet: number;
  usageBasis: string;
  amazonKeyword: string;
  officialUrl: string;
  sourceUrl: string;
  priceSourceUrl: string;
  verifiedAt: string;
}

export interface FoodCostResult {
  food: FoodItem;
  gramsPerDay: number;
  pricePerGram: number;
  pricePer100g: number;
  dailyCostYen: number;
  monthlyCostYen: number;
  daysPerBag: number;
  inWeightRange: boolean;
  minTableWeightKg: number;
  maxTableWeightKg: number;
}
