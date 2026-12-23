# HANDOFF

最終更新: **2026-12-23**

## 1. 現在の状態

- **サイト名**: ペトコス（PetCos）
- **公開予定URL**: https://pet.nexeed-lab.com/（Cloudflare Workers Static Assets デプロイは承認カード期限切れのため未実行・承認待ち）
- **リポジトリ**: https://github.com/oshima0627/pet （Public・`main` push済み・ローカル: `/workspace/pet`）
- **構成**: Next.js 16（App Router）+ TypeScript + Tailwind CSS 4、`output: "export"` → `out/`、`wrangler.jsonc`（Workers Static Assets + `custom_domain: true`）
- **収録公式データ（すべて確認日: `2026-12-23`）**:
  - ドッグフード: **7製品**（カナガン チキン/サーモン、ロイヤルカナン ミニ インドア アダルト/ミニ ステアライズド/ミニ インドア パピー/ミニ エイジング 12+/ミディアム アダルト）
  - キャットフード: **5製品**（カナガンキャット チキン、ロイヤルカナン インドア/ステアライズド/キトン/インドア 7+）
  - 猫用トイレ砂・シート: **5製品**（公式通販価格付き3製品: デオトイレ 飛び散らない消臭・抗菌サンド4L / 小粒3.8L / 消臭・抗菌シート10枚、オープン価格公式仕様2製品: ニャンとも清潔トイレ 脱臭・抗菌チップ大きめの粒2.5L / ライオンペット ニオイをとる砂5L）
  - 犬用ペットシーツ: **4製品**（デオシート しっかり超吸収 無香消臭 レギュラー112枚 / ワイド54枚 / スーパーワイド23枚 / 香り消臭 レギュラー108枚）
  - 犬種・猫種マスタ: **犬8種・猫6種（計14種）**

## 2. 検証結果

- `npm run validate`: エラー0（14 breeds, 12 foods, 9 consumables）
- `npm run build`: エラー0（38ルート静的生成、`out/` に `sitemap.xml`・`robots.txt`・`404.html` 生成済み）
- Playwright 390pxスマホ表示検証: 主要11ルートすべて `scrollWidth=390 === clientWidth=390`（横スクロールなし）、PRカード連続配置なし（`consecutivePR=False`）

## 3. 残作業（本番公開・GSC・収益化）

1. **Cloudflare Workers Static Assets 本番公開**:
   - `oshima0627/pet` を Cloudflare Workers Builds に接続（Build command: `npm run build`、Deploy command: `npx wrangler deploy`、Root directory: `/`）、またはローカル／承認付き Cloudflare API で `out/` を `petcos` Worker へデプロイし、カスタムドメイン `pet.nexeed-lab.com` を有効化。
   - 公開後、`/`・`/dogs/`・`/cats/`・`/consumables/`・`/sitemap.xml` の HTTP 200 を確認。
2. **Google Search Console サイトマップ送信**:
   - 本番公開確認後、`sc-domain:nexeed-lab.com` に対して `https://pet.nexeed-lab.com/sitemap.xml` を `submit_sitemap` で送信。
3. **Amazonアソシエイト・ASP収益化**:
   - ストアID `sunpou-22` に `https://pet.nexeed-lab.com/` をサイト登録し、専用トラッキングID `nexeedpet-22` を発行・有効化（`content/site.json` には設定済み）。
   - もしもアフィリエイト / A8.net 等でカナガン・モグワン等の提携承認後、`lib/affiliate.ts` の `buildOfficialOrAspUrl()` で商品別アフィリエイトリンクへ差し替え。
