# VCT Comment Builder Web版

配信コメントの表示設定をブラウザーで編集し、OBS用の設定JSONを書き出すツールです。

- [Builderを開く](./builder.html)
- [公開プリセットカタログ](https://umetana.github.io/vct-v4-catalog/)

## 対応版

対応する正式版 4.4.0

同期元は正式版リポジトリの `VCT_Comment_Builder`、コミット `2b32fbff9fb8a9b83fd8817140a807afc23ee835` です。

Web版では `index.html` を案内ページとして使用します。Builderは `builder.html` から開きます。OBS向けの起動画面やSDK連携は同期対象に含めません。

公開プリセットはBuilderの「プリセットを選ぶ」から読み込めます。通信できない場合も同梱プリセットを使用できます。見本画像と設定JSONはカタログから取得します。

## 正式版との同期

1. 正式版の確定コミットと版番号を確認します。
2. 前回の同期元との差分を確認し、BuilderのHTML、CSS、JavaScript、必要な共通ライブラリを同期します。案内ページとWeb版固有の設定を保持し、新しい依存ファイルの有無も確認します。
3. このREADMEの対応版と同期元を更新します。
4. `node tests/check.cjs` を実行します。ブラウザーで設定JSONの適用、プレビュー、保存と再読み込み、公開カタログの取得と通信失敗時の同梱プリセットを確認します。
5. 変更をローカルでコミットします。PushとPagesの公開確認は公開時に行います。

## ライセンス

[LICENSE](./LICENSE) と [lib/LICENSE](./lib/LICENSE) を参照してください。
