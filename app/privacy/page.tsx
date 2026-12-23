import type { Metadata } from "next";
import site from "@/content/site.json";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "ペトコス（PetCos）における個人情報・Cookie・外部リンクの取り扱いについて。",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h1 className="text-2xl font-extrabold text-slate-900">プライバシーポリシー</h1>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">1. 基本方針</h2>
        <p>
          {site.name}（運営：{site.operator}）は、閲覧者のプライバシーを尊重し、個人情報の保護に努めます。当サイトのコスト計算シミュレーターはすべてブラウザ内で完結し、入力された犬種・猫種・体重などの情報を外部サーバーへ送信・保存することはありません。
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">2. 広告配信・アフィリエイトリンク</h2>
        <p>
          当サイトはAmazonアソシエイト・プログラムおよび各種アフィリエイトサービスプロバイダ（ASP）を利用しています。リンク先のECサイトやメーカー公式サイトでは、各事業者のプライバシーポリシーおよびCookieポリシーが適用されます。
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">3. 免責事項</h2>
        <p>
          当サイトに掲載する価格・給与量・仕様はメーカー公式サイト等の一次情報を確認のうえ掲載していますが、メーカーの価格改定・リニューアル等により最新情報と異なる場合があります。ご購入・給与の際は必ずリンク先の公式情報および商品パッケージをご確認ください。
        </p>
      </section>
    </article>
  );
}
