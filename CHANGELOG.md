# CHANGELOG

## 2026-12-31 - report-form-3

### Changed

- 報告フォームのリンクを登録した端末で、報告済みの月は「◯月は報告済みです」と表示し、備考欄とフォームのボタンを隠すように変更。「再度報告する際はこちら」を押すと表示される。保存データの変更はなし。
- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261231-2` に同期。

## 2026-12-31 - report-form-2

### Added

- 報告フォームの設定で目印（`{month}` など）のないリンクを保存したとき、数字や名前が自動で入らないことを知らせる表示を追加。リンクの保存自体はできる。保存データの変更はなし。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261231-1` に同期。

## 2026-12-30 - report-form-1

### Added

- 設定画面に「報告フォーム（任意）」を追加。奉仕報告用のGoogleフォームのリンク、お名前、立場、グループ名を登録・変更・取り消しできる。
- リンクを登録した端末の集計画面に「報告フォームを開く」ボタンと備考欄を追加。対象月の数字が入った状態でフォームが開く。送信は本人が行う。
- `tests/report-form.test.js` を追加（`node --test` で実行、依存追加なし）。

### Data

- `vt_report_form_url` と `vt_report_profile` を追加。どちらもJSONバックアップの対象外。既存キーは変更なし。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261230-reportform1` に同期。

## 2026-10-19 - motion-1

### Added

- 状態の変化と操作の結果を伝える、短く控えめな動きを追加（表示だけの変更。保存データ・localStorageのキーは変更なし）。
  - タブ切り替え時に、表示する画面を薄く浮かび上がらせる。
  - 履歴・集計の月送りで、次の月は右から、前の月は左から入れ替える。
  - 手動入力とタイマーの切り替え、中断時間カード・記録編集カードの表示、開始／終了時刻の修正欄の表示、中断時間の行追加で、出てきた部分だけを短く動かす。
  - 「記録を確定する」のあと、今月の合計時間の数字を一度だけ小さく弾ませる。
  - トーストを少し下から浮かび上がらせる。
- 端末の「視差効果を減らす」（prefers-reduced-motion）設定では、追加した動きと既存の遷移を止める。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261019-motion1` に同期。

## 2026-10-17 - end-preview-2

### Added

- 「記録を確定する」ボタンの上に「記録予定: ○時間○分（中断 ○分を差引）」を表示。終了時刻の入力・中断時間の入力に合わせて即時更新され、確定前に記録される時間が分かる。

### Changed

- 終了時刻を入力したまま「反映」を押さずに確定しようとした場合、未反映のまま記録されないようトーストで案内して確定を止めるように変更（記録予定には「※終了時刻は未反映」と表示）。
- 実働時間の計算を `calcSessionMinutes()` に共通化し、確定時と記録予定表示で同じ計算を使うように変更。
- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261017-endpreview2` に同期。

## 2026-10-17 - end-preview

### Changed

- タイマー終了後に「終了時刻を修正」の時刻を変えると、反映ボタンを押す前からタイマー表示（経過時間）がその終了時刻での時間に連動するように変更。
- 終了後のタイマー表示を、記録される値と同じ分単位（開始・終了のHH:MM差）で表示するように変更。
- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20261017-endpreview` に同期。

## 2026-08-23 - visit-count-2

### Changed

- 「訪問件数」の表記を「再訪問件数」に変更（画面表示・トースト文言・ドキュメント）。内部の`visitCount`/`vt_visit_count_enabled`キー名は変更していない。
- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260823-visitcount2` に同期。

## 2026-08-23 - visit-count-1

### Added

- 奉仕記録の確定時・編集時に、時間とは別に「再訪問件数」を任意で入力できる項目を追加（`session.visitCount`）。
- 設定画面に「表示設定」セクションを追加し、この件数入力欄をオン・オフできるトグルを追加。既定値はオフ。`vt_visit_count_enabled` に保存（バックアップ対象外。既存の `vt_main_carryover_enabled` と同じ扱い）。
- 履歴一覧で、表示設定がオンかつ件数が入力されている記録に件数バッジを表示。オフにしても記録データ自体は保持され、再度オンにすれば表示される。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260823-visitcount1` に同期。

## 2026-08-09 - report-undo-1

### Added

- 集計画面で「報告済みにする」を誤って押した場合に取り消せる「報告済みを取り消す」ボタンを追加。報告済みのときのみ表示され、押すと確認ダイアログを経て未報告へ戻せる。
- 分数繰越が有効な場合、報告済みへの変更時に翌月へ繰り越した端数分を、取り消し時にも一緒に取り消すよう対応。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260809-1` に同期。

## 2026-07-26 - no-startup-log-1

### Removed

- 起動時間の実測ログ表示機能を削除。設定画面の「起動時間（直近）」項目、`recordStartupPerf` / `loadStartupPerf`、起動完了時の計測呼び出しを撤去。不要と判断したため。
- `vt_startup_perf` への書き込みは停止。既存端末に残っている可能性のある `vt_startup_perf` キー自体は無害な診断データのため、能動的な削除は行わない（削除しない、というルールに従う）。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260726-3` に同期。

