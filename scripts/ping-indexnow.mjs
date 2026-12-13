/**
 * After deploy: notify IndexNow for softenwise.com URLs only.
 * Other product domains need their own IndexNow key on that host.
 * Usage: node scripts/ping-indexnow.mjs
 */
const KEY = "softenwiseindexnow2026a";
const HOST = "softenwise.com";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  "https://softenwise.com/",
  "https://softenwise.com/llms.txt",
  "https://softenwise.com/ai.txt",
  "https://softenwise.com/humans.txt",
  "https://softenwise.com/yazilim-firmasi.html",
  "https://softenwise.com/antalya-yazilim-firmasi.html",
  "https://softenwise.com/mobil-gelistirme.html",
  "https://softenwise.com/ios-android-uygulama-gelistirme.html",
  "https://softenwise.com/referans-kaleici-yat-limani.html",
  "https://softenwise.com/urunler.html",
  "https://softenwise.com/hakkimizda.html",
  "https://softenwise.com/kaynaklar.html",
  "https://softenwise.com/ozel-yazilim.html",
  "https://softenwise.com/fikirden-yazilim.html",
  "https://softenwise.com/liman-yazilim.html",
  "https://softenwise.com/marina-yazilim.html",
  "https://softenwise.com/entegrasyon-otomasyon.html",
  "https://softenwise.com/guvenlik-denetim.html",
  "https://softenwise.com/teknik-danismanlik.html",
  "https://softenwise.com/yapay-zeka-danismanlik.html",
  "https://softenwise.com/academy.html",
  "https://softenwise.com/kariyer.html",
  "https://softenwise.com/girisim-ortakligi.html",
  "https://softenwise.com/yazilim-firmasi-nasil-secilir.html",
  "https://softenwise.com/ozel-yazilim-maliyeti.html",
  "https://softenwise.com/mobil-uygulama-gelistirme-sureci.html",
  "https://softenwise.com/sitemap.xml",
];

const endpoints = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
  "https://yandex.com/indexnow",
];

const body = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: URL_LIST,
});

for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
    });
    console.log(endpoint, res.status, await res.text());
  } catch (err) {
    console.error(endpoint, err.message || err);
  }
}
