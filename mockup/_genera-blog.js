// Genera il blog con la stessa grafica del sito (testata, menu e fondo pagina da chi-siamo.html):
//   mockup/blog.html            elenco degli articoli
//   mockup/blog/<slug>.html     un file per articolo (online: www.ventilart.it/blog/<slug>)
// Gli articoli si scrivono in mockup/_articoli.js. Uso: node mockup/_genera-blog.js
// Ogni articolo ha i dati strutturati (schema.org) per Google e per gli assistenti IA:
// Article, FAQPage, BreadcrumbList; l'elenco ha Blog + BreadcrumbList.
const fs = require("fs");
const path = require("path");
const DIR = __dirname;
const SITO = "https://www.ventilart.it";
// bozza: true = NON va online: si scrive in mockup/_bozze/ (fuori da pubblica.sh) e si crea una copia
// da leggere sul Desktop. Si toglie "bozza" solo dopo l'ok di Raffaele.
const tutti = require("./_articoli.js").slice().sort((a, b) => b.data.localeCompare(a.data));
const articoli = tutti.filter((a) => !a.bozza);
const DESKTOP = "C:/Users/raffa/Desktop/Ventilart/04_MARKETING/Bozze blog";

const modello = fs.readFileSync(path.join(DIR, "chi-siamo.html"), "utf8");
const iCss = modello.indexOf("  /* pagina chi siamo");
const iStyle = modello.indexOf("</style>");
const iCorpo = modello.indexOf("<!-- MANIFESTO -->");
const iFondo = modello.indexOf("<footer");
if ([iCss, iStyle, iCorpo, iFondo].some((i) => i < 0)) throw new Error("chi-siamo.html è cambiata: controlla i segnaposto");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const testo = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
const dataIt = (d) => { const [a, m, g] = d.split("-").map(Number); return `${g} ${MESI[m - 1]} ${a}`; };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const ORG = { "@type": "Organization", "@id": `${SITO}/#azienda`, name: "Ventilàrt S.r.l.", url: `${SITO}/` };

const CSS = `  /* pagina blog */
  .bh{background:var(--nero);color:#fff;padding:120px 0 90px}
  .bh .occhiello{color:rgba(255,255,255,.6)}
  .bh h1{font-size:clamp(40px,6vw,88px);font-weight:300;text-transform:uppercase;letter-spacing:-.02em;line-height:.96;margin:18px 0 24px;max-width:1100px}
  .bh p{font-size:clamp(17px,1.5vw,21px);line-height:1.55;color:rgba(255,255,255,.78);max-width:720px}
  .elenco{padding:90px 0 110px}
  .elenco .griglia{display:grid;grid-template-columns:repeat(2,1fr);gap:28px}
  .scheda-art{display:flex;flex-direction:column;background:var(--carta)}
  .scheda-art .foto{aspect-ratio:16/9;overflow:hidden}
  .scheda-art .foto img{transition:transform .5s}
  .scheda-art:hover .foto img{transform:scale(1.03)}
  .scheda-art .testo{padding:26px 28px 30px}
  .scheda-art .cat{font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--rosso)}
  .scheda-art h2{font-size:clamp(22px,2vw,28px);font-weight:400;line-height:1.2;margin:10px 0 10px}
  .scheda-art p{font-size:15px;color:var(--tenue)}
  .scheda-art time{display:block;margin-top:14px;font-size:13px;color:var(--tenue)}
  /* articolo */
  .art-testa{background:var(--nero);color:#fff;padding:90px 0 70px}
  .briciole{font-size:13px;color:rgba(255,255,255,.6);margin-bottom:22px}
  .briciole a{text-decoration:underline;text-underline-offset:3px}
  .art-testa h1{font-size:clamp(34px,4.6vw,64px);font-weight:300;letter-spacing:-.02em;line-height:1.05;max-width:1000px}
  .art-testa .meta{margin-top:22px;font-size:14px;color:rgba(255,255,255,.65)}
  .art-foto{max-width:1100px;margin:0 auto;padding:0 40px;transform:translateY(-1px)}
  .art-foto img{aspect-ratio:16/8;height:auto}
  .art-foto{position:relative}
  .didasc{position:absolute;right:46px;bottom:4px;font-size:9px;letter-spacing:.04em;color:rgba(255,255,255,.55)}
  .art{max-width:760px;margin:0 auto;padding:60px 40px 40px}
  .breve{background:var(--carta);border-left:4px solid var(--rosso);padding:24px 28px;margin-bottom:44px}
  .breve b{display:block;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--rosso);margin-bottom:8px}
  .breve p{font-size:18px;line-height:1.6}
  .art h2{font-size:clamp(24px,2.4vw,32px);font-weight:400;letter-spacing:-.01em;line-height:1.2;margin:44px 0 16px}
  .art p{margin-bottom:16px}
  .art ul,.art ol{margin:0 0 18px 22px}
  .art li{margin-bottom:10px;padding-left:4px}
  .art table{width:100%;border-collapse:collapse;margin:8px 0 22px;font-size:15px;line-height:1.45}
  .art th,.art td{border-bottom:1px solid var(--linea);padding:10px 12px;text-align:left;vertical-align:top}
  .art th{background:var(--carta);font-weight:500}
  .art .tab{overflow-x:auto}
  .faq{max-width:760px;margin:0 auto;padding:10px 40px 80px}
  .faq h2{font-size:clamp(24px,2.4vw,32px);font-weight:400;margin-bottom:18px}
  .faq details{border-top:1px solid var(--linea);padding:18px 0}
  .faq details:last-child{border-bottom:1px solid var(--linea)}
  .faq summary{cursor:pointer;font-weight:500;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:20px}
  .faq summary::after{content:"+";color:var(--rosso);font-size:22px;line-height:1}
  .faq details[open] summary::after{content:"–"}
  .faq details p{margin-top:12px;color:var(--tenue)}
  .altri{background:var(--carta);padding:80px 0}
  .altri h2{font-size:clamp(26px,2.6vw,36px);font-weight:300;margin-bottom:28px}
  .altri .griglia{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  .altri .scheda-art{background:#fff}
  @media (max-width:900px){
    .bh{padding:90px 0 70px}
    .elenco{padding:60px 0 80px}
    .elenco .griglia,.altri .griglia{grid-template-columns:1fr}
    .art-testa{padding:70px 0 50px}
    .art-foto,.art,.faq{padding-left:20px;padding-right:20px}
  }
`;

