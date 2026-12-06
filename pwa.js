/* ホーム画面への追加（アプリ化）。全ページで読み込む。 */
(() => {
  if ("serviceWorker" in navigator) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (standalone) return;

  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) ||
              (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferred = null;

  function button() {
    const header = document.querySelector("header.site");
    if (!header || header.querySelector(".install")) return null;
    const b = document.createElement("button");
    b.className = "install";
    b.type = "button";
    b.textContent = "＋ アプリ追加";
    b.title = "ホーム画面に追加して、アプリのように使う";
    const back = header.querySelector(".back");
    back ? header.insertBefore(b, back) : header.append(b);
    return b;
  }

  // Android / PC の Chrome・Edge：ブラウザのインストール画面を出す
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    const b = button();
    if (b) b.onclick = async () => {
      deferred.prompt();
      await deferred.userChoice;
      deferred = null;
      b.remove();
    };
  });
  addEventListener("appinstalled", () => document.querySelector("header.site .install")?.remove());

  // iPhone / iPad：自動のインストール画面が無いので手順を案内する
  if (ios) {
    const show = () => {
      const b = button();
      if (!b) return;
      b.onclick = () => alert("Safari の共有ボタン（□↑）→「ホーム画面に追加」で、アプリのように使えます。");
    };
    document.readyState === "loading" ? addEventListener("DOMContentLoaded", show) : show();
  }
})();
