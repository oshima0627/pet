import type { Metadata } from "next";
import Link from "next/link";
import { getFoodsBySpecies } from "@/lib/data";
import { formatYen } from "@/lib/calculator";

export const metadata: Metadata = {
  title: "収録ドッグフード・キャットフード一覧（公式給与量・価格比較）",
  description: "メーカー公式サイトおよび公式通販で給与量表と税込価格を確認済みのドッグフード・キャットフード一覧です。",
  alternates: { canonical: "/foods/" },
};

export default function FoodsPage() {
  const dogFoods = getFoodsBySpecies("dog");
  const catFoods = getFoodsBySpecies("cat");

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <p className="text-xs font-bold text-teal-700">公式一次情報データベース</p>
        <h1 className="text-2xl font-extrabold text-slate-900">
          収録フード一覧（ドッグフード・キャットフード）
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          各製品ページでは、メーカー公式の体重別給与量表・体重ごとの月額コスト早見表・別サイズ（大容量パック）の100g単価比較・一次情報の出典URLを確認できます。
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          ドッグフード（{dogFoods.length}製品）
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {dogFoods.map((f) => {
            const per100g = Math.round((f.priceYen / f.packageGrams) * 100);
            return (
              <Link
                key={f.slug}
                href={`/foods/${f.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-400"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-teal-700">{f.brand}</span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {f.category}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-extrabold text-slate-900">{f.name}</h3>
                <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-slate-700">
                  <span className="font-extrabold text-teal-900">
                    {formatYen(f.priceYen)}／{(f.packageGrams / 1000).toFixed(1)}kg
                  </span>
                  <span className="text-slate-500">（100gあたり約{per100g}円）</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{f.priceType}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          キャットフード（{catFoods.length}製品）
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {catFoods.map((f) => {
            const per100g = Math.round((f.priceYen / f.packageGrams) * 100);
            return (
              <Link
                key={f.slug}
                href={`/foods/${f.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-400"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-teal-700">{f.brand}</span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {f.category}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-extrabold text-slate-900">{f.name}</h3>
                <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-slate-700">
                  <span className="font-extrabold text-teal-900">
                    {formatYen(f.priceYen)}／{(f.packageGrams / 1000).toFixed(1)}kg
                  </span>
                  <span className="text-slate-500">（100gあたり約{per100g}円）</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{f.priceType}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
