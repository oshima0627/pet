import type { Metadata } from "next";
import site from "@/content/site.json";

export const metadata: Metadata = {
  title: "計算方法・一次情報ポリシー",
  description: "ペトコス（PetCos）の月額コスト算出式（公式給与量表の線形補間・30日換算）と一次情報の検証基準について説明します。",
  alternates: { canonical: "/methodology/" },
};

export default function MethodologyPage() {
  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h1 className="text-2xl font-extrabold text-slate-900">計算方法・一次情報ポリシー</h1>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">1. 1日給与量の算出（線形補間）</h2>
        <p>
          各メーカー公式サイト・公式通販ページで公開されている体重別の公式給与量表を基準点として登録し、任意の体重（例：3.5kg）については隣り合う2点の公式基準値から線形補間で1日あたりの給与量（g/日）を算出しています。
        </p>
        <p className="text-xs text-slate-500">
          ※公式給与量表の対象体重レンジ外の体重を入力した場合は「参考補間」のバッジを表示します。実際の給与量は愛犬・愛猫の体型・運動量・避妊去勢の有無・獣医師の指導に応じて調整してください。
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">2. 1日コスト・月額コスト・1袋の持ち日数</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>1gあたり単価 ＝ 基準パッケージ税込価格（円） ÷ 内容量（g）</li>
          <li>1日あたりコスト ＝ 1日の給与量（g/日） × 1gあたり単価</li>
          <li>月額コスト ＝ 1日あたりコスト × 30日（1ヶ月＝30日換算）</li>
          <li>1袋の持ち日数 ＝ 内容量（g） ÷ 1日の給与量（g/日）</li>
        </ul>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">3. 一次情報の厳守（推測・架空値の禁止）</h2>
        <p>
          当サイトでは、メーカー公式サイトまたはメーカー直営公式通販で確認できた給与量表・内容量・交換目安・税込価格のみを掲載し、すべての製品に出典URLと確認日（最新確認日：{site.verifiedDate}）を明記しています。オープン価格の消耗品については、架空の価格を補完せず仕様・交換目安のみを掲載しています。
        </p>
      </section>
    </article>
  );
}
