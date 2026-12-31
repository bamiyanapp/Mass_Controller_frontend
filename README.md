# Mass_Controller_frontend

食堂・大浴場・コミュニティスペースの混雑状況を表示するフロントエンド。
エリアを選ぶと、そのエリアの混雑表示（`/congestion/:area`）へ遷移する。

公開先は GitHub Pages で、URLは次のとおりである。

- `https://bamiyanapp.github.io/Mass_Controller_frontend/`

## 開発

Create React App（react-scripts）構成である。

```sh
npm ci
npm start        # 開発サーバー（http://localhost:3000）
CI=true npm test # テストを1回だけ実行する
npm run build    # 本番ビルド（build/ へ出力し、404.html も作る）
```

## 構成

- `src/Home.js`: エリア選択画面（食堂・大浴場・コミュニティスペース）
- `src/Congestion.js`: エリアごとの混雑表示
- `src/App.js`: ルーティング（`/` と `/congestion/:area`）。GitHub Pages の
  サブパス配信のため、`basename` は `/Mass_Controller_frontend` に固定している

## デプロイ

`main` への push で GitHub Pages へ公開される（`.github/workflows/deploy.yml`）。
