// Pagina "Facciate ventilate per imprese di costruzioni e general contractor" (B2B). Tono da IMPRESA specializzata, non "posatori":
// niente subappalto, ponteggi, trasferte o misure da offerta (indicazione di Raffaele, 28/12/2026), stessa grafica del sito (modello: chi-siamo.html).
// BOZZA = true: NON va online; si scrive in mockup/_bozze/ e se ne crea una copia da leggere sul Desktop.
// Dopo l'ok di Raffaele: BOZZA = false, rilanciare, aggiungere la pagina a pubblica.sh (sitemap), al menu e a llms.txt.
// Uso: node mockup/_genera-imprese.js
const fs = require("fs");
const path = require("path");
const DIR = __dirname;
const BOZZA = false; // pubblicata il 28/12/2026: pagina "nascosta" (niente menu/home/fondo pagina, solo sitemap e llms.txt)
const SLUG = "facciate-ventilate-per-imprese";
const SITO = "https://www.ventilart.it";
const DESKTOP = "C:/Users/raffa/Desktop/Ventilart/04_MARKETING/Bozze blog";

const modello = fs.readFileSync(path.join(DIR, "chi-siamo.html"), "utf8");
const iCss = modello.indexOf("  /* pagina chi siamo");
const iStyle = modello.indexOf("</style>");
const iCorpo = modello.indexOf("<!-- MANIFESTO -->");
const iFondo = modello.indexOf("<footer");
if ([iCss, iStyle, iCorpo, iFondo].some((i) => i < 0)) throw new Error("chi-siamo.html è cambiata: controlla i segnaposto");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const TITOLO = "Facciate ventilate per imprese di costruzioni e general contractor in Campania — Ventilàrt";
const DESCRIZIONE = "Impresa specializzata in facciate ventilate: progettazione esecutiva, prove di estrazione e posa in opera per imprese di costruzioni e general contractor.";
const BREVE = "Ventilàrt è un’impresa specializzata nella progettazione e realizzazione di facciate ventilate. Affianca imprese di costruzioni e general contractor nell’esecuzione dell’involucro: progettazione esecutiva, prove di estrazione degli ancoranti, posa in opera di sottostruttura, isolamento e rivestimento, con personale interno e un referente unico. Opera in tutta la Campania e nel resto d’Italia.";

const FAQ = [
  ["Realizzate la facciata anche con materiali forniti dal committente?", "Sì. Per ogni strato (sottostruttura, isolamento, rivestimento) possiamo occuparci della fornitura e posa in opera oppure della sola posa in opera di materiali forniti dal committente, secondo le indicazioni del sistema scelto."],
  ["Quali sistemi di rivestimento realizzate?", "Facciate ventilate in ceramica (gres porcellanato e lastre ultracompatte), fibrocemento, WPC e alluminio composito, con i sistemi di fissaggio compatibili: incollaggio strutturale, aggancio meccanico o rivettatura."],
  ["Curate anche la progettazione esecutiva?", "Sì: rilievo, disegni di posa, calcolo di sottostruttura e ancoraggi e dettagli costruttivi. Se il progetto esecutivo è già disponibile, lo sviluppiamo e lo verifichiamo con il progettista."],
  ["Eseguite le prove di estrazione degli ancoranti?", "Sì: sugli edifici esistenti la prova di estrazione (pull-out) verifica in sito la tenuta degli ancoranti sul supporto, prima dell’avvio della posa."],
  ["Come vi coordinate con la direzione lavori?", "Un referente unico segue la commessa dall’offerta alla consegna e si interfaccia con la direzione lavori e con il responsabile di cantiere dell’impresa, secondo il cronoprogramma concordato."],
  ["Che documentazione consegnate a fine lavori?", "La documentazione delle lavorazioni eseguite e dei materiali impiegati, utile alla direzione lavori, al collaudo e al fascicolo dell’opera."],
  ["In quali zone operate?", "In tutte le province della Campania (Napoli, Salerno, Caserta, Avellino, Benevento) e nel resto d’Italia. La sede è a Casoria (NA)."],
  ["Cosa serve per ricevere un’offerta?", "Gli elaborati di progetto in DWG o PDF (piante, prospetti, sezioni), il capitolato o computo metrico se disponibili e l’indicazione dei sistemi previsti. Su questa base prepariamo un’offerta tecnica ed economica preliminare; sopralluogo e rilievo precedono l’offerta definitiva."],
];

