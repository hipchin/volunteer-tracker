# 奉仕時間記録 (Volunteer Tracker)

スマートフォン向けのPWA（Progressive Web App）として動作する、奉仕時間記録アプリです。

GitHub Pages上で動作し、サーバーを使用せず、端末内（localStorage）にデータを保存します。

---

# 主な機能

- 奉仕時間のタイマー計測
- 手動入力
- 開始・終了時刻の修正
- 中断時間の差し引き
- 野外奉仕 / その他の奉仕の分類
- 月別履歴
- 記録の編集・削除
- 月次集計
- 年度集計（9月〜翌8月）
- レッスン件数記録
- 再訪問件数の記録（時間とは別入力、設定画面で表示オン・オフ切替）
- 奉仕報告フォーム（Googleフォーム）を数字入りで開く（任意設定）
- 月次目標
- 年次目標
- JSONバックアップ
- JSON復元
- 起動時の集計キャッシュ最適化
- 端末内のアプリ本体キャッシュによる高速起動
- 初回読み込み中の起動画面表示
- オフライン起動対応
- バックグラウンドで新しいバージョンを検知した際の更新バナー表示
- PWA対応
- ホーム画面追加対応（iPhone / Android）

---

# 技術構成

|項目|内容|
|----|----|
|Frontend|HTML / CSS / JavaScript|
|Backend|なし|
|Hosting|GitHub Pages|
|Database|localStorage|
|PWA|対応|
|Framework|未使用（Vanilla JavaScript）|

---

# ディレクトリ構成

```text
index.html    (CSSはインライン化済み)
manifest.json
sw.js

js/
    app.js    (storage / time / ui / app / app-version / carryover-updateを統合)

PROJECT_CONTEXT.md
README.md
CHANGELOG.md
TODO.md
```

---

# データ保存

データはブラウザの localStorage に保存されます。

サーバーには一切保存されません。

バックアップはJSON形式で保存・復元できます。

既存の奉仕記録本体である `vt_sessions` のキー名は変更しません。

起動高速化のため、記録データの補完完了状態を `vt_sessions_normalized_version` に保存します。これは既存記録を削除・移動するものではありません。

HTML・CSS・JavaScript・アイコンはService Workerのアプリシェルキャッシュへ保存され、2回目以降は端末内のファイルから起動します。起動後はHTMLの更新確認をバックグラウンドで行います。

設定画面の「最新版を読み込む」は、安全バックアップを作成してからアプリキャッシュとService Workerを解除し、GitHub Pages上の最新版を再取得します。

---

# 対応環境

- iPhone Safari
- iPhone ホーム画面追加
- Android Chrome
- PC Chrome
- PC Edge

---

# 開発方針

- スマホファースト
- iPhone Safariを最優先
- PWAとして快適に動作することを重視
- サーバーレス構成を維持
- localStorage互換性を維持
- 既存ユーザーデータを破壊しない
- 起動速度改善では、既存データ形式の変更よりもアプリシェルキャッシュ、読み込み、集計、描画の負荷軽減を優先する

---

# 開発者向け

設計情報は以下を参照してください。

PROJECT_CONTEXT.md

このファイルには

- システム構成
- データ構造
- localStorage仕様
- PWA仕様
- 起動高速化仕様
- 修正時の注意事項

をまとめています。

コード修正前に必ず確認してください。

---

# ライセンス

Private Repository