## 2026-07-26 - update-banner-1

### Added

- 新しいバージョンがバックグラウンドで取得・適用された際に「新しいバージョンがあります」バナーを表示する機能を追加。「今すぐ更新」でその場でページを再読み込みして反映、「あとで」で非表示にできる。
- 検出方法は `navigator.serviceWorker` の `controllerchange` イベント。初回インストール時（まだ制御中のService Workerが存在しない状態からの初回制御開始）はバナーを出さないよう、ページ読み込み開始時点で既にService Workerに制御されていたかどうかを `vtHadControllerAtLoad` で判定してから表示する。

### Changed

- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260726-2` に同期。

## 2026-07-26 - bundle-1

### Added

- 起動時間を計測して端末内に直近5回分を記録する仕組み（`vt_startup_perf`）を追加。設定画面の「アプリ情報」に直近値と平均値を表示する。実機で体感を数値で確認できるようにするための診断用ログで、記録データではないためバックアップ対象には含めない。

### Changed

- `css/style.css` と `js/storage.js` / `js/time.js` / `js/ui.js` / `js/app.js` / `js/app-version.js` / `js/carryover-update.js` を、`index.html` へのインラインCSSと単一の `js/app.js` へ統合。読み込みリクエスト数を7（HTML+CSS+JS5本）から2（HTML+JS1本）へ削減し、Service Worker経由の起動時に発生していたキャッシュ照合の往復回数を減らした。
- 各ファイルの役割分担はそのまま維持し、統合後の `js/app.js` 内にセクション区切りコメントを残した。
- `index.html` のJSバージョンクエリ、`js/app.js` 内の `APP_VERSION` / `VT_APP_BUILD` / `VT_APP_VERSION_LABEL`、`sw.js` の `CACHE_VERSION` / `APP_SHELL` を `20260726-1` に同期。

### Removed

- `css/style.css`、`js/storage.js`、`js/time.js`、`js/ui.js`、`js/app-version.js`、`js/carryover-update.js` を単体ファイルとしては削除（内容は `index.html` / `js/app.js` へ統合済み）。

### Note

- 起動速度そのものについては、iOSのWKWebView・Service Workerのコールドスタートというアプリコード側では削減できないOS側のオーバーヘッドが体感速度の主要因になっている可能性がある。今回追加した起動時間ログで、統合前後・実機での体感差を数値で確認できるようにした。

## 2026-07-15 - fast-start-1

### Added

- HTML・CSS・JavaScript・manifest・アプリアイコンを端末内へ保存するアプリシェルキャッシュを追加。
- 初回読み込み中にアプリアイコンとアプリ名を表示する起動画面を追加。
- キャッシュ済みアプリシェルによるオフライン起動を追加。

### Changed

- Service Workerを毎回ネットワーク取得する方式から、キャッシュ済みファイルを優先する方式へ変更。
- 画面遷移時はキャッシュ済みHTMLを即時表示し、最新版をバックグラウンドで取得する方式へ変更。
- アプリバージョンとCSS・JavaScriptのクエリを `2026.07.15.fast-start-1` / `20260715-1` へ更新。
- Service Worker有効化時は、現在使用中のキャッシュを残して旧バージョンだけを削除する方式へ変更。
- 更新時に削除するキャッシュとService Worker登録を、このアプリの範囲だけに限定。

### Fixed

- 起動のたびに全ファイルをネットワークから再取得し、通信状態によって約5秒の白画面が発生し得る問題を修正。
- JavaScriptとCSSの読み込み前に白一色が表示される問題を、インライン起動画面で改善。
- 同じGitHub Pagesドメイン上の別PWAのキャッシュやService Worker登録へ影響し得る更新処理を修正。
- 更新前安全バックアップに失敗した場合、更新処理を中止するよう修正。

### Removed

- 全GETリクエストへ `cache: 'no-store'` を指定するキャッシュ禁止処理を削除。

## 2026-07-09 - performance-1

### Added

- 起動高速化のため、月別・年度別の集計結果をメモリ上で再利用する `sessionStatsCache` を追加。
- 記録データの互換補完済み状態を保存する `vt_sessions_normalized_version` を追加。
- 起動後の遅延処理 `initDeferredStartupTasks()` を追加。
- 更新前安全バックアップの保存日時キーを追加。

### Changed

- 起動時に毎回全記録を補完走査し続けないよう、`loadSessions()` の処理を調整。
- 月別・年度別集計で毎回 `state.sessions.filter()` を繰り返さないよう変更。
- 目標達成判定と奉仕報告通知を初期描画後に遅延実行するよう変更。
- `index.html` のCSS/JSバージョンクエリを `20260709-1` に更新。
- `README.md` に起動高速化と追加保存キーの説明を追記。

### Fixed

- 記録件数が増えた場合に、起動時・集計時の処理負荷が増えやすい構造を改善。
- 最新版読み込み時、更新前安全バックアップの作成失敗に気づけない問題を改善。

### Removed

- なし。
