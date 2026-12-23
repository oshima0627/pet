import Link from "next/link";
import site from "@/content/site.json";
import { breeds, consumables, foods, getBreedsBySpecies } from "@/lib/data";
import { Simulator } from "@/components/Simulator";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  const dogBreeds = getBreedsBySpecies("dog");
  const catBreeds = getBreedsBySpecies("cat");

  return (
    <div className="space-y-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.origin + "/",
          description: site.description,
        }}
      />

      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 px-5 py-7 text-white shadow-sm sm:px-8 sm:py-9">
        <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
          公式給与量表 × 公式価格ベース（確認日 {site.verifiedDate}）
        </p>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
          うちの子に毎月いくらかかる？
          <br />
          ペットフード＆消耗品のコスパ逆引き
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-teal-50">
          犬種・猫種・体重・ライフステージを選ぶだけ。メーカー公式の給与量表から1日の消費グラム数・1日コスト・月額コスト・1袋の持ち日数を自動計算し、トイレ砂やペットシーツまで合算比較できます。
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-lg bg-white/15 px-3 py-1.5">ドッグフード {foods.filter((f) => f.species === "dog").length}製品</span>
          <span className="rounded-lg bg-white/15 px-3 py-1.5">キャットフード {foods.filter((f) => f.species === "cat").length}製品</span>
          <span className="rounded-lg bg-white/15 px-3 py-1.5">トイレ砂・シーツ {consumables.length}製品</span>
          <span className="rounded-lg bg-white/15 px-3 py-1.5">一次情報URLすべて明記</span>
        </div>
      </section>

      {/* Flagship Reverse-Lookup Simulator */}
      <Simulator breeds={breeds} foods={foods} consumables={consumables} />

      {/* Popular Dog Breeds */}
      <section aria-labelledby="dog-breeds-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="dog-breeds-heading" className="text-lg font-extrabold text-slate-900">
            人気犬種から月額コストを見る
          </h2>
          <Link href="/dogs/" className="text-xs font-bold text-teal-700 hover:underline">
            犬種一覧へ →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {dogBreeds.map((b) => (
            <Link
              key={b.slug}
              href={`/dogs/${b.slug}/`}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-teal-400"
            >
              <p className="text-xs font-semibold text-teal-700">{b.sizeCategory}</p>
              <p className="mt-0.5 text-sm font-extrabold text-slate-900">{b.name}</p>
              <p className="mt-1 text-[11px] text-slate-500">
                目安 {b.weightMinKg}〜{b.weightMaxKg}kg
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Cat Breeds */}
      <section aria-labelledby="cat-breeds-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="cat-breeds-heading" className="text-lg font-extrabold text-slate-900">
            人気猫種から月額コストを見る
          </h2>
          <Link href="/cats/" className="text-xs font-bold text-teal-700 hover:underline">
            猫種一覧へ →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {catBreeds.map((b) => (
            <Link
              key={b.slug}
              href={`/cats/${b.slug}/`}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-teal-400"
            >
              <p className="text-xs font-semibold text-teal-700">{b.sizeCategory}</p>
              <p className="mt-0.5 text-sm font-extrabold text-slate-900">{b.name}</p>
              <p className="mt-1 text-[11px] text-slate-500">
                目安 {b.weightMinKg}〜{b.weightMaxKg}kg
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Consumables Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              トイレ砂・ペットシーツの月額コストだけ比較したい方へ
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              デオトイレ消臭・抗菌サンド＆シート、ニャンとも清潔トイレ、デオシートしっかり超吸収（レギュラー／ワイド／スーパーワイド）を頭数・1日交換枚数から逆引きできます。
            </p>
          </div>
          <Link
            href="/consumables/"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800"
          >
            消耗品コスパ比較へ →
          </Link>
        </div>
      </section>
    </div>
  );
}
