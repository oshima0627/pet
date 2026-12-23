# CLAUDE.md

## セッションの引き継ぎ（毎セッション必須）

1. 作業開始前に必ず `HANDOFF.md` を読む。
2. 作業終了時に `HANDOFF.md` を最新状態に上書きする（継ぎ足さず書き直す）。
3. 変更後は `npm run validate && npm run build` を再実行し、エラー0を確認してからコミット・pushする。

## 一次情報ポリシー（厳守）

- 給与量・内容量・交換目安・税込価格は**メーカー公式サイトまたは公式通販の一次情報のみ**を根拠にする。
- 推測値・架空の割引率・オープン価格品の仮価格を入れない。
- すべての商品データに `sourceUrl` と `verifiedAt`（YYYY-MM-DD）を必須とする。

## UI・アフィリエイトルール

- スマホ幅（390px）で横スクロールが発生しないカードUIを維持する（`scrollWidth <= clientWidth`）。
- PRカードは2件以上連続配置せず、必ず比較コンテンツの間に分散配置する。
- PRリンクには `rel="sponsored noopener noreferrer"` を付与する。
- AmazonアソシエイトのトラッキングID（`nexeedpet-22`）は `content/site.json` で一元管理する。
