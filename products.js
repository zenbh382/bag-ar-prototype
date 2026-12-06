/* ===== 商品データ（一覧ページと商品ページで共通） =====
   商品を追加するときは、この配列に1件足して models/ に GLB を、thumbs/ にサムネイルを置きます。

   id       : URL に使う英数字（product.html?id=xxx）
   group    : 同じ型の色違いは同じ group にすると、商品ページで色を切り替えられる
   category : 一覧の絞り込みに使う（CATEGORIES のキー）
   size     : 本体の cm。extra は持ち手やストラップなどの補足
   notes    : 傷・スレの位置。position / normal はモデル上の座標（m）
              （商品ページを ?pick 付きで開き、モデルをクリックするとコンソールに出る）
   ※ブランド名・商品・価格はすべて架空のサンプルです。 */

const CATEGORIES = {
  hand: "ハンドバッグ",
  tote: "トートバッグ",
  shoulder: "ショルダーバッグ",
  mini: "ミニバッグ",
  boston: "ボストンバッグ",
};

const RANKS = {
  S: "未使用に近い",
  A: "目立った傷や汚れなし",
  AB: "使用感少なめ。目立つダメージなし",
  B: "使用感あり。小さな傷・スレあり",
};

const PRODUCTS = [
  {
    id: "hand-brown", group: "hand", category: "hand",
    brand: "SAMPLE BRAND", name: "レザー ハンドバッグ",
    price: 128000, rank: "AB", color: "ブラウン", swatch: "#5c3320", arrived: "2026-12-01",
    size: { w: 30, h: 22, d: 12, extra: "持ち手の高さ 約10cm" },
    notes: [
      { position: "-0.14 0.012 0.05", normal: "-0.7 -0.3 0.6", text: "底角に小さなスレ" },
      { position: "-0.07 0.15 0.067", normal: "0 0 1", text: "フラップに薄い擦れ" },
      { position: "0 0.317 0", normal: "0 1 0", text: "持ち手にわずかな黒ずみ" },
    ],
  },
  {
    id: "hand-black", group: "hand", category: "hand",
    brand: "SAMPLE BRAND", name: "レザー ハンドバッグ",
    price: 142000, rank: "A", color: "ブラック", swatch: "#111111", arrived: "2026-12-03",
    size: { w: 30, h: 22, d: 12, extra: "持ち手の高さ 約10cm" },
    notes: [
      { position: "0 0.135 0.07", normal: "0 0 1", text: "金具に微細な小傷" },
    ],
  },
  {
    id: "tote-beige", group: "tote", category: "tote",
    brand: "SAMPLE MAISON", name: "キャンバス×レザー トートバッグ",
    price: 89000, rank: "B", color: "ベージュ", swatch: "#b8946b", arrived: "2026-11-20",
    size: { w: 40, h: 30, d: 14, extra: "持ち手の高さ 約14cm／A4が入ります" },
    notes: [
      { position: "-0.17 0.02 0.07", normal: "-0.5 -0.3 0.8", text: "底角にスレ" },
      { position: "0.05 0.2 0.071", normal: "0 0 1", text: "前面に小さなシミ" },
    ],
  },
  {
    id: "tote-navy", group: "tote", category: "tote",
    brand: "SAMPLE MAISON", name: "キャンバス×レザー トートバッグ",
    price: 98000, rank: "A", color: "ネイビー", swatch: "#1b2440", arrived: "2026-12-04",
    size: { w: 40, h: 30, d: 14, extra: "持ち手の高さ 約14cm／A4が入ります" },
    notes: [],
  },
  {
    id: "shoulder-black", group: "shoulder", category: "shoulder",
    brand: "SAMPLE ATELIER", name: "チェーン風 ショルダーバッグ",
    price: 156000, rank: "A", color: "ブラック", swatch: "#111111", arrived: "2026-11-28",
    size: { w: 24, h: 16, d: 7, extra: "ストラップの長さ 約100cm（肩掛け）" },
    notes: [
      { position: "0 0.045 0.044", normal: "0 0 1", text: "金具まわりに微細な小傷" },
    ],
  },
  {
    id: "shoulder-red", group: "shoulder", category: "shoulder",
    brand: "SAMPLE ATELIER", name: "チェーン風 ショルダーバッグ",
    price: 168000, rank: "S", color: "レッド", swatch: "#8a1014", arrived: "2026-12-05",
    size: { w: 24, h: 16, d: 7, extra: "ストラップの長さ 約100cm（肩掛け）" },
    notes: [],
  },
  {
    id: "mini-white", group: "mini", category: "mini",
    brand: "SAMPLE BRAND", name: "ミニ バニティバッグ",
    price: 74000, rank: "AB", color: "ホワイト", swatch: "#e4e0d8", arrived: "2026-11-25",
    size: { w: 18, h: 13, d: 9, extra: "持ち手の高さ 約6cm" },
    notes: [
      { position: "0.085 0.12 0.04", normal: "0.6 0.4 0.6", text: "上部の角にわずかな黒ずみ" },
    ],
  },
  {
    id: "boston-brown", group: "boston", category: "boston",
    brand: "SAMPLE MAISON", name: "レザー ボストンバッグ",
    price: 198000, rank: "B", color: "ブラウン", swatch: "#5c3320", arrived: "2026-11-15",
    size: { w: 40, h: 24, d: 20, extra: "持ち手の高さ 約9cm／1〜2泊向け" },
    notes: [
      { position: "-0.18 0.03 0.08", normal: "-0.6 -0.2 0.7", text: "底角にスレ" },
      { position: "0.1 0.16 0.095", normal: "0 0.3 1", text: "前面に小さな擦り傷" },
    ],
  },
];

const yen = (n) => `¥${n.toLocaleString()}`;
