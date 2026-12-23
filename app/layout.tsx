import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import site from "@/content/site.json";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: `${site.name}｜${site.tagline}`,
    template: `%s｜${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "ja_JP",
    images: [{ url: site.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 py-3">
            <Link href="/" className="flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-teal-800">
              <span>ペトコス</span>
              <span className="hidden rounded-md bg-teal-50 px-1.5 py-0.5 text-[11px] font-bold text-teal-700 sm:inline">
                PetCos
              </span>
            </Link>
            <nav aria-label="メインメニュー" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs font-bold text-slate-700 sm:text-sm">
              <Link href="/dogs/" className="hover:text-teal-700 hover:underline">犬種別</Link>
              <Link href="/cats/" className="hover:text-teal-700 hover:underline">猫種別</Link>
              <Link href="/foods/" className="hover:text-teal-700 hover:underline">フード一覧</Link>
              <Link href="/consumables/" className="hover:text-teal-700 hover:underline">砂・シーツ</Link>
            </nav>
          </div>
        </header>

        <div className="bg-amber-50 px-4 py-1.5 text-center text-[11px] font-medium text-amber-950">
          {site.prLabel}
        </div>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>

        <footer className="mt-10 border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8 text-xs text-slate-600">
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-slate-700">
              <Link href="/" className="hover:text-teal-700 hover:underline">トップ</Link>
              <Link href="/dogs/" className="hover:text-teal-700 hover:underline">犬種別コスト</Link>
              <Link href="/cats/" className="hover:text-teal-700 hover:underline">猫種別コスト</Link>
              <Link href="/foods/" className="hover:text-teal-700 hover:underline">フード一覧</Link>
              <Link href="/consumables/" className="hover:text-teal-700 hover:underline">トイレ砂・シーツ</Link>
              <Link href="/methodology/" className="hover:text-teal-700 hover:underline">計算方法・一次情報方針</Link>
              <Link href="/about/" className="hover:text-teal-700 hover:underline">運営者情報</Link>
              <Link href="/privacy/" className="hover:text-teal-700 hover:underline">プライバシーポリシー</Link>
            </div>
            <p className="leading-relaxed text-slate-500">
              当サイト（{site.name}）は、メーカー公式サイトおよび公式通販ページで公開されている給与量表・内容量・価格などの一次情報のみをもとに、1日・月額の目安コストを算出しています。当サイトはAmazonのアソシエイトとして適格販売により収入を得ています。
            </p>
            <p className="text-slate-400">
              © 2026 {site.operator} / {site.name}（データ確認日：{site.verifiedDate}）
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
