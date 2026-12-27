// ARTICOLI DEL BLOG — si scrivono qui, poi si rilancia: node mockup/_genera-blog.js
// Ogni articolo: slug (indirizzo /blog/<slug>), titolo, descrizione (Google, max ~155 caratteri),
// data (AAAA-MM-GG), categoria, foto (in assets/foto) + alt, breve (la "risposta breve" in alto:
// è il pezzo che Google e gli assistenti IA citano), corpo (HTML: h2, p, ul, ol), faq [[domanda, risposta]].
// REGOLE: niente marchi dei produttori, niente fatti inventati, niente profili a L (montanti solo a T).
module.exports = [
  {
    slug: "facciata-ventilata-cos-e-come-funziona",
    titolo: "Facciata ventilata: cos’è, com’è fatta e come funziona",
    descrizione: "Cos’è una facciata ventilata, quali sono i suoi strati, come funziona l’intercapedine d’aria e quali vantaggi e limiti ha rispetto alle facciate tradizionali.",
    data: "2026-12-28",
    categoria: "Guide",
    foto: "montaggio-secco-sottostruttura.jpg",
    alt: "Sottostruttura in alluminio di una facciata ventilata durante il montaggio a secco",
    breve: "Una facciata ventilata è un rivestimento esterno montato a secco: le lastre sono fissate a una sottostruttura metallica ancorata al muro e restano staccate dalla parete. Tra isolante e rivestimento resta un’intercapedine d’aria che, risalendo, porta via umidità e calore. Protegge l’edificio, migliora il comfort e rinnova l’aspetto della facciata.",
    corpo: `
<h2>Com’è fatta: gli strati, dal muro verso l’esterno</h2>
<ol>
  <li><strong>Parete esistente</strong> (o nuova): è il supporto su cui si ancora tutto il sistema.</li>
  <li><strong>Staffe</strong>: fissate al muro con ancoranti scelti in base al tipo di parete. La loro tenuta si verifica in cantiere con la prova di estrazione (pull-out).</li>
  <li><strong>Isolante termico</strong>: pannelli rigidi fissati alla parete, che riducono le dispersioni di calore.</li>
  <li><strong>Intercapedine d’aria</strong>: lo spazio libero tra isolante e rivestimento, aperto in basso e in alto.</li>
  <li><strong>Montanti</strong>: profili a T in alluminio collegati alle staffe, che formano il telaio su cui si appoggia il rivestimento.</li>
  <li><strong>Rivestimento</strong>: lastre in ceramica, fibrocemento, WPC o alluminio composito, fissate ai montanti con incollaggio strutturale, aggancio meccanico o rivettatura, a seconda del materiale.</li>
</ol>

<h2>Come funziona l’intercapedine (l’“effetto camino”)</h2>
<p>L’aria entra dalla parte bassa della facciata, si scalda a contatto con il rivestimento e sale, uscendo in alto. Questo moto continuo dell’aria:</p>
<ul>
  <li><strong>d’estate</strong> porta via una parte del calore del sole prima che arrivi al muro, quindi le stanze si scaldano meno;</li>
  <li><strong>tutto l’anno</strong> aiuta ad asciugare l’umidità e il vapore che attraversano la parete, riducendo il rischio di condensa e muffe;</li>
  <li>tiene l’isolante <strong>all’asciutto e protetto</strong> dalla pioggia battente, che si ferma sul rivestimento.</li>
</ul>

<h2>I vantaggi principali</h2>
<ul>
  <li><strong>Montaggio a secco</strong>: niente intonaci e rasature, componenti industriali e risultati costanti.</li>
  <li><strong>Comfort estivo e invernale</strong>: isolante continuo e intercapedine ventilata lavorano insieme.</li>
  <li><strong>Manutenzione semplice</strong>: una lastra danneggiata si sostituisce da sola, senza rifare la facciata.</li>
  <li><strong>Durata</strong>: il rivestimento protegge il muro e l’isolante dagli agenti atmosferici.</li>
  <li><strong>Estetica</strong>: un edificio datato cambia volto, con finiture effetto pietra, marmo, cemento, resina, tinta unita o, nel WPC, effetto legno.</li>
</ul>

<h2>I limiti da conoscere</h2>
<ul>
  <li>Il <strong>costo iniziale</strong> è di solito più alto di un intonaco o di un cappotto tradizionale.</li>
  <li>Serve una <strong>progettazione esecutiva</strong>: sottostruttura, ancoraggi e giunti si calcolano edificio per edificio.</li>
  <li>Serve una <strong>posa specializzata</strong>: allineamenti, ancoraggi e dettagli (finestre, spigoli, coperture) fanno la differenza.</li>
  <li>La facciata <strong>aumenta di spessore</strong>: va considerato vicino a confini, marciapiedi e aperture.</li>
</ul>

<h2>Le regole tecniche</h2>
<p>In Italia la norma di riferimento per rivestimenti e ancoraggi delle facciate ventilate a montaggio meccanico è la <strong>UNI 11018</strong>. Per gli edifici più alti valgono anche le indicazioni antincendio dei Vigili del Fuoco sulle facciate, che influenzano la scelta dei materiali, in particolare dell’isolante. Per questo il progetto va fatto prima della scelta definitiva del rivestimento.</p>
`,
    faq: [
      ["A cosa serve l’intercapedine d’aria?", "Fa circolare l’aria dietro il rivestimento: d’estate porta via parte del calore del sole, tutto l’anno aiuta ad asciugare l’umidità della parete e tiene l’isolante protetto dalla pioggia."],
      ["Si può fare una facciata ventilata su un edificio esistente?", "Sì, è uno degli usi più frequenti: la sottostruttura si ancora al muro esistente dopo aver verificato la tenuta degli ancoranti con la prova di estrazione (pull-out)."],
      ["Quali materiali si usano per il rivestimento?", "I più diffusi sono ceramica (gres porcellanato e lastre ultracompatte), fibrocemento, WPC (legno composito) e alluminio composito. Ognuno ha sottostrutture e sistemi di fissaggio compatibili."],
      ["Una lastra rotta si può sostituire?", "Sì: le lastre sono fissate una per una alla sottostruttura, quindi si sostituisce solo quella danneggiata."],
    ],
  },
  {
    slug: "facciata-ventilata-o-cappotto-termico",
    titolo: "Facciata ventilata o cappotto termico: differenze e quale scegliere",
    descrizione: "Facciata ventilata e cappotto termico a confronto: come sono fatti, comfort estivo, umidità, manutenzione, durata, estetica e costi. Quando conviene l’una o l’altro.",
    data: "2026-12-28",
    categoria: "Confronti",
    foto: "hero-mano-travertino.jpg",
    alt: "Mano su una lastra ceramica effetto travertino di una facciata ventilata",
    breve: "Il cappotto termico incolla l’isolante al muro e lo ricopre con intonaco; la facciata ventilata fissa l’isolante al muro e lo protegge con un rivestimento staccato dalla parete, lasciando un’intercapedine d’aria. Il cappotto costa meno all’inizio; la facciata ventilata offre più comfort d’estate, gestisce meglio l’umidità, dura di più e si ripara lastra per lastra.",
    corpo: `
<h2>Come sono fatti</h2>
<p><strong>Cappotto termico</strong>: pannelli isolanti incollati e tassellati al muro, rete di armatura, rasatura e intonaco di finitura. È un sistema “a umido”: tutto è aderente alla parete.</p>
<p><strong>Facciata ventilata</strong>: isolante fissato al muro, sottostruttura in alluminio ancorata con staffe, intercapedine d’aria e rivestimento in lastre. È un sistema “a secco”: il rivestimento è separato dalla parete.</p>

<h2>Il confronto punto per punto</h2>
<ul>
  <li><strong>Comfort d’estate</strong>: nella facciata ventilata l’aria in movimento dietro il rivestimento smaltisce parte del calore del sole. Nel cappotto l’intonaco esposto si scalda direttamente.</li>
  <li><strong>Umidità</strong>: l’intercapedine aiuta la parete ad asciugarsi; il cappotto, se non ben progettato e posato, può soffrire di condense e macchie.</li>
  <li><strong>Resistenza agli urti</strong>: le lastre di un rivestimento ventilato resistono meglio ai colpi rispetto a un intonaco sottile su isolante.</li>
  <li><strong>Manutenzione</strong>: nel cappotto un danno si ripara rifacendo rasatura e intonaco della zona; nella ventilata si sostituisce la singola lastra.</li>
  <li><strong>Estetica</strong>: il cappotto finisce a intonaco colorato; la ventilata offre lastre effetto pietra, marmo, cemento, resina, tinta unita, legno (WPC) o metallo (alluminio composito).</li>
  <li><strong>Costo iniziale</strong>: il cappotto costa generalmente meno; la ventilata costa di più ma dura più a lungo e richiede meno interventi nel tempo.</li>
  <li><strong>Cantiere</strong>: il cappotto dipende da intonacatori esperti e dalle condizioni meteo durante le rasature; la ventilata si monta a secco con componenti industriali.</li>
</ul>

<h2>Quando conviene la facciata ventilata</h2>
<ul>
  <li>Edifici molto esposti al sole o alla pioggia battente, dove contano comfort estivo e protezione del muro.</li>
  <li>Riqualificazioni in cui si vuole anche <strong>cambiare l’aspetto</strong> dell’edificio e aumentarne il valore.</li>
  <li>Edifici pubblici, scuole, uffici, condomìni in cui si vuole ridurre la manutenzione futura.</li>
</ul>

<h2>Quando può bastare il cappotto</h2>
<ul>
  <li>Budget iniziale limitato e obiettivo principalmente invernale (ridurre le dispersioni).</li>
  <li>Spazio ridotto: il cappotto aggiunge meno spessore alla facciata.</li>
</ul>
<p>Spesso la scelta migliore si fa sul progetto: con gli elaborati dell’edificio si confrontano spessori, prestazioni e costi delle due soluzioni.</p>
`,
    faq: [
      ["La facciata ventilata isola più del cappotto?", "L’isolamento invernale dipende soprattutto dallo spessore e dal tipo di isolante, che possono essere simili. La differenza è d’estate e sull’umidità, dove l’intercapedine ventilata lavora a favore dell’edificio."],
      ["Costa di più la facciata ventilata o il cappotto?", "Di solito il cappotto costa meno all’inizio. La facciata ventilata costa di più ma dura più a lungo, si ripara lastra per lastra e cambia l’aspetto dell’edificio."],
      ["Si può mettere una facciata ventilata sopra un cappotto esistente?", "Va valutato caso per caso: dipende dallo stato del cappotto e dalla tenuta degli ancoraggi sul muro. Di norma si rimuove il vecchio sistema o si progetta la sottostruttura per attraversarlo e ancorarsi alla parete."],
    ],
  },
  {
    slug: "quanto-costa-una-facciata-ventilata",
    titolo: "Quanto costa una facciata ventilata: le voci che fanno il prezzo",
    descrizione: "Da cosa dipende il prezzo di una facciata ventilata: rivestimento, sottostruttura, isolante, progettazione, prove di estrazione e dettagli. Come chiedere un’offerta.",
    data: "2026-12-28",
    categoria: "Costi",
    foto: "sostituibilita-lastre-ceramiche.jpg",
    alt: "Lastre ceramiche di una facciata ventilata fissate alla sottostruttura",
    breve: "Il prezzo di una facciata ventilata si calcola al metro quadro e dipende soprattutto dal materiale del rivestimento, dal tipo di sottostruttura e di fissaggio, dallo spessore dell’isolante e dalla complessità dell’edificio (altezza, accessi, finestre, spigoli). A questo si aggiungono progettazione esecutiva e prove di estrazione degli ancoranti. Per un prezzo affidabile servono gli elaborati di progetto e un sopralluogo.",
    corpo: `
<h2>Le voci che compongono il prezzo</h2>
<ol>
  <li><strong>Rivestimento</strong>: è la voce che pesa di più. Ceramica, fibrocemento, WPC e alluminio composito hanno costi diversi, e anche formato, spessore e finitura delle lastre cambiano il prezzo.</li>
  <li><strong>Sottostruttura</strong>: staffe, montanti e ancoranti. Dipende dal peso del rivestimento, dalla distanza dal muro e dal tipo di parete.</li>
  <li><strong>Sistema di fissaggio</strong>: incollaggio strutturale, aggancio meccanico o rivettatura. Ogni materiale ha i suoi fissaggi compatibili.</li>
  <li><strong>Isolamento termico</strong>: tipo e spessore dell’isolante, scelti in base al progetto energetico e alle regole antincendio.</li>
  <li><strong>Progettazione esecutiva</strong>: rilievo, disegni di posa, calcolo di sottostruttura e ancoraggi.</li>
  <li><strong>Prova di estrazione (pull-out)</strong>: verifica in sito della tenuta degli ancoranti sul muro esistente.</li>
  <li><strong>Imbotti e dettagli</strong>: rivestimento di spalle, architravi e davanzali delle finestre, spigoli, raccordi con coperture e balconi. Si misurano a metro lineare.</li>
  <li><strong>Condizioni del cantiere</strong>: altezza dell’edificio, accessi, ponteggi o piattaforme, urgenza, distanza del cantiere.</li>
</ol>

<h2>Fornitura e posa o solo posa</h2>
<p>Ogni strato (rivestimento, sottostruttura, isolante) può essere <strong>fornito e posato</strong> dall’impresa oppure fornito dal committente e solo posato. Nel secondo caso il prezzo della posa resta, ma la fornitura dei materiali è a carico di chi li acquista.</p>

<h2>Perché diffidare dei prezzi “a forfait”</h2>
<p>Due facciate con gli stessi metri quadri possono avere costi molto diversi: una parete piena e regolare richiede molto meno lavoro di un prospetto con tante finestre, balconi e spigoli. Un prezzo al metro quadro dato senza vedere il progetto rischia di non comprendere imbotti, dettagli e prove, che poi diventano extra in corso d’opera.</p>

<h2>Come ottenere un’offerta precisa</h2>
<ul>
  <li>Invia gli <strong>elaborati di progetto</strong> (piante e prospetti in DWG o PDF) e qualche foto della facciata.</li>
  <li>Indica il <strong>materiale</strong> che preferisci, oppure chiedi un confronto tra più soluzioni.</li>
  <li>Con questi dati si prepara un’<strong>offerta preliminare</strong> tecnica ed economica; il sopralluogo e il rilievo precedono l’offerta definitiva.</li>
</ul>
`,
    faq: [
      ["Come si misura una facciata ventilata?", "Il rivestimento si misura a metro quadro di superficie rivestita; imbotti e dettagli delle finestre si misurano a metro lineare; progettazione e prove di estrazione possono essere a corpo o al metro quadro."],
      ["Qual è il rivestimento più economico?", "Dipende da formato e finitura, ma in generale il costo cambia molto tra ceramica, fibrocemento, WPC e alluminio composito. Conviene chiedere un’offerta con più soluzioni a confronto sullo stesso progetto."],
      ["Il prezzo comprende i ponteggi?", "Va sempre specificato nell’offerta: ponteggi, piattaforme e accessi dipendono dal cantiere e possono essere compresi o a parte."],
    ],
  },
  {
    slug: "posatori-facciate-ventilate-campania",
    titolo: "Posatori di facciate ventilate in Campania: come scegliere l’impresa giusta",
    descrizione: "Come scegliere il posatore di facciate ventilate a Napoli, Salerno, Caserta, Avellino e Benevento: specializzazione, progetto, prove e squadre.",
    data: "2026-12-28",
    categoria: "Campania",
    foto: "rivestimento-ceramico-gres.jpg",
    alt: "Facciata ventilata in gres porcellanato su un edificio in provincia di Napoli",
    breve: "Per scegliere un posatore di facciate ventilate in Campania conviene verificare che l’impresa sia specializzata, che fornisca la progettazione esecutiva e le prove di estrazione degli ancoranti, che posi con squadre proprie e che consegni a fine lavori la documentazione dei materiali. Ventilàrt ha sede a Casoria (Napoli) e lavora in tutte le province campane.",
    corpo: `
<h2>Cinque domande da fare prima di scegliere</h2>
<ol>
  <li><strong>Fate solo facciate ventilate?</strong> Un’impresa specializzata conosce sottostrutture, fissaggi e dettagli dei diversi rivestimenti.</li>
  <li><strong>Chi fa la progettazione esecutiva?</strong> Disegni di posa e calcolo di staffe e ancoraggi devono esserci prima di iniziare.</li>
  <li><strong>Fate la prova di estrazione degli ancoranti?</strong> Sugli edifici esistenti è il modo per sapere quanto tengono gli ancoraggi su quel muro.</li>
  <li><strong>Chi posa in cantiere?</strong> Squadre interne e un referente unico riducono errori e tempi morti.</li>
  <li><strong>Cosa consegnate a fine lavori?</strong> Schede dei materiali, certificazioni e documentazione delle lavorazioni servono per il fascicolo dell’edificio e per la manutenzione.</li>
</ol>

<h2>La Campania e le facciate ventilate: cosa considerare</h2>
<ul>
  <li><strong>Zone costiere</strong> (golfo di Napoli, costiera sorrentina e amalfitana, Cilento, litorale domizio): la salsedine richiede attenzione alla scelta di sottostruttura, viteria e accessori resistenti alla corrosione.</li>
  <li><strong>Zone interne</strong> (Irpinia, Sannio, alto Casertano): inverni più freddi, quindi spessore dell’isolante e continuità dell’isolamento contano di più.</li>
  <li><strong>Centri urbani densi</strong> (Napoli e area metropolitana, Salerno, Caserta): accessi stretti, ponteggi su strada e vicinanza ad altri edifici vanno pianificati già in offerta.</li>
  <li><strong>Sole estivo</strong>: in tutta la regione l’intercapedine ventilata aiuta a ridurre il caldo nelle stanze esposte a sud e a ovest.</li>
</ul>

<h2>Dove lavoriamo</h2>
<p>Ventilàrt ha sede a <strong>Casoria, in provincia di Napoli</strong>, e realizza facciate ventilate in tutte le province della Campania: <strong>Napoli, Salerno, Caserta, Avellino e Benevento</strong>, oltre che nel resto d’Italia. Progettiamo e posiamo rivestimenti in ceramica, fibrocemento, WPC e alluminio composito, con squadre interne e un unico referente dall’offerta alla consegna.</p>

<h2>Come iniziare</h2>
<p>Inviaci gli elaborati di progetto in DWG o PDF e qualche foto della facciata: prepariamo un’offerta preliminare tecnica ed economica. Sopralluogo e rilievo precedono l’offerta definitiva.</p>
`,
    faq: [
      ["Lavorate anche fuori dalla provincia di Napoli?", "Sì: dalla sede di Casoria lavoriamo in tutte le province della Campania (Napoli, Salerno, Caserta, Avellino, Benevento) e nel resto d’Italia."],
      ["Fate anche la progettazione della facciata?", "Sì: la progettazione esecutiva (rilievo, disegni di posa, calcolo di sottostruttura e ancoraggi) fa parte del nostro lavoro e precede la posa."],
      ["Posate anche materiali forniti dal cliente?", "Sì: per ogni strato (rivestimento, sottostruttura, isolante) possiamo occuparci di fornitura e posa oppure della sola posa."],
      ["Cosa serve per avere un preventivo?", "Gli elaborati di progetto (piante e prospetti in DWG o PDF) e qualche foto della facciata. Con questi prepariamo un’offerta preliminare; sopralluogo e rilievo precedono l’offerta definitiva."],
    ],
  },
];
