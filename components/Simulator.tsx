"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Breed, ConsumableItem, FoodItem, LifeStage, Species } from "@/lib/types";
import { calculateFoodCost, formatYen } from "@/lib/calculator";
import { buildAmazonSearchUrl, buildOfficialOrAspUrl } from "@/lib/affiliate";
import { PrBannerCard, getDistributedPrCards } from "./PrBannerCard";

interface SimulatorProps {
  breeds: Breed[];
  foods: FoodItem[];
  consumables: ConsumableItem[];
  initialSpecies?: Species;
  initialBreedSlug?: string;
  lockSpecies?: boolean;
}

type SortKey = "monthly" | "unit" | "days";
type CategoryFilter = "all" | "premium" | "standard";

export function Simulator({
  breeds,
  foods,
  consumables,
  initialSpecies = "dog",
  initialBreedSlug,
  lockSpecies = false,
}: SimulatorProps) {
  const [species, setSpecies] = useState<Species>(initialSpecies);
  const speciesBreeds = useMemo(
    () => breeds.filter((b) => b.species === species),
    [breeds, species]
  );

  const defaultBreed =
    speciesBreeds.find((b) => b.slug === initialBreedSlug) ?? speciesBreeds[0];

  const [selectedBreedSlug, setSelectedBreedSlug] = useState<string>(defaultBreed.slug);
  const [weightKg, setWeightKg] = useState<number>(defaultBreed.typicalWeightKg);
  const [lifeStage, setLifeStage] = useState<LifeStage>("adult");
  const [includeConsumables, setIncludeConsumables] = useState<boolean>(true);
  const [dailySheets, setDailySheets] = useState<number>(
    defaultBreed.defaultDailySheets || 3
  );
  const [sortBy, setSortBy] = useState<SortKey>("monthly");
  const [catFilter, setCatFilter] = useState<CategoryFilter>("all");

  const handleSpeciesChange = (next: Species) => {
    setSpecies(next);
    const nextBreeds = breeds.filter((b) => b.species === next);
    const first = nextBreeds[0];
    setSelectedBreedSlug(first.slug);
    setWeightKg(first.typicalWeightKg);
    setDailySheets(first.defaultDailySheets || 3);
  };

  const handleBreedChange = (slug: string) => {
    setSelectedBreedSlug(slug);
    const found = speciesBreeds.find((b) => b.slug === slug);
    if (found) {
      setWeightKg(found.typicalWeightKg);
      if (found.defaultDailySheets > 0) setDailySheets(found.defaultDailySheets);
    }
  };

  // Monthly consumable estimate (based on verified official direct-store prices)
  const consumableMonthlyYen = useMemo(() => {
    if (!includeConsumables) return 0;
    if (species === "dog") {
      // デオシート しっかり超吸収 レギュラー 112枚 = 2,090円 (or ワイド 54枚 = 2,090円 for >= 7kg)
      const sheet =
        weightKg >= 7
          ? consumables.find((c) => c.slug === "deosheet-super-wide-54")
          : consumables.find((c) => c.slug === "deosheet-super-regular-112");
      if (!sheet || !sheet.priceYen) return 0;
      const unitPrice = sheet.priceYen / sheet.unitAmount;
      return Math.round(unitPrice * dailySheets * 30);
    } else {
      // デオトイレ 消臭・抗菌サンド 4L (1,628円 / 2ヶ月 = 814円/月) + 消臭・抗菌シート 10枚 (1,210円 / 10 * 4.3枚 = 520円/月)
      const sand = consumables.find((c) => c.slug === "deotoilet-sand-4l");
      const sheet = consumables.find((c) => c.slug === "deotoilet-sheet-10");
      const sandMonthly =
        sand && sand.priceYen ? (sand.priceYen / sand.unitAmount) * sand.monthlyUsagePerPet : 0;
      const sheetMonthly =
        sheet && sheet.priceYen
          ? (sheet.priceYen / sheet.unitAmount) * sheet.monthlyUsagePerPet
          : 0;
      return Math.round(sandMonthly + sheetMonthly);
    }
  }, [includeConsumables, species, weightKg, dailySheets, consumables]);

  const consumableLabel = useMemo(() => {
    if (!includeConsumables) return "";
    if (species === "dog") {
      const sizeName = weightKg >= 7 ? "ワイド（54枚）" : "レギュラー（112枚）";
      return `デオシート超吸収 ${sizeName} × 1日${dailySheets}枚`;
    }
    return "デオトイレ 消臭・抗菌サンド4L（2L/月）＋専用シート（約4.3枚/月）";
  }, [includeConsumables, species, weightKg, dailySheets]);

  const results = useMemo(() => {
    const filtered = foods.filter((f) => {
      if (f.species !== species) return false;
      if (!f.lifeStages.includes(lifeStage)) return false;
      if (catFilter === "premium" && !f.category.includes("プレミアム")) return false;
      if (catFilter === "standard" && f.category.includes("プレミアム")) return false;
      return true;
    });

    const calculated = filtered.map((f) => calculateFoodCost(f, weightKg, lifeStage));

    // Prefer in-range items slightly only if user wants? Keep pure sort with clear badge!
    return calculated.sort((a, b) => {
      if (sortBy === "monthly") return a.monthlyCostYen - b.monthlyCostYen;
      if (sortBy === "unit") return a.pricePer100g - b.pricePer100g;
      return b.daysPerBag - a.daysPerBag;
    });
  }, [foods, species, lifeStage, weightKg, sortBy, catFilter]);

  const prCards = useMemo(() => getDistributedPrCards(species), [species]);

  const stageLabel: Record<LifeStage, string> = {
    puppy: species === "dog" ? "子犬" : "子猫",
    adult: species === "dog" ? "成犬" : "成猫",
    senior: species === "dog" ? "シニア犬" : "シニア猫",
  };

  return (
    <section aria-label="ペットフード・消耗品コスト逆引きシミュレーター" className="space-y-6">
      {/* Control Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            1日・月額コストを逆引き計算
          </h2>
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
            公式給与量表ベース（30日換算）
          </span>
        </div>

        {/* Species Tabs */}
        {!lockSpecies && (
          <div className="mt-4 grid grid-cols-2 gap-2" role="tablist" aria-label="犬と猫の切り替え">
            <button
              type="button"
              role="tab"
              aria-selected={species === "dog"}
              onClick={() => handleSpeciesChange("dog")}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                species === "dog"
                  ? "bg-teal-700 text-white shadow-sm"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              犬（ドッグフード）
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={species === "cat"}
              onClick={() => handleSpeciesChange("cat")}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                species === "cat"
                  ? "bg-teal-700 text-white shadow-sm"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              猫（キャットフード）
            </button>
          </div>
        )}

        {/* Inputs Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Breed */}
          <div>
            <label htmlFor="breed-select" className="block text-xs font-bold text-slate-700">
              {species === "dog" ? "犬種プリセット" : "猫種プリセット"}
            </label>
            <select
              id="breed-select"
              value={selectedBreedSlug}
              onChange={(e) => handleBreedChange(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              {speciesBreeds.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}（目安 {b.typicalWeightKg}kg）
                </option>
              ))}
            </select>
          </div>

          {/* Weight */}
          <div>
            <label htmlFor="weight-input" className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>体重（kg）</span>
              <span className="text-sm font-extrabold text-teal-800">{weightKg.toFixed(1)} kg</span>
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                id="weight-input"
                type="range"
                min={species === "dog" ? 1.0 : 1.0}
                max={species === "dog" ? 25.0 : 8.0}
                step={0.5}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer accent-teal-700"
              />
              <input
                type="number"
                aria-label="体重の数値入力"
                min={0.5}
                max={35}
                step={0.1}
                value={weightKg}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  if (!Number.isNaN(v) && v >= 0.5 && v <= 35) setWeightKg(v);
                }}
                className="min-h-[40px] w-18 rounded-lg border border-slate-300 px-2 text-right text-sm font-bold text-slate-900"
              />
            </div>
          </div>

          {/* Life Stage */}
          <div>
            <span className="block text-xs font-bold text-slate-700">ライフステージ</span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(["puppy", "adult", "senior"] as LifeStage[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setLifeStage(st)}
                  className={`min-h-[44px] rounded-xl px-2 text-xs font-bold transition ${
                    lifeStage === st
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {stageLabel[st]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Consumables Add-on */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-800">
              <input
                type="checkbox"
                checked={includeConsumables}
                onChange={(e) => setIncludeConsumables(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              <span>
                {species === "dog"
                  ? "ペットシーツ代を月額に合算する"
                  : "トイレ砂＋シート代を月額に合算する"}
              </span>
            </label>
            {includeConsumables && (
              <span className="text-sm font-extrabold text-teal-800">
                +{formatYen(consumableMonthlyYen)}/月
              </span>
            )}
          </div>
          {includeConsumables && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>{consumableLabel}</span>
              {species === "dog" && (
                <label className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <span>1日あたり</span>
                  <select
                    value={dailySheets}
                    onChange={(e) => setDailySheets(Number(e.target.value))}
                    className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-bold"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n}枚</option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          )}
        </div>

        {/* Sort & Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {([
              ["all", "すべて"],
              ["premium", "プレミアム"],
              ["standard", "総合栄養食"],
            ] as [CategoryFilter, string][]).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCatFilter(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  catFilter === key
                    ? "bg-teal-100 text-teal-900"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <label htmlFor="sort-select" className="font-semibold text-slate-600">
              並び替え:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800"
            >
              <option value="monthly">月額コストが安い順</option>
              <option value="unit">100g単価が安い順</option>
              <option value="days">1袋が長持ちする順</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-bold text-slate-800">
          条件に合うフード：<span className="text-teal-800">{results.length}製品</span>
          <span className="ml-2 text-xs font-normal text-slate-500">
            （体重 {weightKg.toFixed(1)}kg・{stageLabel[lifeStage]}）
          </span>
        </p>
        <Link href="/methodology/" className="text-xs font-semibold text-teal-700 hover:underline">
          計算式・一次情報の基準を見る →
        </Link>
      </div>

      {/* Results Cards with Distributed PR Cards (NEVER 2 PRs consecutively) */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
          該当する条件のフードがありません。カテゴリを「すべて」にするか、ライフステージを変更してください。
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((r, index) => {
            const totalMonthly = r.monthlyCostYen + consumableMonthlyYen;
            const showPr1 = index === 1;
            const showPr2 = index === results.length - 1 && results.length >= 3 && index > 1;

            return (
              <div key={r.food.slug} className="space-y-4">
                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-300 sm:p-5">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-teal-700 px-2 py-0.5 text-xs font-extrabold text-white">
                        #{index + 1}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                        {r.food.category}
                      </span>
                      {!r.inWeightRange && (
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                          公式表対象 {r.minTableWeightKg}〜{r.maxTableWeightKg}kg（参考補間）
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">
                      確認日: {r.food.verifiedAt}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="mt-2">
                    <p className="text-xs font-semibold text-slate-500">{r.food.brand}</p>
                    <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                      <Link href={`/foods/${r.food.slug}/`} className="hover:text-teal-700 hover:underline">
                        {r.food.name}
                      </Link>
                    </h3>
                  </div>

                  {/* Key Metrics Grid (2x2 on 390px mobile, 4 cols on sm+) */}
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <div className="rounded-xl bg-teal-50 p-2.5">
                      <p className="text-[11px] font-semibold text-teal-800">月額フード代（30日）</p>
                      <p className="mt-0.5 text-lg font-extrabold text-teal-950">
                        {formatYen(r.monthlyCostYen)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">1日あたりコスト</p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                        {formatYen(r.dailyCostYen)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">1日の公式給与量</p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                        {r.gramsPerDay}
                        <span className="ml-0.5 text-xs font-semibold text-slate-600">g/日</span>
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">
                        1袋（{(r.food.packageGrams / 1000).toFixed(1)}kg）持ち
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                        約{r.daysPerBag}
                        <span className="ml-0.5 text-xs font-semibold text-slate-600">日</span>
                      </p>
                    </div>
                  </div>

                  {/* Consumables Total Bar */}
                  {includeConsumables && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 rounded-xl border border-teal-100 bg-teal-50/50 px-3 py-2 text-xs">
                      <span className="font-semibold text-slate-700">
                        消耗品（+{formatYen(consumableMonthlyYen)}）込みの月額目安
                      </span>
                      <span className="text-sm font-extrabold text-teal-900">
                        合計 {formatYen(totalMonthly)}/月
                      </span>
                    </div>
                  )}

                  {/* Price basis & details */}
                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <p>
                      基準価格：{formatYen(r.food.priceYen)}／{(r.food.packageGrams / 1000).toFixed(1)}kg
                      （100gあたり約{r.pricePer100g}円・{r.food.priceType}）
                    </p>
                    <p className="text-[11px] text-slate-500">
                      給与量根拠：{r.food.feedingGuideBasis}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <Link
                      href={`/foods/${r.food.slug}/`}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      給与量表・詳細を見る
                    </Link>
                    {r.food.affiliateChannel === "asp" ? (
                      <a
                        href={buildOfficialOrAspUrl(r.food.officialUrl)}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white hover:bg-teal-800"
                      >
                        公式サイトを見る（PR）
                      </a>
                    ) : (
                      <a
                        href={r.food.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100"
                      >
                        メーカー公式を見る
                      </a>
                    )}
                    <a
                      href={buildAmazonSearchUrl(r.food.amazonKeyword)}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-500"
                    >
                      Amazonで探す（定期便対応）
                    </a>
                  </div>
                </article>

                {showPr1 && <PrBannerCard {...prCards[0]} />}
                {showPr2 && <PrBannerCard {...prCards[1]} />}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
