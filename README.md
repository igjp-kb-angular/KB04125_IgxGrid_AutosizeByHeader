# igxGrid: ヘッダーコンテンツに合わせて列幅をリサイズする

IgxGrid の列幅を、ヘッダーの内容だけに合わせて調整するサンプルです。
`IgxColumnComponent` の `autosize()` メソッドは、引数 `byHeader` に `true` を渡すと、セルの内容を無視して、ヘッダーの内容だけに合わせて列幅を調整します。
このサンプルでは、ビューの初期化後に、すべての列の `autosize(true)` を呼び出しています。

詳しい解説は、KB 記事「[igxGrid: ヘッダーコンテンツに合わせて列幅をリサイズする](https://kb.jp.infragistics.com/?p=4125)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `ngAfterViewInit` で、グリッドの `columnList` のすべての列に対して `autosize(true)` を呼んでいます。
- [src/app/home/home.html](src/app/home/home.html): 6 つの列を持つ IgxGrid です。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
