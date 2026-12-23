# データスキーマ仕様（data/）

## data/foods.json
- `slug`: URLスラッグ（一意）
- `species`: `"dog" | "cat"`
- `packageGrams`: 内容量（g・正の数値）
- `priceYen`: 公式税込価格（円・正の数値）
- `priceType`: 価格区分（例：公式通販通常価格（税込）、ロイヤルカナン公式通販価格（税込））
- `feedingTable`: `{ weightKg: number, gramsPerDay: number }[]`（`weightKg` 昇順）
- `sourceUrl`: 価格・製品情報の公式一次URL
- `feedingSourceUrl`: 給与量表が別URLの場合の公式一次URL
- `verifiedAt`: 確認日（`YYYY-MM-DD`）

## data/consumables.json
- `unitAmount` / `unitLabel`: 内容量・枚数
- `priceYen`: 公式税込価格（オープン価格品は `null`）
- `monthlyUsagePerPet`: 1頭あたり月額消費目安（公式交換目安ベース）
- `sourceUrl` / `priceSourceUrl` / `verifiedAt`: 一次情報出典・確認日
