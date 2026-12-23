import { buildAmazonSearchUrl, buildOfficialOrAspUrl } from "@/lib/affiliate";

export interface PrCardProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  href: string;
  note?: string;
}

export function PrBannerCard({
  badge,
  title,
  highlight,
  description,
  ctaLabel,
  href,
  note,
}: PrCardProps) {
  return (
    <aside
      aria-label="PR・キャンペーン情報"
      className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-teal-50 p-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-white">
          PR
        </span>
        <span className="inline-flex items-center rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-950">
          {badge}
        </span>
      </div>

      <h3 className="mt-2.5 text-base font-extrabold leading-snug text-slate-900">
        {title}
      </h3>

      <p className="mt-1.5 rounded-lg bg-amber-100/80 px-3 py-2 text-sm font-bold text-amber-950">
        {highlight}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-slate-700">{description}</p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <a
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-teal-800 sm:w-auto"
        >
          {ctaLabel} →
        </a>
        {note && <span className="text-[11px] text-slate-500">{note}</span>}
      </div>
    </aside>
  );
}

export function getDistributedPrCards(species: "dog" | "cat"): [PrCardProps, PrCardProps] {
  if (species === "dog") {
    return [
      {
        badge: "公式定期・まとめ買い対応",
        title: "カナガンドッグフード（チキン／サーモン）公式ページ",
        highlight: "全犬種・全年齢対応グレインフリー｜公式定期コースで継続コストを調整可能",
        description:
          "放し飼いチキン・サーモン主原料のプレミアムフード。1袋2kgの公式通常価格は税込5,456円。定期コースの割引条件・お届け周期は公式サイトでご確認ください。",
        ctaLabel: "カナガン公式で詳細を見る",
        href: buildOfficialOrAspUrl("https://www.canagandogfood.co.jp/"),
        note: "※公式サイトへ遷移します（PR）",
      },
      {
        badge: "Amazon定期おトク便対応",
        title: "ロイヤルカナン＆デオシートをAmazon定期おトク便でまとめ買い",
        highlight: "フード・ペットシーツの定期配送で買い忘れ防止＆重い荷物を自宅配送",
        description:
          "ロイヤルカナン各種やデオシート しっかり超吸収（レギュラー・ワイド）は、Amazon定期おトク便の対象商品なら割引や配送頻度調整が利用できます。",
        ctaLabel: "Amazonで犬用フード・シーツを見る",
        href: buildAmazonSearchUrl("ロイヤルカナン ミニ インドア アダルト"),
        note: "※Amazon.co.jp検索結果へ遷移します（PR）",
      },
    ];
  }
  return [
    {
      badge: "公式定期・まとめ買い対応",
      title: "カナガンキャットフード チキン 公式ページ",
      highlight: "高タンパク・グレインフリー（405kcal/100g）｜公式定期コースで継続調整可能",
      description:
        "放し飼いチキン主原料の全猫種・全年齢対応フード。1袋1.5kgの公式通常価格は税込5,456円。定期コースの割引条件・お届け周期は公式サイトでご確認ください。",
      ctaLabel: "カナガンキャット公式を見る",
      href: buildOfficialOrAspUrl("https://www.canagancatfood.co.jp/cart"),
      note: "※公式サイトへ遷移します（PR）",
    },
    {
      badge: "Amazon定期おトク便対応",
      title: "ロイヤルカナン＆デオトイレをAmazon定期おトク便でまとめ買い",
      highlight: "重い猫砂（4L）や2kg〜4kgフードの定期配送で買い出しの手間を削減",
      description:
        "ロイヤルカナン インドア／ステアライズドや、デオトイレ消臭・抗菌サンド＆シートはAmazon定期おトク便の対象ラインナップが豊富です。",
      ctaLabel: "Amazonで猫用フード・トイレ砂を見る",
      href: buildAmazonSearchUrl("ロイヤルカナン インドア 猫 2kg"),
      note: "※Amazon.co.jp検索結果へ遷移します（PR）",
    },
  ];
}
