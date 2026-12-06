# 中古ブランドバッグ AR試着 プロトタイプ

スマホで「ARで実物大を見る」を押すと、バッグが実寸大で床や机に置けるWebページです。
アプリのインストールは不要で、iPhone（AR Quick Look）と Android（Scene Viewer）の両方で動きます。

## ページ構成

- `index.html` … 商品一覧（カテゴリで絞り込み、新着順・価格順の並べ替え）
- `product.html?id=商品ID` … 商品ページ（3D表示・AR・寸法線・傷の位置・色違いの切り替え）

## フォルダ構成

```
index.html      商品一覧ページ
product.html    商品ページ
products.js     商品データ（両方のページが読む）
style.css       共通のデザイン
models/         3Dモデル（商品ID.glb）
thumbs/         一覧用のサムネイル（商品ID.png）
vendor/         model-viewer 4.0.0 と QRコード生成ライブラリ（同梱）
```

## 機能

- 一覧：バッグ・財布・アクセサリーのカテゴリ別の件数、NEW バッジ（入荷日が新しい3件）、絞り込み・並べ替えの状態をURLに保存
- 商品ページ：
  - 3Dビュー（ドラッグで回転、ピンチで拡大）
  - 「ARで実物大を見る」（`ar-scale="fixed"` なので実寸のまま表示）
  - 寸法線（幅・高さ・奥行）と、傷・スレの位置を番号付きで表示
  - 同じ型の色違いへの切り替え、ほかの商品へのリンク
  - PCで開いたときは、スマホ用のQRコードを表示

## 商品を追加する

1. バッグをスキャンして **GLB 形式**で書き出す
   - iPhone：Reality Composer（Object Capture）や Polycam、KIRI Engine など
   - **メートル単位・底面中央が原点**にする（実寸ARのため）。ファイルサイズの目安は 5MB 以下
2. `models/商品ID.glb` として置く
3. 一覧用のサムネイル（正方形の画像）を `thumbs/商品ID.png` として置く
4. `products.js` の `PRODUCTS` に1件追加する（書き方はファイル冒頭の説明を参照）
   - 色違いは `group` を同じにすると、商品ページで切り替えボタンが出る
5. 傷の位置は、`product.html?id=商品ID&pick` を開いてモデルをクリックすると、
   ブラウザのコンソールに `position` と `normal` が出るので、それを `notes` に貼る

## 公開する（無料）

ARを動かすには **HTTPS** が必要です。どちらも無料です。

- **GitHub Pages**：リポジトリにフォルダごと置き、Settings → Pages で公開
- **Cloudflare Pages / Netlify**：フォルダをドラッグ＆ドロップで公開

公開したURLをスマホで開いて、ARボタンを試してください。

## 手元で確認する

```
cd bag-ar-prototype
python3 -m http.server 8000
```

PCで http://localhost:8000 を開くと一覧と3D表示を確認できます（ARはスマホで、HTTPSで公開してから試す）。

## メモ

- iPhone では GLB から USDZ が自動で変換されます。見た目にこだわるなら、USDZ を別に用意して
  `<model-viewer>` に `ios-src="models/xxx.usdz"` を追加してください。
- サンプルのブランド名・商品・価格はすべて架空です。実在ブランドのロゴを、公式と誤解される形で
  使わないよう注意してください。
