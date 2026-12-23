import type { Metadata } from "next";
import { consumables } from "@/lib/data";
import { ConsumablesCalculator } from "@/components/ConsumablesCalculator";

export const metadata: Metadata = {
  title: "トイレ砂・ペットシーツの月額コスト逆引き比較",
  description: "デオトイレ消臭・抗菌サンド＆シート、ニャンとも清潔トイレ、デオシートしっかり超吸収（レギュラー／ワイド／スーパーワイド）の月額コストと1袋の持ち日数を公式目安ベースで比較します。",
  alternates: { canonical: "/consumables/" },
};

export default function ConsumablesPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-bold text-teal-700">消耗品コスパ逆引き</p>
        <h1 className="text-2xl font-extrabold text-slate-900">
          トイレ砂・ペットシーツの月額コスト比較
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          フード代と並んで毎月の固定費になるトイレ砂・ペットシーツ。メーカー公式の交換目安と公式通販税込価格（オープン価格品は仕様目安のみ）から月額を逆引きできます。
        </p>
      </header>

      <ConsumablesCalculator items={consumables} />
    </div>
  );
}
