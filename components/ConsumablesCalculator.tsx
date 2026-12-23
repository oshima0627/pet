"use client";

import { useState } from "react";
import type { ConsumableItem } from "@/lib/types";
import { formatYen } from "@/lib/calculator";
import { buildAmazonSearchUrl } from "@/lib/affiliate";
import { PrBannerCard, getDistributedPrCards } from "./PrBannerCard";

export function ConsumablesCalculator({ items }: { items: ConsumableItem[] }) {
  const [catCount, setCatCount] = useState<number>(1);
  const [dogSheetsPerDay, setDogSheetsPerDay] = useState<number>(3);

  const catItems = items.filter((i) => i.species === "cat");
  const dogItems = items.filter((i) => i.species === "dog");
  const catPr = getDistributedPrCards("cat")[1];
  const dogPr = getDistributedPrCards("dog")[1];

  return (
    <div className="space-y-10">
      {/* Cat Litter & System Toilet Section */}
      <section aria-labelledby="cat-consumables-heading" className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="cat-consumables-heading" className="text-lg font-extrabold text-slate-900">
                猫用トイレ砂・専用シートの月額コスト逆引き
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                メーカー公式の交換目安（1頭あたり約1ヶ月／1週間）と公式通販税込価格から算出しています。
              </p>
            </div>
            <label className="flex items-center gap-2 rounded-xl bg-teal-50 px-3 py-2 text-xs font-bold text-teal-900">
              <span>愛猫の頭数:</span>
              <select
                value={catCount}
                onChange={(e) => setCatCount(Number(e.target.value))}
                className="rounded-lg border border-teal-300 bg-white px-2 py-1 text-sm font-extrabold text-slate-900"
              >
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>{n}頭</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {catItems.map((item) => {
            const monthlyUnits = Math.round(item.monthlyUsagePerPet * catCount * 10) / 10;
            const monthlyCost =
              item.priceYen !== null
                ? Math.round((item.priceYen / item.unitAmount) * monthlyUnits)
                : null;
            const monthsPerPack =
              Math.round((item.unitAmount / (item.monthlyUsagePerPet * catCount)) * 10) / 10;

            return (
              <article
                key={item.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500">
                    <span className="font-semibold text-teal-800">{item.brand}</span>
                    <span>確認日: {item.verifiedAt}</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{item.specLabel}</p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-teal-50 p-2.5">
                      <p className="text-[11px] font-semibold text-teal-800">
                        月額コスト（{catCount}頭）
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-teal-950">
                        {monthlyCost !== null ? formatYen(monthlyCost) : "実勢価格を確認"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">1袋の持ち目安</p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                        約{monthsPerPack}
                        <span className="ml-0.5 text-xs font-semibold">ヶ月</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {item.usageBasis}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    価格区分：{item.priceType}
                    {item.priceYen !== null ? `（${formatYen(item.priceYen)}）` : ""}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{item.bulkPriceNote}</p>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    公式情報を見る
                  </a>
                  <a
                    href={buildAmazonSearchUrl(item.amazonKeyword)}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-500"
                  >
                    Amazonで見る（PR）
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <PrBannerCard {...catPr} />
      </section>

      {/* Dog Pet Sheets Section */}
      <section aria-labelledby="dog-consumables-heading" className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="dog-consumables-heading" className="text-lg font-extrabold text-slate-900">
                犬用ペットシーツの月額コスト逆引き
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                1日の交換枚数から、1枚あたり単価・月額（30日換算）・1袋で何日持つかを比較できます。
              </p>
            </div>
            <label className="flex items-center gap-2 rounded-xl bg-teal-50 px-3 py-2 text-xs font-bold text-teal-900">
              <span>1日の交換枚数:</span>
              <select
                value={dogSheetsPerDay}
                onChange={(e) => setDogSheetsPerDay(Number(e.target.value))}
                className="rounded-lg border border-teal-300 bg-white px-2 py-1 text-sm font-extrabold text-slate-900"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}枚/日</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {dogItems.map((item) => {
            const unitPrice = item.priceYen !== null ? item.priceYen / item.unitAmount : null;
            const monthlyCost =
              unitPrice !== null ? Math.round(unitPrice * dogSheetsPerDay * 30) : null;
            const daysPerPack = Math.round((item.unitAmount / dogSheetsPerDay) * 10) / 10;

            return (
              <article
                key={item.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500">
                    <span className="font-semibold text-teal-800">{item.brand}</span>
                    <span>確認日: {item.verifiedAt}</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{item.specLabel}</p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-teal-50 p-2.5">
                      <p className="text-[11px] font-semibold text-teal-800">
                        月額コスト（{dogSheetsPerDay * 30}枚）
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-teal-950">
                        {monthlyCost !== null ? formatYen(monthlyCost) : "実勢価格を確認"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">1袋の持ち目安</p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                        約{daysPerPack}
                        <span className="ml-0.5 text-xs font-semibold">日</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {item.usageBasis}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    価格区分：{item.priceType}
                    {item.priceYen !== null ? `（${formatYen(item.priceYen)}）` : ""}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{item.bulkPriceNote}</p>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={item.priceSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    公式通販を見る
                  </a>
                  <a
                    href={buildAmazonSearchUrl(item.amazonKeyword)}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-500"
                  >
                    Amazonで見る（PR）
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <PrBannerCard {...dogPr} />
      </section>
    </div>
  );
}
