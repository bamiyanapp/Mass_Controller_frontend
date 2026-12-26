# Create React App での開始

このプロジェクトは、[Create React App](https://github.com/facebook/create-react-app) でブートストラップされました。

## 利用可能なスクリプト

プロジェクトディレクトリで、以下のコマンドを実行できます。

### `npm install`

### `npm start`

開発モードでアプリを実行します。\
ブラウザで [http://localhost:3000](http://localhost:3000) を開いて表示します。

変更を加えるとページがリロードされます。\
コンソールにリンティングエラーも表示される場合があります。

### `npm test`

インタラクティブなウォッチモードでテストランナーを起動します。\
詳細については、[テストの実行](https://facebook.github.io/create-react-app/docs/running-tests) のセクションを参照してください。

### `npm run build`

本番環境向けにアプリを `build` フォルダにビルドします。\
本番モードで React を正しくバンドルし、最高のパフォーマンスのためにビルドを最適化します。

ビルドは最小化され、ファイル名にはハッシュが含まれます。\
アプリはデプロイの準備ができています！

詳細については、[デプロイ](https://facebook.github.io/create-react-app/docs/deployment) のセクションを参照してください。

### `npm run eject`

## デプロイ

* このプロジェクトはGithub pagesによりホストされています
* [リンク](https://bamiyanapp.github.io/Mass_Controller_frontend/)

**注意: これは一方通行の操作です。`eject` すると、元に戻せません！**

ビルドツールと構成の選択に満足できない場合は、いつでも `eject` できます。このコマンドは、プロジェクトから単一のビルド依存関係を削除します。

代わりに、すべての構成ファイルと推移的な依存関係 (webpack、Babel、ESLint など) をプロジェクトにコピーして、完全に制御できるようにします。`eject` を除くすべてのコマンドは引き続き機能しますが、コピーされたスクリプトを指すため、微調整できます。この時点で、あなたは自分自身で対応することになります。

`eject` を使用する必要はありません。厳選された機能セットは、小規模および中規模のデプロイに適しており、この機能を使用する必要があると感じるべきではありません。ただし、準備ができたときにカスタマイズできない場合は、このツールが役に立たないことを理解しています。

## esLint

* GitHub ActionsのesLintによるチェックで失敗することが多い
* ローカルで事前にESLintを実行してエラーを防ぐ手順は以下の通り

`npm install eslint --save-dev`

`npx eslint . --ext .js,.jsx,.ts,.tsx`

## さらに詳しく

[Create React App ドキュメント](https://facebook.github.io/create-react-app/docs/getting-started) で詳細を確認できます。

React について学ぶには、[React ドキュメント](https://reactjs.org/) を確認してください。

### コード分割

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### バンドルサイズの分析

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### プログレッシブウェブアプリの作成

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### 詳細設定

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### デプロイ

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` が最小化に失敗する

このセクションは、こちらに移動しました: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## インセプションデッキ（案）

目的・範囲・前提を10の問いで短くまとめる。各項目は既存情報から書いた案であり、本人の確認を取ってから確定する。確認が取れるまでマージしない。

1. **我われはなぜここにいるのか**: 混雑の様子が分かれば、行く時刻を選びやすくなるため（案）
2. **エレベーターピッチ**: 食堂・大浴場等の混雑状況を表示するWebアプリ。今の混み具合を一目で確かめられる（案）
3. **パッケージデザイン**: スマホで開いてすぐ使えること。説明を読まなくても始められること（案）
4. **やらないことリスト**: 目的から外れた機能の追加。運用の手間が増える仕組み（案）
5. **ご近所さんを探せ**: 利用者と、開発・運用を支える共通基盤（dev-standards）（案）
6. **解決案を描く**: 混雑記録のAPIとWebSocketの知らせを受けて、画面を最新に保つ（案）
7. **夜も眠れなくなる問題**: 本番で動かないこと。利用者のデータや記録が消えること（案）
8. **期間を見極める**: 小さく出して本番で確かめ、必要な分だけ足していく（案）
9. **トレードオフスライダー**: 機能の多さより、壊れにくさと分かりやすさを優先する（案）
10. **何がどれだけ必要か**: 開発と本番確認の時間。外部サービスの利用枠（案）
