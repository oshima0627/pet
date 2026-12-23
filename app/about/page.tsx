import type { Metadata } from "next";
import site from "@/content/site.json";

export const metadata: Metadata = {
  title: "運営者情報・PR表記",
  description: "ペトコス（PetCos）の運営者情報（Nexeed Lab）およびアフィリエイト・PR表記方針について。",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h1 className="text-2xl font-extrabold text-slate-900">運営者情報・PR表記</h1>

      <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
        <dt className="font-bold text-slate-700">サイト名</dt>
        <dd className="sm:col-span-2 text-slate-800">{site.name}</dd>

        <dt className="font-bold text-slate-700">運営</dt>
        <dd className="sm:col-span-2 text-slate-800">
          <a href={site.operatorUrl} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">
            {site.operator}
          </a>
        </dd>

        <dt className="font-bold text-slate-700">サイトURL</dt>
        <dd className="sm:col-span-2 text-slate-800">{site.origin}/</dd>

        <dt className="font-bold text-slate-700">サイトの目的</dt>
        <dd className="sm:col-span-2 leading-relaxed text-slate-700">
          犬種・猫種・体重・ライフステージごとに異なる「毎月のペットフード・消耗品コスト」を、メーカー公式の一次情報だけで分かりやすく比較・逆引きできるようにすることを目的としています。
        </dd>
      </dl>

      <section className="space-y-2 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
        <h2 className="text-base font-extrabold text-slate-900">PR・アフィリエイトプログラムについて</h2>
        <p>
          当サイトは、Amazon.co.jpを宣伝しリンクすることによってサイトが紹介料を獲得できる手段を提供することを目的に設定されたアフィリエイトプログラムである、Amazonアソシエイト・プログラムの参加者です。また、各種ペットフードメーカーの公式通販アフィリエイトプログラムを利用する場合があります。
        </p>
        <p>
          広告・PRを含む枠には「PR」表記を明示していますが、コスト試算・並び替えロジックは公式給与量表および公式価格に基づく客観的な計算式で統一しています。
        </p>
      </section>
    </article>
  );
}
