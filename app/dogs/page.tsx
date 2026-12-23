import type { Metadata } from "next";
import Link from "next/link";
import { getBreedsBySpecies, getFoodsBySpecies } from "@/lib/data";
import { calculateFoodCost, formatYen } from "@/lib/calculator";

export const metadata: Metadata = {
  title: "犬種別のドッグフード月額コスト・消費量一覧",
  description: "トイプードル・チワワ・柴犬・ミニチュアダックスフンド・フレンチブルドッグなど主要犬種の標準体重から、主要ドッグフードの月額コストと1日の給与量を公式データで比較します。",
  alternates: { canonical: "/dogs/" },
};

export default function DogsPage() {
  const dogBreeds = getBreedsBySpecies("dog");
  const dogFoods = getFoodsBySpecies("dog");

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold text-teal-700">犬種別コスパ逆引き</p>
        <h1 className="text-2xl font-extrabold text-slate-900">
          犬種別のドッグフード月額コスト一覧
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          各犬種の標準体重（代表値）における成犬1ヶ月（30日）のフード代目安です。犬種ページでは体重スライダーやライフステージ・ペットシーツ合算も調整できます。
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {dogBreeds.map((b) => {
          const adultFoods = dogFoods
            .filter((f) => f.lifeStages.includes("adult"))
            .map((f) => calculateFoodCost(f, b.typicalWeightKg, "adult"))
            .filter((r) => r.inWeightRange)
            .sort((a, b2) => a.monthlyCostYen - b2.monthlyCostYen);
          const minCost = adultFoods[0]?.monthlyCostYen;
          const maxCost = adultFoods[adultFoods.length - 1]?.monthlyCostYen;

          return (
            <Link
              key={b.slug}
              href={`/dogs/${b.slug}/`}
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
                  <span className="text-slate-600">体重{b.typicalWeightKg}kg・成犬の月額目安：</span>
                  <span className="font-extrabold text-teal-900">
                    {formatYen(minCost)}〜{formatYen(maxCost)}
                  </span>
                </div>
              )}
              <p className="mt-3 text-xs font-bold text-teal-700">
                {b.name}のフード＆シーツ月額を比較する →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
