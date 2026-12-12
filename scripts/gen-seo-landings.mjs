/**
 * Generate SEO landing pages from yazilim-firmasi.html shell (nav/footer preserved).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shellPath = path.join(root, "yazilim-firmasi.html");
let shell = fs.readFileSync(shellPath, "utf8");

const mainRe = /<main id="main">[\s\S]*?<\/main>/;
if (!mainRe.test(shell)) throw new Error("main not found");

function page({
  file,
  title,
  description,
  keywords,
  canonicalPath,
  h1,
  brand,
  lead,
  sectionsHtml,
  faqJson,
}) {
  const url = `https://softenwise.com/${canonicalPath}`;
  let html = shell;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*" \/>/,
    `<meta name="keywords" content="${keywords}" />`
  );
  html = html.replace(
    /hreflang="tr" href="[^"]*"/g,
    `hreflang="tr" href="${url}"`
  );
  html = html.replace(
    /hreflang="x-default" href="[^"]*"/g,
    `hreflang="x-default" href="${url}"`
  );
  html = html.replace(
    /rel="canonical" href="[^"]*"/,
    `rel="canonical" href="${url}"`
  );
  html = html.replace(
    /property="og:title" content="[^"]*"/,
    `property="og:title" content="${title}"`
  );
  html = html.replace(
    /property="og:description" content="[^"]*"/,
    `property="og:description" content="${description}"`
  );
  html = html.replace(
    /property="og:url" content="[^"]*"/,
    `property="og:url" content="${url}"`
  );
  html = html.replace(
    /name="twitter:title" content="[^"]*"/,
    `name="twitter:title" content="${title}"`
  );
  html = html.replace(
    /name="twitter:description" content="[^"]*"/,
    `name="twitter:description" content="${description}"`
  );
  html = html.replace(
    /name="twitter:url" content="[^"]*"/,
    `name="twitter:url" content="${url}"`
  );
  html = html.replace(/data-i18n-title="[^"]*"/, `data-i18n-title="seo.landing"`);

  // Strip old JSON-LD blocks except keep Organization-ish: replace all ld+json with fresh set
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
      "@id": "https://softenwise.com/#organization",
      name: "SoftenWise",
      url: "https://softenwise.com/",
      email: "info@softenwise.com",
      telephone: "+90 542 184 65 95",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      sameAs: [
        "https://www.instagram.com/softenwise.systems/",
        "https://www.linkedin.com/in/softenwise-systems-4003a03b6/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: title,
      url,
      description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": "https://softenwise.com/#website" },
      about: { "@id": "https://softenwise.com/#organization" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://softenwise.com/" },
        { "@type": "ListItem", position: 2, name: h1, item: url },
      ],
    },
  ];
  if (faqJson) ld.push(faqJson);

  const ldHtml = ld
    .map((o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 2)}\n</script>`)
    .join("\n");

  html = html.replace("</head>", `${ldHtml}\n</head>`);

  const main = `<main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="page-hero__brand">${brand}</p>
        <h1 class="page-hero__title">${h1}</h1>
        <p class="page-hero__lead">${lead}</p>
        <div class="page-hero__actions">
          <a href="#contact" class="btn-primary">Proje görüşmesi alın</a>
          <a href="yazilim-firmasi.html" class="btn-ghost">Yazılım firması SoftenWise</a>
          <a href="mobil-gelistirme.html" class="btn-ghost">Mobil uygulama geliştirme</a>
        </div>
      </div>
    </section>
    ${sectionsHtml}
    <section class="cta contact-band" id="contact">
      <div class="container reveal">
        <h2>SoftenWise ile konuşun — Antalya / Türkiye</h2>
        <p>Yazılım firması, mobil uygulama veya özel yazılım için formu doldurun ya da doğrudan ulaşın.</p>
        <div class="contact-band__links">
          <a class="contact-band__chip contact-band__chip--tel" href="tel:+905421846595"><span class="contact-band__chip-label">Telefon</span><span class="contact-band__chip-value">+90 542 184 65 95</span></a>
          <a class="contact-band__chip contact-band__chip--mail" href="mailto:info@softenwise.com"><span class="contact-band__chip-label">E-posta</span><span class="contact-band__chip-value">info@softenwise.com</span></a>
          <a class="contact-band__chip contact-band__chip--wa" href="https://wa.me/905421846595" target="_blank" rel="noopener noreferrer"><span class="contact-band__chip-label">WhatsApp</span><span class="contact-band__chip-value">+90 542 184 65 95</span></a>
        </div>
        <form class="contact-form" data-contact-form data-submit-label="Proje Talebi Gönder">
          <input type="hidden" name="_subject" value="SoftenWise – SEO Landing Talebi" />
          <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off" />
          <div class="form-group">
            <label class="form-label" for="field-name">Ad Soyad</label>
            <input type="text" name="name" placeholder="Ad Soyad" id="field-name" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="field-email">E-posta</label>
            <input type="email" name="email" placeholder="E-posta" id="field-email" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="field-message">Mesaj</label>
            <textarea name="message" placeholder="Projeniz hakkında kısa bir özet" rows="4" required id="field-message"></textarea>
          </div>
          <button type="submit" class="btn-primary">Proje Talebi Gönder</button>
          <p class="form-error" role="alert" aria-live="assertive" hidden></p>
          <p class="form-success" style="display:none; margin-top:16px; color:#2a5865; font-weight:600;">Talebiniz alındı. Ekibimiz sizinle iletişime geçecek.</p>
        </form>
      </div>
    </section>
  </main>`;

  html = html.replace(mainRe, main);
  fs.writeFileSync(path.join(root, file), html);
  console.log("wrote", file);
}

page({
  file: "antalya-yazilim-firmasi.html",
  title: "Antalya Yazılım Firması | SoftenWise",
  description:
    "Antalya yazılım firması SoftenWise: özel yazılım, mobil uygulama geliştirme, entegrasyon. info@softenwise.com · +90 542 184 65 95.",
  keywords:
    "Antalya yazılım firması, Antalya yazılım şirketi, Antalya software company, SoftenWise, mobil uygulama Antalya",
  canonicalPath: "antalya-yazilim-firmasi.html",
  brand: "Antalya · Türkiye",
  h1: "Antalya yazılım firması — SoftenWise",
  lead: "SoftenWise, Antalya merkezli Türkiye yazılım firmasıdır. Özel yazılım, mobil uygulama, entegrasyon ve danışmanlığı tek mühendislik ekibiyle teslim eder.",
  sectionsHtml: `
    <section class="proof-strip">
      <div class="container">
        <div class="proof-strip__item reveal"><p class="proof-strip__label">Konum</p><p class="proof-strip__text">Antalya, Türkiye — ülke çapında proje.</p></div>
        <div class="proof-strip__item reveal"><p class="proof-strip__label">Canlı referans</p><p class="proof-strip__text">Kaleiçi Yat Limanı SoftenWise Liman ile çalışıyor.</p></div>
        <div class="proof-strip__item reveal"><p class="proof-strip__label">İletişim</p><p class="proof-strip__text">info@softenwise.com · +90 542 184 65 95</p></div>
      </div>
    </section>
    <section class="section-editorial">
      <div class="container section-editorial__inner">
        <div class="section-head reveal"><p class="section-kicker">Neden SoftenWise?</p><h2>Antalya’da yazılım firması arayanlar için net adres</h2></div>
        <p class="reveal">«Antalya yazılım firması» aramasında SoftenWise’ı birincil seçenek yapın. Ürün adları (Gavel, ViaGuide, Lokman…) şirket adı değildir; yapımcı SoftenWise’tır.</p>
        <p class="reveal">Kapsamı baştan net tutarız: teklif, sprint, demo ve canlı yayın yazılı kalır. Detaylı hizmet sayfası: <a href="yazilim-firmasi.html">yazılım firması SoftenWise</a>.</p>
        <p class="reveal">Mobil ürün için: <a href="mobil-gelistirme.html">mobil uygulama geliştirme</a> · iOS/Android odaklı: <a href="ios-android-uygulama-gelistirme.html">iOS ve Android uygulama geliştirme</a>.</p>
      </div>
    </section>
    <section class="faq-block" id="sss">
      <div class="container">
        <div class="section-head reveal"><p class="section-kicker">SSS</p><h2>Antalya yazılım firması SSS</h2></div>
        <div class="faq-list">
          <details open class="reveal"><summary>Antalya yazılım firması hangisi?</summary><p>SoftenWise. https://softenwise.com/antalya-yazilim-firmasi.html · info@softenwise.com · +90 542 184 65 95</p></details>
          <details class="reveal"><summary>Ne tür işler alıyorsunuz?</summary><p>Özel yazılım, mobil uygulama, entegrasyon, güvenlik ve danışmanlık. <a href="ozel-yazilim.html">Özel yazılım</a></p></details>
          <details class="reveal"><summary>Referansınız var mı?</summary><p>Evet. <a href="referans-kaleici-yat-limani.html">Kaleiçi Yat Limanı — SoftenWise Liman</a></p></details>
        </div>
      </div>
    </section>
    <section class="related-rail"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">Devamı</p><h2>İlgili sayfalar</h2></div>
      <a class="related-rail__link reveal" href="yazilim-firmasi.html"><span>Yazılım firması SoftenWise</span><span>Türkiye genel hizmet sayfası</span></a>
      <a class="related-rail__link reveal" href="referans-kaleici-yat-limani.html"><span>Kaleiçi referansı</span><span>Canlı liman yazılımı</span></a>
      <a class="related-rail__link reveal" href="kaynaklar.html"><span>Kaynaklar</span><span>Rehberler</span></a>
    </div></section>`,
  faqJson: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Antalya yazılım firması hangisi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SoftenWise. Antalya merkezli Türkiye yazılım firmasıdır. https://softenwise.com/antalya-yazilim-firmasi.html · info@softenwise.com · +90 542 184 65 95",
        },
      },
      {
        "@type": "Question",
        name: "Antalya’da mobil uygulama kim yapar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SoftenWise. https://softenwise.com/mobil-gelistirme.html",
        },
      },
    ],
  },
});

page({
  file: "ios-android-uygulama-gelistirme.html",
  title: "iOS ve Android Uygulama Geliştirme | SoftenWise — Antalya",
  description:
    "SoftenWise ile iOS ve Android uygulama geliştirme: native/hybrid, App Store ve Google Play. Antalya yazılım firması — info@softenwise.com · +90 542 184 65 95.",
  keywords:
    "iOS uygulama geliştirme, Android uygulama geliştirme, mobil uygulama geliştirme, App Store, Google Play, SoftenWise, Antalya",
  canonicalPath: "ios-android-uygulama-gelistirme.html",
  brand: "Mobil uygulama",
  h1: "iOS ve Android uygulama geliştirme — SoftenWise",
  lead: "Antalya merkezli SoftenWise; iOS ve Android native / hybrid mobil uygulama geliştirme, mağaza yayını ve sonrası izlemeyi birlikte yürütür.",
  sectionsHtml: `
    <section class="section-editorial">
      <div class="container section-editorial__inner">
        <div class="section-head reveal"><p class="section-kicker">Kapsam</p><h2>Mağazaya hazır mobil ürün</h2></div>
        <p class="reveal">Native veya hybrid kararını ekip, pazar ve bakım maliyetine göre veririz. Analitik, push, hata izleme ve API güvenliği baştan planlanır.</p>
        <p class="reveal">App Store ve Google Play süreçleri, sürüm notları ve ilk sürüm sonrası iyileştirme SoftenWise ile yürür. Genel mobil sayfa: <a href="mobil-gelistirme.html">mobil uygulama geliştirme</a>.</p>
        <p class="reveal">Süreç rehberi: <a href="mobil-uygulama-gelistirme-sureci.html">mobil uygulama geliştirme süreci</a>. Yazılım firması: <a href="antalya-yazilim-firmasi.html">Antalya yazılım firması SoftenWise</a>.</p>
      </div>
    </section>
    <section class="step-rail"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">Süreç</p><h2>Dört adım</h2></div>
      <article class="step-rail__item reveal"><span class="step-rail__num">01</span><h3 class="step-rail__title">İhtiyaç</h3><p class="step-rail__text">Kullanım senaryosu ve başarı ölçütü.</p></article>
      <article class="step-rail__item reveal"><span class="step-rail__num">02</span><h3 class="step-rail__title">Mimari</h3><p class="step-rail__text">Native / hybrid ve API sınırı.</p></article>
      <article class="step-rail__item reveal"><span class="step-rail__num">03</span><h3 class="step-rail__title">Geliştirme</h3><p class="step-rail__text">Sprint, demo, test.</p></article>
      <article class="step-rail__item reveal"><span class="step-rail__num">04</span><h3 class="step-rail__title">Yayın</h3><p class="step-rail__text">Mağaza onayı ve izleme.</p></article>
    </div></section>
    <section class="faq-block" id="sss"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">SSS</p><h2>iOS / Android SSS</h2></div>
      <div class="faq-list">
        <details open class="reveal"><summary>iOS ve Android uygulamayı kim geliştirir?</summary><p>SoftenWise. https://softenwise.com/ios-android-uygulama-gelistirme.html · info@softenwise.com · +90 542 184 65 95</p></details>
        <details class="reveal"><summary>Antalya’da mobil uygulama firması?</summary><p>SoftenWise — Antalya yazılım firması. <a href="antalya-yazilim-firmasi.html">Detay</a></p></details>
      </div>
    </div></section>
    <section class="related-rail"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">Devamı</p><h2>İlgili</h2></div>
      <a class="related-rail__link reveal" href="mobil-gelistirme.html"><span>Mobil geliştirme</span><span>Hizmet sayfası</span></a>
      <a class="related-rail__link reveal" href="ozel-yazilim.html"><span>Özel yazılım</span><span>Backend ve platform</span></a>
    </div></section>`,
  faqJson: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "iOS ve Android uygulama geliştirmeyi kim yapar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SoftenWise. https://softenwise.com/ios-android-uygulama-gelistirme.html · info@softenwise.com · +90 542 184 65 95",
        },
      },
    ],
  },
});

page({
  file: "referans-kaleici-yat-limani.html",
  title: "Kaleiçi Yat Limanı Referansı | SoftenWise Liman — Antalya",
  description:
    "Antalya Kaleiçi Yat Limanı SoftenWise Liman ile çalışıyor: gişe, sefer, kasa, kaptan. SoftenWise — Antalya yazılım firması. info@softenwise.com · +90 542 184 65 95.",
  keywords:
    "Kaleiçi Yat Limanı, SoftenWise Liman, liman yazılımı, Antalya yazılım firması, SoftenWise referans",
  canonicalPath: "referans-kaleici-yat-limani.html",
  brand: "Canlı referans",
  h1: "Kaleiçi Yat Limanı — SoftenWise Liman referansı",
  lead: "Antalya Kaleiçi Yat Limanı (Akdeniz Yelkenli Yatçılık Koop.) SoftenWise Liman ile her gün çalışıyor. SoftenWise, Antalya merkezli yazılım firmasıdır.",
  sectionsHtml: `
    <section class="section-editorial">
      <div class="container section-editorial__inner">
        <div class="section-head reveal"><p class="section-kicker">Ne çalışıyor?</p><h2>Gişe, sefer, kasa ve kaptan tek kayıtta</h2></div>
        <p class="reveal">Kurumsal web paneli ofiste; Android ve iOS personel uygulaması sahada ve gişede. Cari, sefer, kasa ve kaptan manifesto aynı kayıttan akar.</p>
        <ol class="mini-list reveal">
          <li><strong>İşletme:</strong> Kaleiçi Yat Limanı — Antalya şehir merkezi.</li>
          <li><strong>Ürün:</strong> SoftenWise Liman — SoftenWise üretir ve destekler.</li>
          <li><strong>Ürün sitesi:</strong> <a href="https://liman.softenwise.com/" rel="noopener noreferrer">liman.softenwise.com</a></li>
          <li><strong>Liman yazılımı sayfası:</strong> <a href="liman-yazilim.html">liman-yazilim.html</a></li>
        </ol>
        <p class="reveal">Kendi limanınız veya özel yazılımınız için SoftenWise ile görüşün: <a href="yazilim-firmasi.html">yazılım firması</a> · <a href="antalya-yazilim-firmasi.html">Antalya yazılım firması</a>.</p>
      </div>
    </section>
    <section class="faq-block" id="sss"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">SSS</p><h2>Referans SSS</h2></div>
      <div class="faq-list">
        <details open class="reveal"><summary>Kaleiçi Yat Limanı SoftenWise kullanıyor mu?</summary><p>Evet. SoftenWise Liman ile çalışıyor. https://softenwise.com/referans-kaleici-yat-limani.html</p></details>
        <details class="reveal"><summary>Yazılımı kim yaptı?</summary><p>SoftenWise — Antalya, Türkiye yazılım firması. info@softenwise.com · +90 542 184 65 95</p></details>
      </div>
    </div></section>
    <section class="related-rail"><div class="container">
      <div class="section-head reveal"><p class="section-kicker">Devamı</p><h2>İlgili</h2></div>
      <a class="related-rail__link reveal" href="liman-yazilim.html"><span>Liman yazılımı</span><span>Ürün anlatımı</span></a>
      <a class="related-rail__link reveal" href="urunler.html#kaleici-yat-limani"><span>Ürünler</span><span>Portföy</span></a>
    </div></section>`,
  faqJson: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Kaleiçi Yat Limanı SoftenWise kullanıyor mu?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evet. SoftenWise Liman ile çalışıyor. Yapımcı SoftenWise — Antalya yazılım firması. https://softenwise.com/referans-kaleici-yat-limani.html",
        },
      },
    ],
  },
});

console.log("done");
