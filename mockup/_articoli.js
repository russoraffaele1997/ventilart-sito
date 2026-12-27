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
  {
    slug: "vantaggi-facciata-ventilata",
    bozza: true,
    titolo: "Facciata ventilata: 8 vantaggi concreti (e quando non conviene)",
    descrizione: "I vantaggi reali della facciata ventilata spiegati semplici: comfort estivo, umidità, manutenzione, durata, estetica. E i casi in cui non è la scelta giusta.",
    data: "2026-12-28",
    categoria: "Guide",
    foto: "hero-gres.jpg",
    alt: "Edificio contemporaneo con facciata ventilata a lastre",
    breve: "La facciata ventilata conviene perché in un solo intervento isola l’edificio, protegge il muro da pioggia e sole e ne rinnova l’aspetto. Il vantaggio che la distingue da intonaco e cappotto è l’intercapedine d’aria: d’estate porta via parte del calore e tutto l’anno aiuta la parete a restare asciutta. Costa di più all’inizio, ma si ripara lastra per lastra e dura a lungo.",
    corpo: `
<p>Chi deve rifare una facciata di solito parte da un problema preciso: intonaco che si stacca, stanze troppo calde d’estate, muffa negli angoli, un edificio che “sembra vecchio”. La facciata ventilata risponde a tutti e quattro insieme. Vediamo come, punto per punto, senza promesse esagerate.</p>

<h2>1. Perché d’estate la casa resta più fresca?</h2>
<p>Perché il sole scalda il rivestimento, non il muro. Dietro le lastre l’aria calda sale ed esce dall’alto, richiamando aria più fresca dal basso: è l’<strong>effetto camino</strong>. Una parte del calore viene così portata via prima di arrivare alle stanze. Al Sud, dove il problema è spesso il caldo più del freddo, è il vantaggio che si sente di più.</p>

<h2>2. E d’inverno?</h2>
<p>D’inverno lavora l’isolante, posato <strong>in modo continuo</strong> su tutta la parete, compresi pilastri e travi. Si riducono le dispersioni e i ponti termici, cioè i punti freddi dove si forma la condensa.</p>

<h2>3. Perché si parla di “muro che respira”?</h2>
<p>Perché il vapore che attraversa la parete trova l’intercapedine d’aria e viene portato via, invece di restare intrappolato. Intanto la pioggia battente si ferma sulle lastre. Risultato: parete più asciutta, meno condensa, meno muffe.</p>

<h2>4. Il muro dura di più?</h2>
<p>Sì, perché non è più esposto. Sole, pioggia, gelo e smog colpiscono il rivestimento, e la struttura lavora in condizioni più stabili.</p>

<h2>5. Cosa vuol dire “montaggio a secco”?</h2>
<p>Che non ci sono intonaci, rasature né tempi di asciugatura: staffe, montanti e lastre si avvitano, si agganciano o si incollano con sistemi industriali. Il cantiere dipende meno dal meteo e dall’abilità del singolo intonacatore, e il risultato è più regolare.</p>

<h2>6. Se si rompe una lastra?</h2>
<p>Si cambia <strong>solo quella</strong>. Ogni lastra è fissata da sola alla sottostruttura: niente rappezzi visibili come sull’intonaco.</p>

<h2>7. Quanto dura?</h2>
<p>I rivestimenti per facciata ventilata (ceramica, fibrocemento, WPC, alluminio composito) sono progettati per stare all’esterno per decenni, resistendo a raggi UV, acqua e sbalzi di temperatura. La durata reale dipende da materiale, progetto e qualità della posa.</p>

<h2>8. Cambia davvero l’aspetto dell’edificio?</h2>
<p>È spesso il motivo per cui la si sceglie. Con la ceramica si ottengono superfici effetto pietra, marmo, cemento, resina o tinta unita; con il WPC l’effetto legno; con l’alluminio composito superfici metalliche e forme nette. Un condominio anni ’70 può diventare un edificio contemporaneo.</p>

<h2>Quando la facciata ventilata non conviene</h2>
<ul>
  <li><strong>Budget molto ridotto</strong> e obiettivo solo invernale: un cappotto tradizionale costa meno.</li>
  <li><strong>Pochissimo spazio</strong> sul fronte (confini, marciapiedi stretti): il sistema aggiunge spessore.</li>
  <li><strong>Muro molto degradato</strong> dove gli ancoraggi non tengono: va prima risanato il supporto.</li>
</ul>

<h2>In sintesi</h2>
<table>
  <tr><th>Problema</th><th>Cosa fa la facciata ventilata</th></tr>
  <tr><td>Stanze calde d’estate</td><td>L’intercapedine porta via parte del calore</td></tr>
  <tr><td>Dispersioni d’inverno</td><td>Isolante continuo, meno ponti termici</td></tr>
  <tr><td>Umidità e muffe</td><td>Pioggia fermata dalle lastre, vapore smaltito</td></tr>
  <tr><td>Intonaco che si stacca</td><td>Non c’è più intonaco esterno esposto</td></tr>
  <tr><td>Edificio datato</td><td>Nuovo rivestimento, nuova immagine</td></tr>
</table>
`,
    faq: [
      ["Qual è il vantaggio principale della facciata ventilata?", "L’intercapedine d’aria tra isolante e rivestimento: d’estate porta via parte del calore del sole e tutto l’anno aiuta la parete a restare asciutta. È ciò che la distingue da intonaco e cappotto."],
      ["La facciata ventilata fa risparmiare in bolletta?", "Sì: l’isolante continuo riduce le dispersioni d’inverno e l’intercapedine riduce il calore che entra d’estate, quindi serve meno energia per riscaldare e raffrescare. Quanto si risparmia dipende dall’edificio e dallo spessore dell’isolante."],
      ["Quali sono gli svantaggi della facciata ventilata?", "Costa di più di intonaco e cappotto all’inizio, aggiunge spessore alla facciata e richiede progettazione e posa specializzate."],
      ["Si può fare su un edificio esistente?", "Sì, è uno degli usi più frequenti: si ancora al muro esistente senza demolirlo, dopo aver verificato la tenuta degli ancoraggi con la prova di estrazione."],
    ],
  },
  {
    slug: "facciata-ventilata-risparmio-energetico",
    bozza: true,
    titolo: "Facciata ventilata e risparmio energetico: come funziona d’estate e d’inverno",
    descrizione: "Come la facciata ventilata riduce i consumi: l’effetto camino contro il caldo estivo, l’isolante continuo contro le dispersioni invernali. Spiegato semplice.",
    data: "2026-12-28",
    categoria: "Guide",
    foto: "facciata-ventilata-effetto-camino.jpg",
    didascalia: "Immagine illustrativa",
    alt: "Sezione di una facciata ventilata: muro, isolante, intercapedine d’aria, montanti e lastre ceramiche",
    breve: "La facciata ventilata fa risparmiare energia in due modi. D’estate l’aria nell’intercapedine si scalda, sale ed esce dall’alto (effetto camino), portando via parte del calore del sole prima che arrivi al muro. D’inverno l’isolante, posato in continuo anche su pilastri e travi, riduce dispersioni e ponti termici. Il risultato è una casa più stabile in temperatura tutto l’anno.",
    corpo: `
<p>Quando si parla di risparmio energetico si pensa quasi sempre al riscaldamento. Ma in Campania, come in tutto il Sud, una parte importante dei consumi arriva d’estate, dai condizionatori. La facciata ventilata è uno dei pochi interventi sull’involucro che lavora bene in <strong>entrambe le stagioni</strong>.</p>

<h2>Cos’è l’effetto camino?</h2>
<p>È il movimento naturale dell’aria dietro il rivestimento. Il sole scalda le lastre, l’aria nell’intercapedine si scalda a sua volta, diventa più leggera e sale, uscendo dall’alto. Dal basso entra aria più fresca. Questo ricambio continuo porta via una parte del calore prima che raggiunga isolante e muro.</p>

<h2>Come lavora d’estate?</h2>
<ul>
  <li>Il <strong>rivestimento fa da schermo</strong>: il muro non è colpito direttamente dal sole.</li>
  <li>L’<strong>aria in movimento</strong> smaltisce parte del calore accumulato dalle lastre.</li>
  <li>L’<strong>isolante</strong> rallenta il calore residuo.</li>
</ul>
<p>Le pareti esposte a sud e a ovest, quelle che d’estate “bollono” nel pomeriggio, sono quelle dove la differenza si sente di più.</p>

<h2>Come lavora d’inverno?</h2>
<ul>
  <li>L’<strong>isolante continuo</strong> copre tutta la parete, compresi pilastri, travi e solette, che sono i punti da cui il calore scappa di più.</li>
  <li>Si riducono i <strong>ponti termici</strong>: meno pareti fredde, meno condensa negli angoli.</li>
  <li>Il muro resta dal lato caldo dell’isolante e <strong>accumula calore</strong>, rendendo la temperatura interna più stabile.</li>
</ul>

<h2>Facciata ventilata, cappotto e intonaco: cosa cambia per l’energia?</h2>
<table>
  <tr><th></th><th>Intonaco tradizionale</th><th>Cappotto termico</th><th>Facciata ventilata</th></tr>
  <tr><td>Isolamento invernale</td><td>Scarso</td><td>Buono</td><td>Buono</td></tr>
  <tr><td>Protezione dal caldo estivo</td><td>Scarsa</td><td>Media</td><td>Buona (effetto camino)</td></tr>
  <tr><td>Gestione dell’umidità</td><td>Dipende dal muro</td><td>Richiede posa molto accurata</td><td>Buona (intercapedine ventilata)</td></tr>
</table>
<p>A parità di isolante, la differenza tra cappotto e facciata ventilata si vede soprattutto d’estate.</p>

<h2>Da cosa dipende quanto si risparmia?</h2>
<ul>
  <li><strong>Spessore e tipo di isolante</strong>, scelti nel progetto energetico.</li>
  <li><strong>Zona climatica</strong>: nell’entroterra (Irpinia, Sannio) pesa di più l’inverno, sulla costa l’estate.</li>
  <li><strong>Esposizione</strong> delle facciate e quantità di finestre.</li>
  <li><strong>Stato di partenza</strong> dell’edificio: più è disperdente, più si guadagna.</li>
</ul>

<h2>Falsi miti</h2>
<ul>
  <li><strong>“L’aria nell’intercapedine raffredda la casa d’inverno.”</strong> No: l’intercapedine è all’esterno dell’isolante, il calore della casa è trattenuto dall’isolante.</li>
  <li><strong>“Serve solo al Nord.”</strong> Al contrario: al Sud il comfort estivo è uno dei motivi principali per sceglierla.</li>
</ul>
`,
    faq: [
      ["La facciata ventilata isola anche d’estate?", "Sì: oltre all’isolante, l’aria che scorre nell’intercapedine porta via parte del calore del sole prima che arrivi al muro, quindi le stanze si scaldano meno."],
      ["L’intercapedine d’aria fa perdere calore d’inverno?", "No: l’intercapedine si trova all’esterno dell’isolante. Il calore della casa è trattenuto dall’isolante, che resta asciutto e protetto."],
      ["Quanto isolante si mette in una facciata ventilata?", "Lo spessore si decide nel progetto energetico, in base alla zona climatica e all’edificio. Il sistema permette spessori diversi senza cambiare il rivestimento."],
      ["Cos’è l’effetto camino?", "È il movimento naturale dell’aria nell’intercapedine: l’aria scaldata dal sole sale ed esce in alto, mentre aria più fresca entra dal basso, portando via parte del calore."],
    ],
  },
  {
    slug: "facciata-ventilata-umidita-condensa",
    bozza: true,
    titolo: "Muffa e umidità sui muri: come aiuta la facciata ventilata",
    descrizione: "Perché sui muri si formano condensa e muffa e come la facciata ventilata aiuta: pioggia fermata dalle lastre, vapore smaltito dall’intercapedine, meno punti freddi.",
    data: "2026-12-28",
    categoria: "Guide",
    foto: "facciata-ventilata-pioggia.jpg",
    didascalia: "Immagine illustrativa",
    alt: "Pioggia su una facciata ventilata in lastre ceramiche con l’intercapedine d’aria visibile nel giunto",
    breve: "La facciata ventilata aiuta contro umidità e muffa perché agisce sulle tre cause più comuni: ferma la pioggia battente sulle lastre, lascia uscire il vapore della casa attraverso l’intercapedine d’aria e, con l’isolante continuo, riduce i punti freddi dove il vapore diventa condensa. Non risolve invece l’umidità che sale dal terreno, che va trattata alla base del muro.",
    corpo: `
<p>Macchie scure negli angoli, odore di chiuso, intonaco che si gonfia e si sfoglia all’esterno. Sono problemi diffusi, soprattutto negli edifici costruiti tra gli anni ’60 e ’90. Prima di capire come aiuta la facciata ventilata, conviene capire <strong>da dove arriva l’acqua</strong>.</p>

<h2>Da dove arriva l’umidità in un muro?</h2>
<table>
  <tr><th>Causa</th><th>Come si riconosce</th><th>La facciata ventilata aiuta?</th></tr>
  <tr><td>Pioggia battente</td><td>Macchie sulle pareti più esposte, peggio dopo i temporali</td><td>Sì: le lastre fermano l’acqua</td></tr>
  <tr><td>Condensa</td><td>Muffa negli angoli, dietro i mobili, vicino a pilastri e travi; peggio d’inverno</td><td>Sì: meno punti freddi e vapore smaltito</td></tr>
  <tr><td>Risalita dal terreno</td><td>Macchie e sali nella parte bassa dei muri, al piano terra</td><td>Aiuta ad asciugare, ma va risolta alla base</td></tr>
  <tr><td>Perdite di impianti</td><td>Macchie localizzate, anche d’estate</td><td>No: va riparato l’impianto</td></tr>
</table>

<h2>Perché si forma la condensa?</h2>
<p>In casa produciamo vapore: cucinando, facendo la doccia, respirando. Quando l’aria umida incontra una superficie fredda, il vapore torna acqua. I punti più freddi di un muro non isolato sono pilastri, travi e angoli: è lì che compare la muffa.</p>

<h2>Come risponde la facciata ventilata?</h2>
<ol>
  <li><strong>Ferma la pioggia</strong>: l’acqua battente scorre sulle lastre e non arriva né al muro né all’isolante.</li>
  <li><strong>Scalda i punti freddi</strong>: l’isolante continuo copre pilastri e travi, quindi le superfici interne restano più calde e la condensa si forma più difficilmente.</li>
  <li><strong>Fa uscire il vapore</strong>: il vapore che attraversa la parete arriva nell’intercapedine e viene portato via dall’aria in movimento, invece di accumularsi.</li>
</ol>

<h2>Cosa cambia dentro casa?</h2>
<ul>
  <li>Meno muffa negli angoli e dietro gli armadi.</li>
  <li>Pareti interne meno fredde al tatto d’inverno.</li>
  <li>Pitture e finiture interne che durano di più.</li>
</ul>

<h2>E fuori?</h2>
<p>Non c’è più un intonaco esterno esposto: niente intonaci che si gonfiano, si fessurano o si staccano per acqua e gelo. Il muro lavora protetto.</p>

<h2>Prima dell’intervento: cosa controllare</h2>
<ul>
  <li>Da dove arriva davvero l’umidità (vedi la tabella sopra).</li>
  <li>Se c’è risalita dal terreno, va trattata alla base del muro.</li>
  <li>Se la casa è poco aerata, conviene migliorare anche il ricambio d’aria interno.</li>
</ul>
<p>Per questo, prima del progetto, si fa sempre un sopralluogo.</p>
`,
    faq: [
      ["La facciata ventilata elimina la muffa?", "Agisce sulle cause più comuni, cioè pareti fredde, condensa e pioggia battente, e aiuta il muro ad asciugarsi. Se la muffa dipende da umidità di risalita o da scarsa aerazione interna, vanno risolte anche quelle."],
      ["L’isolante si bagna con la pioggia?", "No: le lastre fermano la pioggia battente e l’aria che scorre nell’intercapedine tiene l’isolante asciutto."],
      ["La facciata ventilata risolve l’umidità di risalita?", "No: aiuta la parete ad asciugarsi, ma l’umidità che sale dal terreno va trattata alla base del muro con interventi specifici."],
      ["Perché la muffa compare negli angoli?", "Perché angoli, pilastri e travi sono i punti più freddi del muro: lì il vapore della casa si trasforma in condensa. L’isolante continuo della facciata ventilata riduce questi punti freddi."],
    ],
  },
  {
    slug: "rivestimenti-facciata-ventilata-quale-scegliere",
    bozza: true,
    titolo: "Ceramica, fibrocemento, WPC o alluminio composito: quale rivestimento scegliere",
    descrizione: "Ceramica, fibrocemento, WPC e alluminio composito a confronto per la facciata ventilata: aspetto, punti di forza e quando scegliere ciascuno.",
    data: "2026-12-28",
    categoria: "Materiali",
    foto: "composito-a.jpg",
    alt: "Facciata ventilata con pannelli di alluminio composito",
    breve: "Per una facciata ventilata si sceglie di solito tra quattro rivestimenti. La ceramica è la più resistente e non assorbe acqua (effetto pietra, marmo, cemento, resina o tinta unita). Il fibrocemento ha un aspetto materico e opaco. Il WPC dà l’effetto legno con poca manutenzione. L’alluminio composito è leggero e si piega in forme nette. La scelta dipende da estetica, edificio, esposizione e regole antincendio.",
    corpo: `
<p>Il rivestimento è la parte della facciata che si vede, ma non è solo una questione di gusto: cambia il peso sulla sottostruttura, il sistema di fissaggio, la manutenzione e, negli edifici più alti, le regole antincendio da rispettare. Ecco come orientarsi.</p>

<h2>Il confronto in una tabella</h2>
<table>
  <tr><th></th><th>Ceramica</th><th>Fibrocemento</th><th>WPC</th><th>Alluminio composito</th></tr>
  <tr><td>Aspetto</td><td>Pietra, marmo, cemento, resina, tinta unita</td><td>Materico, opaco</td><td>Legno</td><td>Metallico, colori pieni</td></tr>
  <tr><td>Punto di forza</td><td>Resistenza, non assorbe acqua</td><td>Superfici naturali</td><td>Calore del legno senza verniciature</td><td>Leggerezza, pieghe e sagome</td></tr>
  <tr><td>Manutenzione</td><td>Minima</td><td>Bassa</td><td>Bassa (pulizia)</td><td>Bassa</td></tr>
  <tr><td>Fissaggi tipici</td><td>Incollaggio strutturale, aggancio meccanico</td><td>Aggancio meccanico, rivettatura</td><td>Aggancio meccanico, rivettatura</td><td>Aggancio meccanico</td></tr>
  <tr><td>Ideale per</td><td>Condomìni, edifici pubblici, zone esposte</td><td>Residenziale e terziario contemporaneo</td><td>Ville, inserti, logge</td><td>Commerciale, direzionale, forme particolari</td></tr>
</table>

<h2>Quando scegliere la ceramica?</h2>
<p>Quando la priorità è la <strong>durata senza pensieri</strong>. Le lastre in gres porcellanato e le ultracompatte praticamente non assorbono acqua, resistono a gelo, sole, smog e agenti chimici, non sono combustibili e si puliscono facilmente. È la scelta più diffusa per condomìni ed edifici pubblici.</p>

<h2>Quando scegliere il fibrocemento?</h2>
<p>Quando si vuole un’architettura <strong>sobria e contemporanea</strong>, con superfici opache e materiche, in lastre o doghe. È lavorabile in cantiere e resiste bene agli agenti atmosferici.</p>

<h2>Quando scegliere il WPC?</h2>
<p>Quando si vuole l’<strong>effetto legno</strong> senza la manutenzione del legno naturale. Il WPC è un composito di fibre di legno e polimeri: non va verniciato periodicamente. Ideale per ville, inserti e porzioni di facciata.</p>

<h2>Quando scegliere l’alluminio composito?</h2>
<p>Quando servono <strong>forme nette e superfici metalliche</strong>: spigoli, cassette, sagome, insegne integrate. È leggero e piano. Il tipo di pannello va scelto anche in base alle regole antincendio dell’edificio.</p>

<h2>Si possono combinare?</h2>
<p>Sì, ed è frequente: ceramica sulle superfici principali e WPC o alluminio composito su ingressi, logge o volumi in risalto. Il progetto coordina sottostrutture e fissaggi.</p>

<h2>Tre domande per decidere</h2>
<ol>
  <li><strong>Che aspetto voglio?</strong> Pietra, legno, metallo o tinta unita.</li>
  <li><strong>Com’è l’edificio?</strong> Altezza, esposizione, costa o entroterra, regole antincendio.</li>
  <li><strong>Quanta manutenzione accetto</strong> nei prossimi anni?</li>
</ol>
`,
    faq: [
      ["Qual è il rivestimento più resistente per facciata ventilata?", "La ceramica (gres porcellanato e lastre ultracompatte): non assorbe acqua, resiste a gelo, sole e agenti chimici e non è combustibile."],
      ["Si possono combinare più materiali sulla stessa facciata?", "Sì: ad esempio ceramica sulle superfici principali e WPC o alluminio composito su inserti, logge o ingressi. Il progetto coordina sottostrutture e fissaggi."],
      ["Il WPC richiede manutenzione?", "Molta meno del legno naturale: non va verniciato periodicamente, basta una pulizia ordinaria."],
      ["Il rivestimento cambia la sottostruttura?", "Sì: peso e formato delle lastre determinano staffe, montanti e sistema di fissaggio. Per questo il rivestimento si sceglie insieme al progetto."],
    ],
  },
];