// testata comune: titolo, descrizione, canonico, anteprime social, dati strutturati
function testata(titolo, descrizione, indirizzo, foto, datiLd) {
  let t = modello.slice(0, iCss) + CSS + modello.slice(iStyle, iCorpo);
  t = t.replace(/<title>[^<]*<\/title>/, [
    `<title>${esc(titolo)}</title>`,
    `<meta name="description" content="${esc(descrizione)}">`,
    `<link rel="canonical" href="${SITO}${indirizzo}">`,
    `<meta property="og:type" content="${indirizzo === "/blog" ? "website" : "article"}">`,
    `<meta property="og:title" content="${esc(titolo)}">`,
    `<meta property="og:description" content="${esc(descrizione)}">`,
    `<meta property="og:url" content="${SITO}${indirizzo}">`,
    foto ? `<meta property="og:image" content="${SITO}/assets/foto/${foto}">` : "",
    `<meta property="og:locale" content="it_IT">`,
    ...datiLd.map(ld),
  ].filter(Boolean).join("\n"));
  t = t.replace(' aria-current="page"', "");
  t = t.split('<a href="blog.html">Blog</a>').join('<a href="blog.html" aria-current="page">Blog</a>');
  return t;
}
const fondo = modello.slice(iFondo);

// le pagine degli articoli stanno in mockup/blog/: i percorsi salgono di un livello
const unLivelloSu = (html) => html
  .replace(/(["(])\.\.\/assets\//g, "$1../../assets/")
  .replace(/href="([a-z0-9-]+\.html(?:#[^"]*)?)"/g, 'href="../$1"');

const scheda = (a, base) => `<a class="scheda-art" href="${base}${a.slug}.html">
      <div class="foto"><img src="${base === "blog/" ? "../" : "../../"}assets/foto/${a.foto}" alt="${esc(a.alt)}" loading="lazy"></div>
      <div class="testo"><span class="cat">${esc(a.categoria)}</span><h2>${esc(a.titolo)}</h2><p>${esc(a.descrizione)}</p><time datetime="${a.data}">${dataIt(a.data)}</time></div>
    </a>`;

const CTA = `<section class="cta" id="contatti">`;
const iCta = modello.indexOf(CTA);
const cta = iCta > 0 ? modello.slice(iCta, iFondo) : "";

// ---------- ELENCO ----------
const datiElenco = [
  { "@context": "https://schema.org", "@type": "Blog", name: "Blog Ventilàrt — facciate ventilate", url: `${SITO}/blog`, inLanguage: "it-IT", publisher: ORG,
    blogPost: articoli.map((a) => ({ "@type": "BlogPosting", headline: a.titolo, url: `${SITO}/blog/${a.slug}`, datePublished: a.data })) },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITO}/` },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITO}/blog` } ] },
];
const corpoElenco = `<!-- APERTURA -->
<section class="bh">
  <div class="wrap">
    <span class="occhiello">Blog</span>
    <h1>Facciate ventilate: guide e approfondimenti</h1>
    <p>Come funzionano, quanto costano, quale materiale scegliere e come lavoriamo in Campania e in tutta Italia. Risposte chiare dalla nostra esperienza di progettazione e posa.</p>
  </div>
</section>

<!-- ARTICOLI -->
<section class="elenco">
  <div class="wrap">
    <div class="griglia">
    ${articoli.map((a) => scheda(a, "blog/")).join("\n    ")}
    </div>
  </div>
</section>

`;
fs.writeFileSync(path.join(DIR, "blog.html"),
  testata("Blog sulle facciate ventilate — Ventilàrt", "Guide sulle facciate ventilate: cosa sono, quanto costano, facciata ventilata o cappotto, come scegliere il posatore in Campania. Il blog di Ventilàrt.", "/blog", articoli[0]?.foto, datiElenco)
  + corpoElenco + cta + fondo);

