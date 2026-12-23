import type { FeedingPoint, FoodCostResult, FoodItem, LifeStage } from "./types";

export const DAYS_PER_MONTH = 30;

export function interpolateGrams(table: FeedingPoint[], weightKg: number): {
  gramsPerDay: number;
  inRange: boolean;
  minKg: number;
  maxKg: number;
} {
  const sorted = [...table].sort((a, b) => a.weightKg - b.weightKg);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  if (weightKg <= first.weightKg) {
    // Below minimum table weight: scale proportionally down from lowest point (floor at 50% of first point)
    const ratio = Math.max(0.5, weightKg / first.weightKg);
    return {
      gramsPerDay: Math.round(first.gramsPerDay * ratio * 10) / 10,
      inRange: weightKg === first.weightKg,
      minKg: first.weightKg,
      maxKg: last.weightKg,
    };
  }
  if (weightKg >= last.weightKg) {
    // Above maximum table weight: linear continuation from last segment
    const prev = sorted[sorted.length - 2];
    const slope = (last.gramsPerDay - prev.gramsPerDay) / (last.weightKg - prev.weightKg);
    const est = last.gramsPerDay + Math.max(0, slope) * (weightKg - last.weightKg);
    return {
      gramsPerDay: Math.round(est * 10) / 10,
      inRange: weightKg === last.weightKg,
      minKg: first.weightKg,
      maxKg: last.weightKg,
    };
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (weightKg >= a.weightKg && weightKg <= b.weightKg) {
      const t = (weightKg - a.weightKg) / (b.weightKg - a.weightKg);
      const g = a.gramsPerDay + (b.gramsPerDay - a.gramsPerDay) * t;
      return {
        gramsPerDay: Math.round(g * 10) / 10,
        inRange: true,
        minKg: first.weightKg,
        maxKg: last.weightKg,
      };
    }
  }

  return {
    gramsPerDay: first.gramsPerDay,
    inRange: false,
    minKg: first.weightKg,
    maxKg: last.weightKg,
  };
}

export function calculateFoodCost(
  food: FoodItem,
  weightKg: number,
  lifeStage: LifeStage = "adult"
): FoodCostResult {
  const table = food.stageTables?.[lifeStage] ?? food.feedingTable;
  const { gramsPerDay, inRange, minKg, maxKg } = interpolateGrams(table, weightKg);
  const pricePerGram = food.priceYen / food.packageGrams;
  const dailyCostYen = Math.round(gramsPerDay * pricePerGram);
  const monthlyCostYen = Math.round(gramsPerDay * pricePerGram * DAYS_PER_MONTH);
  const daysPerBag = Math.round((food.packageGrams / gramsPerDay) * 10) / 10;

  return {
    food,
    gramsPerDay,
    pricePerGram,
    pricePer100g: Math.round(pricePerGram * 100),
    dailyCostYen,
    monthlyCostYen,
    daysPerBag,
    inWeightRange: inRange,
    minTableWeightKg: minKg,
    maxTableWeightKg: maxKg,
  };
}

export function formatYen(n: number): string {
  return Math.round(n).toLocaleString("ja-JP") + "円";
}
