# ペトコス（PetCos）

犬種・猫種・体重・ライフステージから、主要ドッグフード・キャットフード・トイレ砂・ペットシーツの「1日あたり・月額コストと消費量」をメーカー公式給与量表ベースで比較・逆引きする静的Webサイトです。

- **本番URL**: https://pet.nexeed-lab.com/
- **運営**: [Nexeed Lab](https://nexeed-lab.com/)
- **技術構成**: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + 静的エクスポート (`output: "export"`) + Cloudflare Workers Static Assets

## ディレクトリ構成

```
/workspace/pet/
├── app/              # Next.js App Router ページ（静的生成）
├── components/       # 逆引きシミュレーター・消耗品計算・分散PRカード
├── content/          # サイト設定・アフィリエイトID一元管理（site.json）
├── data/             # 公式一次情報JSON（breeds.json / foods.json / consumables.json）
├── docs/             # データスキーマ定義
├── lib/              # 型定義・線形補間計算ロジック・アフィリエイトURL生成
├── public/           # favicon / OGP画像
├── scripts/          # JSONバリデーション（validate.mjs）
├── worker/           # Cloudflare Workers Static Assets エントリポイント
└── wrangler.jsonc    # Workers Static Assets・カスタムドメイン設定
```

## コマンド

```bash
npm install
npm run validate   # data/*.json の一次情報・数値整合性チェック
npm run build      # validate → out/ へ完全静的エクスポート
```