const dati = [
  { "@context": "https://schema.org", "@type": "Service", "@id": `${SITO}/${SLUG}#servizio`,
    name: "Realizzazione di facciate ventilate per imprese di costruzioni", serviceType: "Progettazione e posa in opera di facciate ventilate",
    description: BREVE, url: `${SITO}/${SLUG}`,
    provider: { "@type": "HomeAndConstructionBusiness", "@id": `${SITO}/#azienda`, name: "Ventilàrt S.r.l.", url: `${SITO}/` },
    audience: { "@type": "BusinessAudience", audienceType: "Imprese di costruzioni, general contractor, progettisti, direzioni lavori" },
    areaServed: [{ "@type": "AdministrativeArea", name: "Campania" }, ...["Napoli", "Salerno", "Caserta", "Avellino", "Benevento"].map((n) => ({ "@type": "AdministrativeArea", name: `Provincia di ${n}` })), { "@type": "Country", name: "Italia" }],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Servizi per imprese", itemListElement: [
      "Fornitura e posa in opera di facciate ventilate", "Posa in opera di facciate ventilate con materiali del committente", "Progettazione esecutiva di facciate ventilate", "Prova di estrazione degli ancoranti (pull-out)",
    ].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })) } },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITO}/` },
    { "@type": "ListItem", position: 2, name: "Per le imprese", item: `${SITO}/${SLUG}` } ] },
];

const CSS = `  /* pagina posa per imprese */
  .ih{background:var(--nero);color:#fff;padding:120px 0 90px}
  .ih .occhiello{color:rgba(255,255,255,.6)}
  .ih h1{font-size:clamp(38px,5.4vw,80px);font-weight:300;text-transform:uppercase;letter-spacing:-.02em;line-height:.98;margin:18px 0 26px;max-width:1100px}
  .ih p{font-size:clamp(17px,1.5vw,21px);line-height:1.55;color:rgba(255,255,255,.78);max-width:760px}
  .ih .azioni{margin-top:34px;display:flex;gap:12px;flex-wrap:wrap}
  .ih .azioni .bottone.scuro{background:rgba(255,255,255,.12);color:#fff}
  .sez-i{padding:90px 0;border-bottom:1px solid var(--linea)}
  .sez-i h2{font-size:clamp(30px,3.4vw,46px);font-weight:300;letter-spacing:-.02em;line-height:1.08;margin:12px 0 30px;max-width:900px}
  .breve{background:var(--carta);border-left:4px solid var(--rosso);padding:24px 28px;max-width:900px}
  .breve b{display:block;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--rosso);margin-bottom:8px}
  .breve p{font-size:18px;line-height:1.6}
  .griglia-i{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
  .griglia-i div{background:var(--carta);padding:28px 28px 30px}
  .griglia-i b{display:block;font-size:13px;color:var(--rosso);letter-spacing:.12em;margin-bottom:10px}
  .griglia-i h3{font-size:21px;font-weight:500;line-height:1.25;margin-bottom:8px}
  .griglia-i p{font-size:15.5px;color:var(--tenue)}
  .passi{list-style:none;counter-reset:p;max-width:900px}
  .passi li{counter-increment:p;display:grid;grid-template-columns:56px 1fr;gap:10px;padding:18px 0;border-top:1px solid var(--linea)}
  .passi li::before{content:counter(p,decimal-leading-zero);font-size:13px;font-weight:500;color:var(--rosso);letter-spacing:.12em;padding-top:4px}
  .passi h3{font-size:19px;font-weight:500;margin-bottom:4px}
  .passi p{font-size:15.5px;color:var(--tenue)}
  .tab-i{overflow-x:auto;max-width:900px}
  .tab-i table{width:100%;border-collapse:collapse;font-size:15px;line-height:1.45}
  .tab-i th,.tab-i td{border-bottom:1px solid var(--linea);padding:12px;text-align:left;vertical-align:top}
  .tab-i th{background:var(--carta);font-weight:500}
  .faq{max-width:900px}
  .faq details{border-top:1px solid var(--linea);padding:18px 0}
  .faq details:last-child{border-bottom:1px solid var(--linea)}
  .faq summary{cursor:pointer;font-weight:500;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:20px}
  .faq summary::after{content:"+";color:var(--rosso);font-size:22px;line-height:1}
  .faq details[open] summary::after{content:"–"}
  .faq details p{margin-top:12px;color:var(--tenue)}
  @media (max-width:900px){
    .ih{padding:90px 0 70px}
    .sez-i{padding:60px 0}
    .griglia-i{grid-template-columns:1fr}
  }
`;

const corpo = `<!-- APERTURA -->
<section class="ih">
  <div class="wrap">
    <span class="occhiello">Per imprese di costruzioni e general contractor</span>
    <h1>Il partner specializzato per le facciate ventilate</h1>
    <p>Ventilàrt è un’impresa specializzata nella progettazione e realizzazione di facciate ventilate. Affianchiamo imprese di costruzioni e general contractor nell’esecuzione dell’involucro, dal progetto esecutivo alla consegna, in Campania e in tutta Italia.</p>
    <div class="azioni">
      <a class="bottone rosso" href="contatti.html">Inviaci il progetto</a>
      <a class="bottone scuro" href="tel:+393793016458">379 301 6458</a>
    </div>
  </div>
</section>

<!-- IN BREVE -->
<section class="sez-i">
  <div class="wrap">
    <div class="breve"><b>In breve</b><p>${esc(BREVE)}</p></div>
  </div>
</section>

<!-- CON CHI -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Con chi lavoriamo</span>
    <h2>Perché affidare la facciata ventilata a un’impresa specializzata?</h2>
    <div class="griglia-i">
      <div><b>01</b><h3>Imprese di costruzioni</h3><p>Su interventi pubblici e privati realizziamo la facciata ventilata come lavorazione specialistica, integrata nel programma del vostro cantiere.</p></div>
      <div><b>02</b><h3>General contractor</h3><p>Un unico interlocutore per l’involucro: progetto esecutivo, verifiche in sito, posa in opera e documentazione finale.</p></div>
      <div><b>03</b><h3>Progettisti e direzioni lavori</h3><p>Supporto tecnico su sottostruttura, ancoraggi, nodi e dettagli costruttivi, prima e durante l’esecuzione.</p></div>
      <div><b>04</b><h3>Committenti con materiali già scelti</h3><p>Quando rivestimento o sottostruttura sono già definiti o acquistati, ne curiamo la posa in opera secondo le indicazioni del sistema.</p></div>
    </div>
  </div>
</section>

<!-- COSA REALIZZIAMO -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Cosa realizziamo</span>
    <h2>Dalla progettazione esecutiva alla posa in opera</h2>
    <div class="tab-i"><table>
      <tr><th>Lavorazione</th><th>Cosa comprende</th></tr>
      <tr><td>Progettazione esecutiva</td><td>Rilievo, disegni di posa, calcolo di sottostruttura e ancoraggi, dettagli costruttivi</td></tr>
      <tr><td>Prova di estrazione (pull-out)</td><td>Verifica in sito della tenuta degli ancoranti sul supporto esistente</td></tr>
      <tr><td>Sottostruttura</td><td>Staffe, montanti a T in alluminio e ancoranti</td></tr>
      <tr><td>Isolamento termico</td><td>Pannelli isolanti fissati alla parete, posati in continuo</td></tr>
      <tr><td>Rivestimento</td><td>Ceramica, fibrocemento, WPC, alluminio composito, con incollaggio strutturale, aggancio meccanico o rivettatura</td></tr>
      <tr><td>Imbotti e dettagli</td><td>Spalle, architravi e davanzali delle aperture, spigoli e raccordi</td></tr>
    </table></div>
    <p style="max-width:860px;margin-top:22px;color:var(--tenue)">Ogni lavorazione può comprendere la fornitura dei materiali oppure la sola posa in opera di materiali forniti dal committente.</p>
  </div>
</section>

<!-- PERCHE NOI -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Perché Ventilàrt</span>
    <h2>Un’impresa dedicata a un solo sistema costruttivo</h2>
    <div class="griglia-i">
      <div><b>01</b><h3>Specializzazione</h3><p>Progettiamo e realizziamo solo facciate ventilate: conosciamo sottostrutture, sistemi di fissaggio e dettagli di ogni rivestimento.</p></div>
      <div><b>02</b><h3>Personale interno</h3><p>La posa in opera è eseguita dal nostro personale, con metodi e controlli costanti su ogni cantiere.</p></div>
      <div><b>03</b><h3>Un referente unico</h3><p>Una sola figura segue la commessa dall’offerta alla consegna e si interfaccia con la vostra direzione lavori.</p></div>
      <div><b>04</b><h3>Documentazione completa</h3><p>A fine lavori consegniamo la documentazione di lavorazioni e materiali, per collaudo e fascicolo dell’opera.</p></div>
    </div>
  </div>
</section>

<!-- METODO -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Il nostro metodo</span>
    <h2>Dal progetto alla consegna, in sei fasi</h2>
    <ol class="passi">
      <li><div><h3>Analisi del progetto</h3><p>Esaminiamo elaborati, capitolato e sistemi previsti, e segnaliamo da subito eventuali criticità tecniche.</p></div></li>
      <li><div><h3>Offerta tecnica ed economica</h3><p>Prepariamo un’offerta preliminare chiara, con le lavorazioni descritte voce per voce.</p></div></li>
      <li><div><h3>Sopralluogo e rilievo</h3><p>Verifichiamo in sito il supporto, le geometrie e i dettagli dell’edificio; dove serve eseguiamo le prove di estrazione.</p></div></li>
      <li><div><h3>Progetto esecutivo e cronoprogramma</h3><p>Definiamo disegni di posa, calcoli e tempi, coordinandoli con le altre lavorazioni del cantiere.</p></div></li>
      <li><div><h3>Posa in opera</h3><p>Il nostro personale realizza sottostruttura, isolamento e rivestimento, con un referente in costante contatto con la direzione lavori.</p></div></li>
      <li><div><h3>Consegna</h3><p>Controlli finali e consegna della documentazione di lavorazioni e materiali.</p></div></li>
    </ol>
  </div>
</section>

<!-- DOVE -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Dove operiamo</span>
    <h2>In tutta la Campania e nel resto d’Italia</h2>
    <p style="max-width:860px">Dalla sede di Casoria (Napoli) operiamo nelle province di <strong>Napoli, Salerno, Caserta, Avellino e Benevento</strong> e su cantieri in tutta Italia.</p>
  </div>
</section>

<!-- FAQ -->
<section class="sez-i">
  <div class="wrap">
    <span class="occhiello">Domande frequenti</span>
    <h2>Le domande di imprese e progettisti</h2>
    <div class="faq">
      ${FAQ.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

`;

let testa = modello.slice(0, iCss) + CSS + modello.slice(iStyle, iCorpo);
testa = testa.replace(/<title>[^<]*<\/title>/, [
  `<title>${esc(TITOLO)}</title>`,
  `<meta name="description" content="${esc(DESCRIZIONE)}">`,
  `<link rel="canonical" href="${SITO}/${SLUG}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:title" content="${esc(TITOLO)}">`,
  `<meta property="og:description" content="${esc(DESCRIZIONE)}">`,
  `<meta property="og:url" content="${SITO}/${SLUG}">`,
  `<meta property="og:image" content="${SITO}/assets/foto/rivestimento-ceramico-gres.jpg">`,
  `<meta property="og:locale" content="it_IT">`,
  ...dati.map(ld),
].join("\n")).replace(' aria-current="page"', "");
const iCta = modello.indexOf('<section class="cta"');
const pagina = testa + corpo + (iCta > 0 ? modello.slice(iCta, iFondo) : "") + modello.slice(iFondo);
if (DESCRIZIONE.length > 165) console.warn(`attenzione: descrizione lunga (${DESCRIZIONE.length})`);

if (!BOZZA) {
  fs.writeFileSync(path.join(DIR, `${SLUG}.html`), pagina);
  console.log(`scritta ${SLUG}.html (online al prossimo push)`);
} else {
  // bozza: un livello più in basso (mockup/_bozze/) + copia da leggere con immagini e caratteri dentro il file
  const giu = pagina.replace(/(["(])\.\.\/assets\//g, "$1../../assets/").replace(/href="([a-z0-9-]+\.html(?:#[^"]*)?)"/g, 'href="../$1"');
  fs.mkdirSync(path.join(DIR, "_bozze"), { recursive: true });
  fs.writeFileSync(path.join(DIR, "_bozze", `${SLUG}.html`), giu);
  const dentro = giu.replace(/(src="|url\(")\.\.\/\.\.\/(assets\/[^"]+)"/g, (m, pre, p) => {
    const file = path.join(DIR, "..", p); if (!fs.existsSync(file)) return m;
    const tipo = { jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2" }[path.extname(file).slice(1)];
    return pre + "data:" + tipo + ";base64," + fs.readFileSync(file).toString("base64") + '"';
  }).replace(/<body([^>]*)>/, '<body$1><div style="background:#d7202b;color:#fff;text-align:center;padding:10px;font:600 15px Jost,sans-serif">BOZZA — non pubblicata. Da approvare.</div>');
  fs.mkdirSync(DESKTOP, { recursive: true });
  fs.writeFileSync(path.join(DESKTOP, `${SLUG}.html`), dentro);
  console.log(`bozza scritta: mockup/_bozze/${SLUG}.html e copia sul Desktop`);
}
