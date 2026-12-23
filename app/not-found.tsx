import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <p className="text-xs font-bold text-teal-700">404 NOT FOUND</p>
      <h1 className="mt-2 text-xl font-extrabold text-slate-900">ページが見つかりません</h1>
      <p className="mt-2 text-sm text-slate-600">
        お探しのページは移動または削除された可能性があります。トップページのシミュレーターからお探しください。
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-teal-800"
      >
        トップページへ戻る
      </Link>
    </div>
  );
}
