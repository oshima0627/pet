import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breeds, consumables, foods, getBreedBySlug, getBreedsBySpecies } from "@/lib/data";
import { Simulator } from "@/components/Simulator";
import { JsonLd } from "@/components/JsonLd";
import site from "@/content/site.json";

export function generateStaticParams() {
  return getBreedsBySpecies("cat").map((b) => ({ breed: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ breed: string }>;
}): Promise<Metadata> {
  const { breed: slug } = await params;
  const breed = getBreedBySlug("cat", slug);
  if (!breed) return {};
  return {
    title: `${breed.name}のキャットフード月額コスト・1日給与量比較（${breed.typicalWeightKg}kg目安）`,
    description: `${breed.name}（標準体重${breed.weightMinKg}〜${breed.weightMaxKg}kg）の1日給与量・月額フード代・トイレ砂代をメーカー公式給与量表と公式価格から逆引き比較します。`,
    alternates: { canonical: `/cats/${breed.slug}/` },
  };
}

export default async function CatBreedPage({
  params,
}: {
  params: Promise<{ breed: string }>;
}) {
  const { breed: slug } = await params;
  const breed = getBreedBySlug("cat", slug);
  if (!breed) notFound();

  const otherBreeds = getBreedsBySpecies("cat").filter((b) => b.slug !== breed.slug);

  return (
    <div className="space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "トップ", item: site.origin + "/" },
            { "@type": "ListItem", position: 2, name: "猫種別コスト", item: site.origin + "/cats/" },
            { "@type": "ListItem", position: 3, name: breed.name, item: `${site.origin}/cats/${breed.slug}/` },
          ],
        }}
      />

      <nav aria-label="パンくずリスト" className="text-xs text-slate-500">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-1.5">/</span>
        <Link href="/cats/" className="hover:underline">猫種別</Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-slate-800">{breed.name}</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-md bg-teal-50 px-2 py-0.5 font-bold text-teal-800">
            {breed.sizeCategory}
          </span>
          <span className="text-slate-500">
            標準体重：{breed.weightMinKg}〜{breed.weightMaxKg}kg（代表 {breed.typicalWeightKg}kg）
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {breed.name}のキャットフード＆トイレ砂月額コスト
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{breed.summary}</p>
      </header>

      <Simulator
        breeds={breeds}
        foods={foods}
        consumables={consumables}
        initialSpecies="cat"
        initialBreedSlug={breed.slug}
        lockSpecies
      />

      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">ほかの猫種を見る</h2>
        <div className="flex flex-wrap gap-2">
          {otherBreeds.map((b) => (
            <Link
              key={b.slug}
              href={`/cats/${b.slug}/`}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-teal-400 hover:text-teal-800"
            >
              {b.name}（{b.typicalWeightKg}kg）
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
