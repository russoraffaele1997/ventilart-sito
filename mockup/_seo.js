// Informazioni per Google e per le IA (titolo, descrizione, indirizzo ufficiale, anteprima social, scheda dati)
// e mappa del sito. Lavora su pubblico/, alla fine di pubblica.sh: le pagine di mockup/ e i generatori non cambiano.
// Il blog e la pagina per le imprese hanno già le loro: qui si aggiungono solo alla mappa.
// Quando si cambia una pagina, aggiornare qui la sua data.
const fs = require("fs");
const path = require("path");
const PUB = path.join(__dirname, "..", "pubblico");
const SITO = "https://www.ventilart.it";
const FOTO = "/assets/foto/rivestimento-ceramico-gres.jpg";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const PAGINE = {
  "chi-siamo": { data: "2026-12-28", tipo: "AboutPage", nome: "Chi siamo",
    titolo: "Chi siamo: impresa specializzata in facciate ventilate — Ventilàrt",
    descrizione: "Ventilàrt è un’impresa di Casoria (Napoli) specializzata in facciate ventilate: progettazione, posa con personale interno e un referente unico." },
  "metodo": { data: "2026-12-28", tipo: "WebPage", nome: "Metodo",
    titolo: "Come realizziamo una facciata ventilata: il metodo — Ventilàrt",
    descrizione: "Dal progetto alla consegna in cinque fasi: analisi, sopralluogo e rilievo, progettazione esecutiva, installazione della facciata e documentazione finale." },
  "contatti": { data: "2026-12-28", tipo: "ContactPage", nome: "Contatti",
    titolo: "Contatti e richiesta di offerta per facciate ventilate — Ventilàrt",
    descrizione: "Richiedi un’offerta per la tua facciata ventilata a Napoli, in Campania e in tutta Italia. Telefono 379 301 6458, sede in Via Padula 19, Casoria (NA)." },
  "sistema-ceramico": { data: "2026-12-28", nome: "Rivestimento ceramico", servizio: "Facciate ventilate in ceramica e gres",
    titolo: "Facciate ventilate in ceramica e gres in Campania — Ventilàrt",
    descrizione: "Facciate ventilate in ceramica: lastre di grande formato che non assorbono acqua e mantengono il colore. Progettazione e posa in Campania e in tutta Italia." },
  "sistema-fibrocemento": { data: "2026-12-28", nome: "Fibrocemento", servizio: "Facciate ventilate in fibrocemento",
    titolo: "Facciate ventilate in fibrocemento in Campania — Ventilàrt",
    descrizione: "Facciate ventilate in fibrocemento: pannelli leggeri, colorati in massa, dalla superficie opaca e materica. Progettazione e posa in Campania e in tutta Italia." },
  "sistema-wpc": { data: "2026-12-28", nome: "WPC", servizio: "Facciate ventilate in WPC effetto legno",
    titolo: "Facciate ventilate in WPC effetto legno in Campania — Ventilàrt",
    descrizione: "Facciate ventilate in WPC: doghe, lamelle e frangisole con l’aspetto del legno, senza oliature. Progettazione e posa in Campania e in tutta Italia." },
  "sistema-alluminio-composito": { data: "2026-12-28", nome: "Alluminio composito", servizio: "Facciate ventilate in alluminio composito",
    titolo: "Facciate ventilate in alluminio composito in Campania — Ventilàrt",
    descrizione: "Facciate ventilate in alluminio composito: pannelli leggeri, rigidi e planari, anche curvi. Progettazione e posa in Campania e in tutta Italia." },
};

const anteprima = (titolo, descrizione, url) => [
  ["og:type", "website"], ["og:site_name", "Ventilàrt"], ["og:locale", "it_IT"], ["og:title", titolo],
  ["og:description", descrizione], ["og:url", url], ["og:image", SITO + FOTO],
].map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join("\n") + '\n<meta name="twitter:card" content="summary_large_image">';

function cambia(file, fn) {
  const f = path.join(PUB, file + ".html"), prima = fs.readFileSync(f, "utf8"), dopo = fn(prima);
  if (dopo === prima) throw new Error(`_seo.js: niente da cambiare in ${file}.html, controlla la pagina`);
  fs.writeFileSync(f, dopo);
}

for (const [slug, p] of Object.entries(PAGINE)) {
  const url = `${SITO}/${slug}`, azienda = { "@id": `${SITO}/#azienda` };
  const scheda = p.servizio
    ? { "@context": "https://schema.org", "@type": "Service", "@id": `${url}#servizio`, name: p.servizio, serviceType: "Progettazione e posa di facciate ventilate",
        description: p.descrizione, url, provider: { "@type": "HomeAndConstructionBusiness", ...azienda, name: "Ventilàrt S.r.l.", url: `${SITO}/` },
        areaServed: [...["Campania", "Provincia di Napoli", "Provincia di Salerno", "Provincia di Caserta", "Provincia di Avellino", "Provincia di Benevento"].map((name) => ({ "@type": "AdministrativeArea", name })), { "@type": "Country", name: "Italia" }] }
    : { "@context": "https://schema.org", "@type": p.tipo, name: p.titolo, description: p.descrizione, url, inLanguage: "it",
        about: { "@type": "HomeAndConstructionBusiness", ...azienda, name: "Ventilàrt S.r.l.", url: `${SITO}/`, telephone: "+39 379 301 6458", email: "ventilart@ventilart.it" } };
  const briciole = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITO}/` }, { "@type": "ListItem", position: 2, name: p.nome, item: url }] };
  cambia(slug, (h) => {
    if (/rel="canonical"|name="description"/.test(h)) throw new Error(`_seo.js: ${slug}.html ha già una descrizione, sarebbe doppia`);
    return h.replace(/<title>[^<]*<\/title>/, () => [`<title>${esc(p.titolo)}</title>`, `<meta name="description" content="${esc(p.descrizione)}">`,
      `<link rel="canonical" href="${url}">`, anteprima(p.titolo, p.descrizione, url), ld(scheda), ld(briciole)].join("\n"));
  });
}
for (const slug of ["privacy", "cookie"]) cambia(slug, (h) => h.replace("</title>", `</title>\n<link rel="canonical" href="${SITO}/${slug}">`));
cambia("index", (h) => {
  const t = h.match(/<title>([^<]*)/)[1], d = h.match(/name="description" content="([^"]*)"/)[1];
  return h.replace("</title>", () => `</title>\n${anteprima(t, d, SITO + "/")}`);
});

// Mappa del sito, con la data dell'ultima modifica dove è nota
const articoli = require("./_articoli.js").filter((a) => !a.bozza);
const voci = [["", "2026-12-28"], ...Object.entries(PAGINE).map(([s, p]) => [s, p.data]), ["facciate-ventilate-per-imprese", "2026-12-28"],
  ["blog", articoli.map((a) => a.aggiornato || a.data).sort().pop()], ...articoli.map((a) => [`blog/${a.slug}`, a.aggiornato || a.data]), ["privacy", "2026-12-28"], ["cookie", null]];
for (const [s] of voci) if (!fs.existsSync(path.join(PUB, (s || "index") + ".html"))) throw new Error(`_seo.js: manca ${s}.html`);
fs.writeFileSync(path.join(PUB, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
  voci.map(([s, d]) => `  <url><loc>${SITO}/${s}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
console.log(`seo: ${Object.keys(PAGINE).length} pagine completate, ${voci.length} indirizzi nella mappa`);
