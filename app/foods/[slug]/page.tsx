import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { foods, getFoodBySlug, getFoodsBySpecies } from "@/lib/data";
import { calculateFoodCost, formatYen } from "@/lib/calculator";
import { buildAmazonSearchUrl, buildOfficialOrAspUrl } from "@/lib/affiliate";
import { PrBannerCard, getDistributedPrCards } from "@/components/PrBannerCard";
import { JsonLd } from "@/components/JsonLd";
import site from "@/content/site.json";

export function generateStaticParams() {
  return foods.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const food = getFoodBySlug(slug);
  if (!food) return {};
  return {
    title: `${food.name}の体重別月額コスト・公式給与量早見表`,
    description: `${food.brand}「${food.name}」（${(food.packageGrams / 1000).toFixed(1)}kg・${formatYen(food.priceYen)}）のメーカー公式給与量表をもとに、体重別の1日コスト・月額コスト・1袋の持ち日数を算出しました。`,
    alternates: { canonical: `/foods/${food.slug}/` },
  };
}

export default async function FoodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const food = getFoodBySlug(slug);
  if (!food) notFound();

  const pricePer100g = Math.round((food.priceYen / food.packageGrams) * 100);
  const sampleRows = food.feedingTable.map((pt) => {
    const res = calculateFoodCost(food, pt.weightKg, "adult");
    return {
      weightKg: pt.weightKg,
      gramsPerDay: pt.gramsPerDay,
      dailyCostYen: res.dailyCostYen,
      monthlyCostYen: res.monthlyCostYen,
      daysPerBag: res.daysPerBag,
    };
  });

  const relatedFoods = getFoodsBySpecies(food.species).filter((f) => f.slug !== food.slug);
  const prCard = getDistributedPrCards(food.species)[food.affiliateChannel === "asp" ? 0 : 1];

  return (
    <div className="space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: food.name,
          brand: { "@type": "Brand", name: food.brand },
          description: food.highlights.join(" / "),
          offers: {
            "@type": "Offer",
            priceCurrency: "JPY",
            price: food.priceYen,
            url: food.sourceUrl,
          },
        }}
      />

      <nav aria-label="パンくずリスト" className="text-xs text-slate-500">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-1.5">/</span>
        <Link href="/foods/" className="hover:underline">フード一覧</Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-slate-800">{food.name}</span>
      </nav>

      {/* Product Summary Card */}
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-md bg-teal-50 px-2 py-0.5 font-bold text-teal-800">
            {food.species === "dog" ? "ドッグフード" : "キャットフード"}・{food.category}
          </span>
          <span className="text-slate-500">一次情報確認日：{food.verifiedAt}</span>
        </div>
        <p className="mt-2 text-xs font-semibold text-slate-500">{food.brand}</p>
        <h1 className="mt-0.5 text-2xl font-extrabold text-slate-900">{food.name}</h1>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl bg-teal-50 p-3">
            <p className="text-[11px] font-semibold text-teal-800">基準パッケージ価格</p>
            <p className="mt-0.5 text-lg font-extrabold text-teal-950">{formatYen(food.priceYen)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-semibold text-slate-600">内容量</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">
              {(food.packageGrams / 1000).toFixed(1)}kg
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-semibold text-slate-600">100gあたり単価</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">約{pricePer100g}円</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-semibold text-slate-600">代謝エネルギー</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">
              {food.kcalPer100g ? `${food.kcalPer100g}kcal` : "公式ページ記載"}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-600">
          価格区分：{food.priceType}（{food.priceNote}）
        </p>

        <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
          {food.highlights.map((h) => (
            <li key={h} className="flex items-start gap-1.5">
              <span className="font-bold text-teal-700">✓</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {food.affiliateChannel === "asp" ? (
            <a
              href={buildOfficialOrAspUrl(food.officialUrl)}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-teal-800"
            >
              公式サイトで定期コース・詳細を見る（PR）
            </a>
          ) : (
            <a
              href={food.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-teal-300 bg-teal-50 px-4 py-2.5 text-sm font-bold text-teal-900 hover:bg-teal-100"
            >
              メーカー公式ページを確認する
            </a>
          )}
          <a
            href={buildAmazonSearchUrl(food.amazonKeyword)}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-500"
          >
            Amazonで探す（定期おトク便対応・PR）
          </a>
        </div>
      </header>

      {/* Weight-by-weight Official Feeding & Monthly Cost Quick Cards (390px-safe, zero horizontal scroll) */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          体重別の公式給与量・月額コスト早見表
        </h2>
        <p className="text-xs text-slate-600">
          根拠：{food.feedingGuideBasis}（月額は1ヶ月＝30日換算、{(food.packageGrams / 1000).toFixed(1)}kg袋の公式価格 {formatYen(food.priceYen)} ベース）
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {sampleRows.map((row) => (
            <div
              key={row.weightKg}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
            >
              <div>
                <p className="text-sm font-extrabold text-slate-900">体重 {row.weightKg} kg</p>
                <p className="text-xs text-slate-600">
                  1日 {row.gramsPerDay}g ／ 1袋で約{row.daysPerBag}日
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-extrabold text-teal-900">
                  {formatYen(row.monthlyCostYen)}
                  <span className="text-[11px] font-semibold text-slate-500">/月</span>
                </p>
                <p className="text-[11px] text-slate-500">1日 約{formatYen(row.dailyCostYen)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Other package sizes comparison if available */}
      {food.otherPackages.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900">
            容量別（別サイズ）の公式価格・100g単価比較
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { grams: food.packageGrams, priceYen: food.priceYen, isBase: true },
              ...food.otherPackages.map((p) => ({ ...p, isBase: false })),
            ]
              .sort((a, b) => a.grams - b.grams)
              .map((pkg) => {
                const u100 = Math.round((pkg.priceYen / pkg.grams) * 100);
                return (
                  <div
                    key={pkg.grams}
                    className={`rounded-xl border p-3.5 ${
                      pkg.isBase
                        ? "border-teal-400 bg-teal-50/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-700">
                      {pkg.grams >= 1000 ? `${pkg.grams / 1000}kg` : `${pkg.grams}g`}
                      {pkg.isBase && "（本ページ基準）"}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-slate-900">
                      {formatYen(pkg.priceYen)}
                    </p>
                    <p className="text-xs font-semibold text-teal-800">100gあたり約{u100}円</p>
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* Single Distributed PR Card */}
      <PrBannerCard {...prCard} />

      {/* Primary Source Verification Box */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
        <h2 className="text-sm font-extrabold text-slate-900">一次情報・出典URL</h2>
        <ul className="mt-2 space-y-1.5 break-all">
          <li>
            価格・製品情報：
            <a
              href={food.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-teal-700 underline"
            >
              {food.sourceUrl}
            </a>
          </li>
          {food.feedingSourceUrl && food.feedingSourceUrl !== food.sourceUrl && (
            <li>
              公式給与量表：
              <a
                href={food.feedingSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-teal-700 underline"
              >
                {food.feedingSourceUrl}
              </a>
            </li>
          )}
          <li>確認日：{food.verifiedAt}</li>
        </ul>
      </section>

      {/* Related Foods */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">
          ほかの{food.species === "dog" ? "ドッグフード" : "キャットフード"}と比較する
        </h2>
        <div className="flex flex-wrap gap-2">
          {relatedFoods.map((rf) => (
            <Link
              key={rf.slug}
              href={`/foods/${rf.slug}/`}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-teal-400 hover:text-teal-800"
            >
              {rf.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
