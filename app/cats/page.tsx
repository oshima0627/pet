import type { Metadata } from "next";
import Link from "next/link";
import { getBreedsBySpecies, getFoodsBySpecies } from "@/lib/data";
import { calculateFoodCost, formatYen } from "@/lib/calculator";

export const metadata: Metadata = {
  title: "猫種別のキャットフード月額コスト・消費量一覧",
  description: "ミックス猫・スコティッシュフォールド・マンチカン・アメリカンショートヘア・ラグドールなど主要猫種の標準体重から、主要キャットフードの月額コストと1日の給与量を公式データで比較します。",
  alternates: { canonical: "/cats/" },
};

export default function CatsPage() {
  const catBreeds = getBreedsBySpecies("cat");
  const catFoods = getFoodsBySpecies("cat");

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold text-teal-700">猫種別コスパ逆引き</p>
        <h1 className="text-2xl font-extrabold text-slate-900">
          猫種別のキャットフード月額コスト一覧
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          各猫種の標準体重（代表値）における成猫1ヶ月（30日）のフード代目安です。猫種ページでは体重調整やデオトイレ（サンド＋シート）合算もリアルタイムに計算できます。
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {catBreeds.map((b) => {
          const adultFoods = catFoods
            .filter((f) => f.lifeStages.includes("adult"))
            .map((f) => calculateFoodCost(f, b.typicalWeightKg, "adult"))
            .sort((a, b2) => a.monthlyCostYen - b2.monthlyCostYen);
          const minCost = adultFoods[0]?.monthlyCostYen;
          const maxCost = adultFoods[adultFoods.length - 1]?.monthlyCostYen;

          return (
            <Link
              key={b.slug}
              href={`/cats/${b.slug}/`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-400"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-800">
                  {b.sizeCategory}
                </span>
                <span className="text-xs text-slate-500">
                  標準体重 {b.weightMinKg}〜{b.weightMaxKg}kg
                </span>
              </div>
              <h2 className="mt-2 text-lg font-extrabold text-slate-900">{b.name}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{b.summary}</p>
              {minCost !== undefined && maxCost !== undefined && (
                <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs">
                  <span className="text-slate-600">体重{b.typicalWeightKg}kg・成猫の月額目安：</span>
                  <span className="font-extrabold text-teal-900">
                    {formatYen(minCost)}〜{formatYen(maxCost)}
                  </span>
                </div>
              )}
              <p className="mt-3 text-xs font-bold text-teal-700">
                {b.name}のフード＆トイレ砂月額を比較する →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