// ---------- ARTICOLI ----------
fs.mkdirSync(path.join(DIR, "blog"), { recursive: true });
fs.mkdirSync(path.join(DIR, "_bozze"), { recursive: true });
for (const f of fs.readdirSync(path.join(DIR, "_bozze"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(DIR, "_bozze", f));
for (const f of fs.readdirSync(path.join(DIR, "blog"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(DIR, "blog", f));
for (const a of tutti) {
  if (a.descrizione.length > 165) console.warn(`attenzione: descrizione lunga (${a.descrizione.length}) in ${a.slug}`);
  const url = `${SITO}/blog/${a.slug}`;
  const dati = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${url}#articolo`, mainEntityOfPage: url, headline: a.titolo, description: a.descrizione,
      image: `${SITO}/assets/foto/${a.foto}`, datePublished: a.data, dateModified: a.aggiornato || a.data, inLanguage: "it-IT",
      author: ORG, publisher: { ...ORG, logo: { "@type": "ImageObject", url: `${SITO}/assets/logo/ventilart-orizzontale.svg` } },
      abstract: a.breve, articleSection: a.categoria },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITO}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITO}/blog` },
      { "@type": "ListItem", position: 3, name: a.titolo, item: url } ] },
  ];
  const altri = articoli.filter((x) => x.slug !== a.slug).slice(0, 3);
  const corpo = `<!-- ARTICOLO -->
<article>
<section class="art-testa">
  <div class="wrap">
    <nav class="briciole" aria-label="Percorso"><a href="index.html">Home</a> › <a href="blog.html">Blog</a> › ${esc(a.categoria)}</nav>
    <h1>${esc(a.titolo)}</h1>
    <p class="meta"><time datetime="${a.data}">${dataIt(a.data)}</time> · ${esc(a.categoria)} · Ventilàrt</p>
  </div>
</section>
<div class="art-foto"><img src="../assets/foto/${a.foto}" alt="${esc(a.alt)}">${a.didascalia ? `<p class="didasc">${esc(a.didascalia)}</p>` : ""}</div>
<div class="art">
  <div class="breve"><b>In breve</b><p>${esc(a.breve)}</p></div>
  ${a.corpo.trim().replace(/<table>/g, "<div class=\"tab\"><table>").replace(/<\/table>/g, "</table></div>")}
</div>
<section class="faq">
  <h2>Domande frequenti</h2>
  ${a.faq.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("\n  ")}
</section>
</article>

${altri.length ? `<!-- ALTRI ARTICOLI -->
<section class="altri">
  <div class="wrap">
    <h2>Leggi anche</h2>
    <div class="griglia">
    ${altri.map((x) => scheda(x, "../blog/")).join("\n    ").replace(/\.\.\/\.\.\/assets/g, "../assets")}
    </div>
  </div>
</section>

` : ""}`;
  const pagina = testata(`${a.titolo} — Ventilàrt`, a.descrizione, `/blog/${a.slug}`, a.foto, dati) + corpo + cta + fondo;
  const html = unLivelloSu(pagina);
  if (!a.bozza) { fs.writeFileSync(path.join(DIR, "blog", `${a.slug}.html`), html); }
  else {
    fs.writeFileSync(path.join(DIR, "_bozze", `${a.slug}.html`), html);
    // copia da leggere: immagini e caratteri dentro il file, avviso BOZZA in alto
    const dentro = html.replace(/(src="|url\(")\.\.\/\.\.\/(assets\/[^"]+)"/g, (m, pre, p) => {
      const file = path.join(DIR, "..", p); if (!fs.existsSync(file)) return m;
      const ext = path.extname(file).slice(1); const tipo = { jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2" }[ext];
      return pre + "data:" + tipo + ";base64," + fs.readFileSync(file).toString("base64") + '"';
    }).replace(/<body([^>]*)>/, '<body$1><div style="background:#d7202b;color:#fff;text-align:center;padding:10px;font:600 15px Jost,sans-serif">BOZZA — non pubblicata. Da approvare.</div>');
    fs.mkdirSync(DESKTOP, { recursive: true });
    fs.writeFileSync(path.join(DESKTOP, `${a.slug}.html`), dentro);
  }
  if (testo(a.corpo).length < 1500) console.warn(`attenzione: articolo corto: ${a.slug}`);
}
console.log(`scritti blog.html, ${articoli.length} articoli online e ${tutti.length - articoli.length} bozze`);
