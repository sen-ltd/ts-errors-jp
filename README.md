# TS Errors JP — TypeScript エラーコード解説

[![Demo](https://img.shields.io/badge/demo-sen.ltd%2Fportfolio%2Fts--errors--jp-7cc4ff)](https://sen.ltd/portfolio/ts-errors-jp/)

TypeScript コンパイラエラー **35 以上**を日本語・英語の解説付きで検索できる静的 Web ツール。
原因・エラーになるコード例・修正例・関連フラグ付き。

**Live demo**: https://sen.ltd/portfolio/ts-errors-jp/

![Screenshot](./assets/screenshot.png)

## 特徴

- **検索**: エラーコード (TS2322)・英語キーワード・日本語キーワードで検索
- **カテゴリ絞り込み**: 型エラー / Strict モード / 未定義・未解決 / モジュール / その他
- **日英両対応**: UI・解説・原因・タイトルすべて切り替え可能
- **詳細パネル**: 原因一覧・エラーサンプルコード・修正例・関連コンパイラフラグ
- **ダーク / ライトテーマ**: ローカルストレージで記憶
- ゼロ依存、ビルド不要

## カバーしているエラー（一部）

| コード | 内容 |
|--------|------|
| TS2322 | 型を代入できない |
| TS2345 | 引数の型が一致しない |
| TS7006 | パラメーターが暗黙的に any |
| TS2307 | モジュールが見つからない |
| TS2531 | null の可能性がある |
| TS2532 | undefined の可能性がある |
| TS2564 | クラスプロパティが未初期化 |
| TS6133 | 宣言されているが未使用 |
| … 35+ 以上 | |

## ローカル起動

```sh
npm run serve
# → http://localhost:8080
```

## テスト

```sh
npm test
```

`node --test` で 40+ テストケースを実行。

## ライセンス

MIT. See [LICENSE](./LICENSE).

---

Part of the [SEN portfolio series](https://sen.ltd/portfolio/).

<!-- sen-publish:links -->
## Links

- 🌐 Demo: https://sen.ltd/portfolio/ts-errors-jp/
- 📝 dev.to: https://dev.to/sendotltd/a-typescript-error-code-reference-explained-in-japanese-35-common-errors-4p9p
<!-- /sen-publish:links -->
