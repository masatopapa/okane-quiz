const CACHE = 'okane-quiz-v4';
// 同じ masatopapa.github.io のほかのゲームと保存場所を共有しているので、消すのは自分の古い版だけ
const PREFIX = 'okane-quiz-';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png', './favicon-48.png', './apple-touch-icon.png', './dao-logo.png'];
// 問題・解説のイラスト（オフラインでも全部出るように、インストール時に先に保存する）。
// 下の2行は merge.py --write が毎回書き換える。手で直さない（絵が変わると IMGS_HASH が変わり、新しい絵を取り直す）
const IMGS = /*__IMGS__*/["D01-01_e.svg","D01-01_q.svg","D01-02_e.svg","D01-02_q.svg","D01-03_e.svg","D01-03_q.svg","D01-04_e.jpg","D01-04_q.svg","D01-05_e.jpg","D01-05_q.svg","D01-06_e.svg","D01-06_q.svg","D01-07_e.svg","D01-07_q.svg","D01-08_e.svg","D01-08_q.jpg","D01-09_e.svg","D01-09_q.svg","D01-10_e.svg","D01-10_q.svg","D01-11_e.svg","D01-11_q.svg","D02-01_e.svg","D02-01_q.svg","D02-02_e.svg","D02-02_q.svg","D02-03_e.jpg","D02-03_q.svg","D02-04_e.jpg","D02-04_q.svg","D02-05_e.jpg","D02-05_q.svg","D02-06_e.svg","D02-06_q.svg","D02-07_e.jpg","D02-07_q.svg","D02-08_e.jpg","D02-08_q.svg","D02-09_e.jpg","D02-09_q.svg","D02-10_e.svg","D02-10_q.svg","D02-11_e.jpg","D02-11_q.svg","D02-12_e.jpg","D02-12_q.svg","D02-13_e.jpg","D02-13_q.svg","D03-01_e.jpg","D03-01_q.svg","D03-02_e.jpg","D03-02_q.svg","D03-03_e.jpg","D03-03_q.jpg","D03-04_e.jpg","D03-04_q.svg","D03-05_e.svg","D03-05_q.svg","D03-06_e.svg","D03-06_q.svg","D03-07_e.svg","D03-07_q.svg","D04-01_e.svg","D04-01_q.svg","D04-02_e.jpg","D04-02_q.svg","D04-03_e.jpg","D04-03_q.svg","D04-04_e.svg","D04-04_q.svg","D04-05_e.jpg","D04-05_q.jpg","D04-06_e.svg","D04-06_q.svg","D04-07_e.svg","D04-07_q.svg","D04-08_e.svg","D04-08_q.svg","D04-09_e.jpg","D04-09_q.svg","D04-10_e.svg","D04-10_q.svg","D04-11_e.svg","D04-11_q.svg","D04-12_e.svg","D04-12_q.svg","D05-01_e.svg","D05-01_q.svg","D05-02_e.svg","D05-02_q.svg","D05-03_e.jpg","D05-03_q.svg","D05-04_e.jpg","D05-04_q.svg","D05-05_e.svg","D05-05_q.svg","D06-01_e.svg","D06-01_q.svg","D06-02_e.jpg","D06-02_q.jpg","D06-03_e.svg","D06-03_q.svg","D06-04_e.jpg","D06-04_q.jpg","D06-05_e.svg","D06-05_q.svg","D06-06_e.svg","D06-06_q.jpg","D06-07_e.svg","D06-07_q.svg","D07-01_e.jpg","D07-01_q.svg","D07-02_e.svg","D07-02_q.svg","D08-01_e.svg","D08-01_q.svg","D08-02_e.svg","D08-02_q.svg","D08-03_e.svg","D08-03_q.svg","D08-04_e.svg","D08-04_q.svg","D08-05_e.svg","D08-05_q.svg","D08-06_e.jpg","D08-06_q.svg","D08-07_e.svg","D08-07_q.svg","D08-08_e.jpg","D08-08_q.jpg","D09-01_e.svg","D09-01_q.svg","D09-02_e.svg","D09-02_q.svg","D09-03_e.jpg","D09-03_q.svg","D09-04_e.svg","D09-04_q.svg","D09-05_e.svg","D09-05_q.svg","D10-01_e.svg","D10-01_q.svg","D10-02_e.svg","D10-02_q.svg","D10-03_e.jpg","D10-03_q.jpg","D10-04_e.svg","D10-04_q.svg","D11-01_e.svg","D11-01_q.svg","D11-02_e.jpg","D11-02_q.svg","D11-03_e.svg","D11-03_q.svg","D11-04_e.jpg","D11-04_q.svg","D12-01_e.jpg","D12-01_q.jpg","D13-01_e.svg","D13-01_q.svg","D13-02_e.jpg","D13-02_q.svg","D13-03_e.svg","D13-03_q.svg","D13-04_e.svg","D13-04_q.svg","D13-05_e.svg","D13-05_q.svg","D13-06_e.svg","D13-06_q.svg","D13-07_e.jpg","D13-07_q.svg","D13-08_e.svg","D13-08_q.svg","D13-09_e.jpg","D13-09_q.svg","D13-10_e.svg","D13-10_q.svg","D13-11_e.svg","D13-11_q.svg","D13-12_e.jpg","D13-12_q.jpg","D13-13_e.svg","D13-13_q.svg","D13-14_e.png","D13-14_q.svg","D13-15_e.jpg","D13-15_q.svg","D13-16_e.svg","D13-16_q.svg","D13-17_e.png","D13-17_q.png","D13-18_e.jpg","D13-18_q.svg","D13-19_e.svg","D13-19_q.svg","D14-01_e.jpg","D14-01_q.svg","D14-02_e.jpg","D14-02_q.jpg","D14-03_e.jpg","D14-03_q.svg","D14-04_e.svg","D14-04_q.svg","D14-05_e.svg","D14-05_q.svg","D14-06_e.svg","D14-06_q.svg","D14-07_e.svg","D14-07_q.svg","D14-08_e.svg","D14-08_q.svg","D14-09_e.svg","D14-09_q.svg","D14-10_e.svg","D14-10_q.svg","D15-01_e.svg","D15-01_q.svg","D15-02_e.svg","D15-02_q.svg","D15-03_e.svg","D15-03_q.jpg","D15-04_e.svg","D15-04_q.svg","D15-05_e.jpg","D15-05_q.svg","D16-01_e.svg","D16-01_q.svg","D16-02_e.svg","D16-02_q.svg","D16-03_e.svg","D16-03_q.svg","D16-04_e.svg","D16-04_q.svg","D16-05_e.svg","D16-05_q.svg","D16-06_e.svg","D16-06_q.svg","D16-07_e.svg","D16-07_q.svg","D16-08_e.svg","D16-08_q.svg","D16-09_e.svg","D16-09_q.svg","D16-10_e.svg","D16-10_q.svg","D16-11_e.svg","D16-11_q.svg","D16-12_e.svg","D16-12_q.svg","D17-01_e.svg","D17-01_q.svg","D17-02_e.svg","D17-02_q.svg","D17-03_e.svg","D17-03_q.svg","D17-04_e.svg","D17-04_q.svg","D17-05_e.svg","D17-05_q.svg","D19-01_e.jpg","D19-01_q.jpg","D19-02_e.jpg","D19-02_q.jpg","D19-03_e.jpg","D19-03_q.jpg","D19-04_e.jpg","D19-04_q.jpg","D19-05_e.jpg","D19-05_q.jpg","D19-06_e.jpg","D19-06_q.jpg","D19-07_e.jpg","D19-07_q.jpg","D19-08_e.jpg","D19-08_q.jpg","D19-09_e.jpg","D19-09_q.jpg","D19-10_e.jpg","D19-10_q.jpg","D19-11_e.jpg","D19-11_q.jpg","D19-12_e.jpg","D19-12_q.jpg","D19-13_e.jpg","D19-13_q.jpg","D19-14_e.jpg","D19-14_q.jpg","D19-15_e.jpg","D19-15_q.jpg","D19-16_e.jpg","D19-16_q.jpg","D19-17_e.jpg","D19-17_q.jpg","D19-18_e.jpg","D19-18_q.jpg","D19-19_e.jpg","D19-19_q.jpg","D19-20_e.jpg","D19-20_q.jpg"];
const IMGS_HASH = '72d4624ed8b8';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS).then(() =>
        // 絵は1枚取れなくてもインストールを止めない（その絵がオフラインで出ないだけ）
        Promise.all(IMGS.map((f) => c.add('./img/' + f).catch(() => {})))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// ネット優先・オフライン時はキャッシュ: 起動のたびに最新版を取りに行くので、pushだけで全員に新版が届く
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (!e.request.url.startsWith(self.location.origin)) return; // Google Fonts や為替API は素通し
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))
      )
  );
});
