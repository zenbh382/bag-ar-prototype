/* オフライン対応とアプリ化（PWA）のための Service Worker。
   ページ・商品データ   : ネット優先（更新がすぐ反映される）。圏外ならキャッシュを使う
   3Dモデル・画像・ライブラリ : キャッシュ優先（一度見たものは次から即表示・圏外でも表示）
   ファイル構成を変えたら VERSION を上げると古いキャッシュが消えます。 */
const VERSION = "v1";
const SHELL = `shell-${VERSION}`;
const ASSETS = `assets-${VERSION}`;

const PRECACHE = [
  "./", "index.html", "product.html", "tryon.html", "style.css", "products.js",
  "manifest.webmanifest", "pwa.js", "vendor/model-viewer.min.js", "vendor/qrcode.min.js",
  "icons/icon-192.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== SHELL && k !== ASSETS) await caches.delete(k);
    await self.clients.claim();
  })());
});

const isAsset = (p) => /\/(models|thumbs|vendor|icons)\//.test(p);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;

  if (isAsset(url.pathname)) {
    e.respondWith((async () => {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) (await caches.open(ASSETS)).put(req, res.clone());
      return res;
    })());
    return;
  }

  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok) (await caches.open(SHELL)).put(req, res.clone());
      return res;
    } catch (err) {
      // product.html?id=… のようにクエリ付きでも、ページ本体のキャッシュで開けるようにする
      const hit = await caches.match(req) || await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
