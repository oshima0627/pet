# HANDOFF

最終更新: **2026-12-23**

## 1. 現在の状態（本番公開・GSC登録完了）

- **サイト名**: ペトコス（PetCos）
- **公開URL**: https://pet.nexeed-lab.com/ （HTTP 200確認済み）
- **リポジトリ**: https://github.com/oshima0627/pet （Public・`main` push済み・ローカル: `/workspace/pet`）
- **Cloudflare Workers Static Assets**:
  - Worker名: `petcos`（アカウント `7f78c5fbb2ed33d229d8b09b1d872fa1`）
  - カスタムドメイン: `pet.nexeed-lab.com`（ゾーン `d238ef4a5f33f7254a5389a847a1f419`・TLS証明書有効）
  - Workers Builds Git連携: `oshima0627/pet`（`main` push で自動ビルド `npm run build` → `npx wrangler deploy`、トリガーUUID: `45ddaeb9-ef3c-41eb-9c71-582439f92a86`）
- **Google Search Console**:
  - プロパティ `sc-domain:nexeed-lab.com` に対し `https://pet.nexeed-lab.com/sitemap.xml` 送信・登録確認済み
- **収録公式データ（すべて確認日: `2026-12-23`）**:
  - ドッグフード: **7製品**（カナガン チキン/サーモン、ロイヤルカナン ミニ インドア アダルト/ミニ ステアライズド/ミニ インドア パピー/ミニ エイジング 12+/ミディアム アダルト）
  - キャットフード: **5製品**（カナガンキャット チキン、ロイヤルカナン インドア/ステアライズド/キトン/インドア 7+）
  - 猫用トイレ砂・シート: **5製品**（公式通販価格付き3製品: デオトイレ 飛び散らない消臭・抗菌サンド4L / 小粒3.8L / 消臭・抗菌シート10枚、オープン価格公式仕様2製品: ニャンとも清潔トイレ 脱臭・抗菌チップ大きめの粒2.5L / ライオンペット ニオイをとる砂5L）
  - 犬用ペットシーツ: **4製品**（デオシート しっかり超吸収 無香消臭 レギュラー112枚 / ワイド54枚 / スーパーワイド23枚 / 香り消臭 レギュラー108枚）
  - 犬種・猫種マスタ: **犬8種・猫6種（計14種）**

## 2. 検証結果

- `npm run validate`: エラー0（14 breeds, 12 foods, 9 consumables）
- `npm run build`: エラー0（38ルート静的生成）
- Playwright 390pxスマホ表示検証: 主要11ルートすべて `scrollWidth=390 === clientWidth=390`、PR連続配置なし
- 本番HTTP疎通確認: `/`・`/dogs/`・`/cats/`・`/consumables/`・`/sitemap.xml`・`/robots.txt` すべて **HTTP 200**

## 3. 次のフェーズ（収益化・データ拡充）

1. **Amazonアソシエイト**: ストアID `sunpou-22` に `https://pet.nexeed-lab.com/` をサイト登録し、専用トラッキングID `nexeedpet-22` を発行・有効化（`content/site.json` には設定済み）。
2. **プレミアムフードASP提携**: もしもアフィリエイト / A8.net 等でカナガン・モグワン等の提携承認後、`lib/affiliate.ts` の `buildOfficialOrAspUrl()` で商品別アフィリエイトリンクへ差し替え。
3. **データ拡充**: モグワン・このこのごはん・ニュートロ・ヒルズ・ピュリナワン等の公式最新価格＋給与量表が確認でき次第 `data/foods.json` へ追加。
