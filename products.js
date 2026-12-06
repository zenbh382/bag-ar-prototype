/* ===== 商品データ（一覧ページと商品ページで共通） =====
   商品を追加するときは、この配列に1件足して models/ に GLB を、thumbs/ にサムネイルを置きます。

   id       : URL に使う英数字（product.html?id=xxx）
   group    : 同じ型の色違いは同じ group にすると、商品ページで色を切り替えられる
   category : 一覧の絞り込みに使う（CATEGORIES のキー）
   size     : 本体の cm。extra は持ち手やストラップなどの補足
   camera   : （任意）3D表示の初期アングル。寝かせて置く小物は上から見下ろす角度にする
   notes    : 傷・スレの位置。position / normal はモデル上の座標（m）
              （商品ページを ?pick 付きで開き、モデルをクリックするとコンソールに出る）
   ※ブランド名・商品・価格はすべて架空のサンプルです。 */

const CATEGORIES = {
  hand: "ハンドバッグ",
  tote: "トートバッグ",
  shoulder: "ショルダーバッグ",
  mini: "ミニバッグ",
  boston: "ボストンバッグ",
  wallet: "財布・小物",
  accessory: "アクセサリー",
};

/* 商品ページの「ARで確かめる」手順の3番目（カテゴリで変える。無ければ bag を使う） */
const AR_HINTS = {
  bag: "鏡の前で、自分の隣に置いて大きさを比べる",
  wallet: "手持ちの財布やバッグの横に置いて、入るかどうかを比べる",
  accessory: "手首や手のひらの近くに置いて、大きさを比べる",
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
  {
    id: "walletlong-black", group: "walletlong", category: "wallet",
    brand: "SAMPLE BRAND", name: "ラウンドファスナー 長財布",
    price: 52000, rank: "AB", color: "ブラック", swatch: "#1f1f21", arrived: "2026-12-06",
    size: { w: 19, h: 10, d: 2.5, extra: "カード12枚・小銭入れ付き" },
    notes: [
      { position: "0.09 0.005 0.012", normal: "0.6 -0.5 0.6", text: "角に小さなスレ" },
    ],
  },
  {
    id: "walletcompact-pink", group: "walletcompact", category: "wallet",
    brand: "SAMPLE ATELIER", name: "二つ折り コンパクト財布",
    price: 38000, rank: "A", color: "ピンク", swatch: "#db8f9e", arrived: "2026-12-02",
    size: { w: 11, h: 9, d: 3, extra: "ミニバッグにも入るサイズ" },
    notes: [
      { position: "-0.04 0.06 0.021", normal: "0 0 1", text: "フラップの縁にわずかな色あせ" },
    ],
  },
  {
    id: "cardcase-navy", group: "cardcase", category: "wallet",
    brand: "SAMPLE MAISON", name: "レザー カードケース",
    price: 21000, rank: "S", color: "ネイビー", swatch: "#212b52", arrived: "2026-11-30",
    size: { w: 11, h: 7.5, d: 1, extra: "名刺・カード 約15枚" },
    notes: [],
  },
  {
    id: "bangle-gold", group: "bangle", category: "accessory",
    brand: "SAMPLE ATELIER", name: "オーバル バングル",
    price: 64000, rank: "A", color: "ゴールド", swatch: "#d9bb7a", arrived: "2026-12-04",
    size: { w: 7, h: 0.8, d: 6, extra: "内周 約17cm" },
    camera: "25deg 50deg 125%",
    notes: [
      { position: "0.031 0.008 0", normal: "0 1 0", text: "表面に微細な小傷" },
    ],
  },
  {
    id: "necklace-silver", group: "necklace", category: "accessory",
    brand: "SAMPLE BRAND", name: "ストーン ペンダントネックレス",
    price: 46000, rank: "AB", color: "シルバー", swatch: "#c9c9cc", arrived: "2026-11-27",
    size: { w: 14, h: 1.6, d: 13, extra: "チェーン長さ 約40cm／トップ 約1.6cm" },
    chain: 40, // カメラ試着で首からの垂れ具合に使う（cm）
    camera: "15deg 30deg 140%",
    notes: [],
  },
  {
    id: "ring-gold", group: "ring", category: "accessory",
    brand: "SAMPLE MAISON", name: "ストーン リング",
    price: 33000, rank: "A", color: "ゴールド", swatch: "#d9bb7a", arrived: "2026-11-22",
    size: { w: 2.2, h: 2.8, d: 0.7, extra: "13号（内径 約17mm）" },
    notes: [
      { position: "-0.011 0.011 0", normal: "-1 0 0", text: "側面に微細な小傷" },
    ],
  },
];

/* カメラ試着（tryon.html）の対応。カテゴリ（または group）ごとに選べる持ち方。先頭が初期値。
   shoulder: 肩にかける / arm: 腕にかける / hand: 手に提げる / palm: 手に持つ（財布など）
   wrist: 手首に着ける / neck: 首に着ける / finger: 指に着ける */
const TRYON_MODES = {
  hand: ["arm", "hand"],
  mini: ["hand", "arm"],
  boston: ["hand"],
  tote: ["shoulder", "hand"],
  shoulder: ["shoulder"],
  wallet: ["palm"],
  bangle: ["wrist"],   // ここから下は group 指定
  necklace: ["neck"],
  ring: ["finger"],
};
const TRYON_LABELS = { shoulder: "肩にかける", arm: "腕にかける", hand: "手に提げる", palm: "手に持つ", wrist: "手首に着ける", neck: "首に着ける", finger: "指に着ける" };
const tryonModes = (p) => TRYON_MODES[p.group] || TRYON_MODES[p.category] || null;

const yen = (n) => `¥${n.toLocaleString()}`;
