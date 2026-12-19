# GH-200 Actions Lab

![CI](https://github.com/gh200-practice/actions-lab/actions/workflows/ci.yml/badge.svg) ![CI](https://github.com/gh200-practice/actions-lab/actions/workflows/ci.yml/badge.svg?branch=main) ![CI](https://github.com/gh200-practice/actions-lab/actions/workflows/ci.yml/badge.svg?event=push)

左から既定ブランチ、`branch=main`、`event=push` の CI 結果です。
CI の集計表には教材用の固定値を使います。

## 数値の加算

Node.js で `npm test` を実行すると、加算の結果を確認できます。外部パッケージは不要です。
失敗の読み方を練習するため、履歴には誤った期待値の追加と取り消しが含まれます。
再実行の教材では Windows と Node.js 24 の組み合わせだけに誤った期待値を使います。

## アクション

- `.github/actions/node-test` は npm のテストを一つのステップにまとめます。
- `.github/actions/require-file` はファイルのサイズを返します。
- ルートの Docker アクションはキーワードを含む行数を数えます。公開手順を学ぶための例です。

手動レポートは選んだ入力を表示するだけです。デプロイは行いません。
