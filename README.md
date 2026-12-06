# 中古ブランドバッグ AR試着 プロトタイプ

スマホで「ARで実物大を見る」を押すと、バッグが実寸大で床や机に置けるWebページです。
アプリのインストールは不要で、iPhone（AR Quick Look）と Android（Scene Viewer）の両方で動きます。

## フォルダ構成

```
index.html                 商品ページ（商品データは PRODUCTS に書いてある）
models/sample-bag-*.glb    サンプルの3Dモデル（実寸 W30×H22×D12cm）
vendor/                    model-viewer 4.0.0 と QRコード生成ライブラリ（同梱）
```

## 機能

- 3Dビュー（ドラッグで回転、ピンチで拡大）
- 「ARで実物大を見る」ボタン（`ar-scale="fixed"` なので、ARでは拡大縮小せず実寸のまま）
- 寸法線の表示（幅・高さ・奥行）
- 傷・スレの位置をモデル上に番号付きで表示（中古品向け）
- カラーや個体の切り替え
- PCで開いたときは、スマホで読み取るためのQRコードを表示

## 自分の商品に差し替える

1. バッグをスキャンして **GLB 形式**で書き出す
   - iPhone：Reality Composer（Object Capture）や Polycam、KIRI Engine など
   - 書き出したら **メートル単位・底面中央が原点**になっているか確認する（実寸ARのため）
   - ファイルサイズの目安は 5MB 以下（大きいと読み込みが遅い）
2. `models/` に置き、`index.html` の `PRODUCTS` の `model` と各項目を書き換える
3. 傷の位置を調べる：URL の末尾に `?pick` を付けて開き、モデルの傷の位置をクリックすると、
   ブラウザのコンソールに `position` と `normal` が表示される。それを `notes` に貼る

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

PCで http://localhost:8000 を開くと3D表示を確認できます（ARはスマホで、HTTPSで公開してから試す）。

## メモ

- iPhone では GLB から USDZ が自動で変換されます。見た目にこだわるなら、USDZ を別に用意して
  `<model-viewer>` に `ios-src="models/xxx.usdz"` を追加してください。
- サンプルのブランド名・商品・価格はすべて架空です。実在ブランドのロゴを、公式と誤解される形で
  使わないよう注意してください。
