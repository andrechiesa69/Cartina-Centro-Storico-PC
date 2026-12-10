/* =====================================================================
   DATI DEL PROGETTO  —  questo è l'unico file da modificare per
   aggiungere monumenti, modelli 3D e schede. Non serve ricompilare nulla.

   n      = numero mostrato nella barra
   nome   = nome del monumento
   model  = nome del file .glb caricato nel repository (null = non ancora pronto)
   scheda = testo della scheda (vedi SCHEDE qui sotto)  (null = non ancora pronta)
   pos    = posizione sulla mappa, in PIXEL dell'immagine originale
            "Piacenza mappa trasparente" (2240 x 1570). [x, y] partendo
            dall'angolo in alto a sinistra. null = posizione da definire.
            Suggerimento: apri la pagina con  ?debug=1  alla fine dell'indirizzo,
            tocca la mappa in AR e ti dirà le coordinate del punto toccato.
   scala  = (facoltativo) moltiplicatore di grandezza del singolo modello
   ruota  = (facoltativo) rotazione in gradi del modello sulla mappa
   inclinazione = (facoltativo) inclinazione verso il telefono solo per quel modello
   ===================================================================== */

window.CONFIG = {
  mappaImmagine: 'Piacenza_mappa_trasparente.png',
  mappaPixel: [2240, 1570],     // dimensioni originali della mappa (per "pos")
  targetMind: 'targets.mind?v=6', // cambia il numero quando aggiorni il file
  // targets.mind contiene QUATTRO target, una pagina alla volta (ogni pagina è piatta,
  // quindi si aggancia meglio di tutta la doppia pagina, piegata al centro):
  //   0-1 = pagina sinistra e destra ricavate dal PDF originale (nitide)
  //   2-3 = pagina sinistra e destra ricavate dalla foto della brochure
  // Basta riconoscerne uno. box = [x, y, larghezza, altezza] in pixel della foto
  // della doppia pagina (490 x 432), nello stesso ordine in cui sono in targets.mind.
  targetPixel: [490, 432],
  targets: [
    { box: [0, 0, 240, 432] },   // pagina sinistra (PDF)
    { box: [240, 0, 250, 432] }, // pagina destra (PDF)
    { box: [0, 0, 240, 432] },   // pagina sinistra (foto)
    { box: [240, 0, 250, 432] }  // pagina destra (foto)
  ],
  risoluzioneFotocamera: [1280, 720], // più dettagli = aggancio migliore (telefoni molto vecchi: [640, 480])
  larghezzaMappa: 1.031,        // larghezza mappa in AR (1 = larghezza della pagina inquadrata)
  spostamentoMappa: [0.074, -0.014], // [x, y]: così combacia con la mappa stampata
  opacitaVelo: 0.5,             // velo nero sotto la mappa (0 = invisibile, 1 = nero pieno)
  grandezzaModelli: 0.24,       // ingombro dei modelli 3D rispetto alla mappa
  inclinazioneModelli: 35,      // gradi: quanto i modelli si inclinano verso il telefono (0 = dritti)
  tenutaDopoPerdita: 2,         // secondi in cui la mappa resta visibile se la cartina si perde un attimo
  tenutaConGiroscopio: 5,       // idem, quando il giroscopio è attivo (la mappa resta ferma sul tavolo)
  stabilita: 1.5,               // 1 = normale, 2 = più ferma (ma segue un po' più lentamente)
  usaGiroscopio: true,          // usa il sensore di movimento del telefono per stabilizzare
  ritardoGiroscopio: 0.05,      // secondi: allinea il giroscopio al ritardo del video
  scattiDaIgnorare: 4,          // fotogrammi "strani" consecutivi da ignorare prima di seguirli
  luceModelli: 1.0,             // luminosità dei modelli 3D (1 = normale, 1.3 = più chiari)
  zoomMin: 0.7,
  zoomMax: 4
};

/* ---- SCHEDE INFORMATIVE (testo HTML: <p>paragrafo</p>, <strong>grassetto</strong>, <ul><li>elenco</li></ul>) ---- */
var SCHEDE = {};

SCHEDE[1] = `
<p><strong>Piazza Cavalli</strong> è la piazza principale e il cuore storico di Piacenza (un tempo chiamata Piazza Grande), famosa soprattutto per le due monumentali statue equestri barocche dei duchi Farnese.</p>
<p><strong>Cosa vedere nella piazza</strong></p>
<ul>
<li><p><strong>I Cavalli del Mochi:</strong> Due statue equestri in bronzo realizzate da Francesco Mochi tra il 1612 e il 1628 che raffigurano i duchi <strong>Alessandro</strong> e <strong>Ranuccio Farnese</strong>. È proprio grazie a loro che la piazza ha preso il nome attuale.</p></li>
<li><p><strong>Palazzo Gotico (Palazzo Pubblico):</strong> L'antico palazzo comunale in marmo rosa e cotto risalente alla fine del Duecento, con la torre civica al centro.</p></li>
<li><p><strong>Palazzo del Governatore:</strong> Edificio settecentesco progettato da Lotario Tomba (completato nel 1787), oggi sede della Camera di Commercio.</p></li>
<li><p><strong>Chiesa di San Francesco:</strong> Poco distante sul lato della piazza, completa il nucleo monumentale storico.</p></li>
</ul>
<p><strong>Dettagli e curiosità</strong></p>
<ul>
<li><p><strong>La riga sul selciato:</strong> Non è il 45° parallelo come vuole una credenza popolare, ma una linea nord-sud legata alla meridiana progettata dall'astronomo Gianfrancesco Barattieri nel XVIII secolo.</p></li>
<li><p><strong>Vita e mercati:</strong> È il punto di ritrovo principale della città, animato da locali all'aperto, dai mercati settimanali (martedì e sabato) e dai mercatini natalizi nel periodo delle feste.</p></li>
<li><p><strong>Come arrivare:</strong> Si trova in area pedonale/ZTL nel centro storico, a circa 100 metri dalle fermate dei bus di Piazza Garibaldi e a circa 1,3 km dalla stazione ferroviaria.</p></li>
</ul>
`;

SCHEDE[3] = `
<p>Il <a href="https://www.comune.piacenza.it/it/vivere/palazzo-del-collegio-dei-mercanti"><strong>Palazzo del Collegio dei Mercanti</strong></a> (noto anche come Palazzo dei Mercanti) è un edificio barocco situato in Piazza Cavalli, 2 a Piacenza, accanto al Palazzo Gotico, ed è sede dell'Amministrazione comunale dal XIX secolo.</p>
<p><strong>Dettagli principali</strong></p>
<ul>
<li><p><strong>Storia e architettura:</strong> Costruito tra il <strong>1676 e il 1697</strong> su progetto di Angelo Caccialupi per volere del Collegio dei Mercanti. Si sviluppa su tre piani con un portico al piano terra caratterizzato da colonne binate e archi a tutto sesto. [<a href="https://www.turismopiacenza.it/itinerari/piacenza/palazzi/palazzo-dei-mercanti/">1</a>]</p></li>
<li><p><strong>Indirizzo:</strong> Piazza Cavalli, 2 (con accesso ascensore da Vicolo P. Cagnano tramite portineria durante l'apertura).</p></li>
<li><p><strong>Orari indicativi degli uffici:</strong> Lun–Gio 8:30–13:00 e 15:00–17:30; Mar, Mer, Ven 8:30–13:00. Per info turistiche e itinerari in città puoi consultare anche <a href="https://www.turismopiacenza.it/itinerari/piacenza/palazzi/palazzo-dei-mercanti/"><strong>Turismo Piacenza</strong></a>.</p></li>
</ul>
`;

SCHEDE[4] = `
<p>Il <strong>Palazzo del Governatore</strong> affaccia su <a href="https://visitpiacenza.it/arte-e-cultura/piazza-dei-cavalli/">Piazza dei Cavalli</a>, la piazza principale di Piacenza. Il suo nome deriva dal fatto che fu sede fino al 1860 degli <strong>uffici del governatore della città</strong>.</p>
<p>L’<a href="https://catalogo.beniculturali.it/detail/ArchitecturalOrLandscapeHeritage/0800243836">edificio</a> attuale venne costruito su un’area che in precedenza aveva ospitato la residenza dei commissari dei duchi sforzeschi e, successivamente, degli Anziani del Governo.<br />
Nel 1787, a seguito della selciatura della piazza, si decise di ricostruire il complesso architettonico affidandone il progetto all’architetto <strong>Lotario Tomba</strong> (Sarmato 1749–1823), già autore del progetto del Teatro Municipale e della sistemazione del coro di S. Maria di Campagna.<br />
Nel complesso il palazzo ha uno sviluppo orizzontale e presenta uno <strong>stile neo-classico</strong>, tipico dell’architetto Tomba</p>
<p>Sulla facciata si trovano una <strong>meridiana solare</strong> e un <strong>calendario perpetuo</strong>, installati nel 1793 da G. F. Barattieri di S. Pietro, fisico piacentino studioso di Newton e di meccanica.</p>
<p>Attualmente il Palazzo del Governatore ospita la <strong>Camera di Commercio</strong>.<br />
E’ possibile visitare il cortile interno.</p>
`;

SCHEDE[5] = `
<p>Costruita <strong>tra il 1278 e il 1363</strong> per volontà del ghibellino Umbertino Landi, è in <strong>stile gotico lombardo</strong> con facciata in cotto.</p>
<p><strong>La storia della Chiesa di San Francesco</strong></p>
<p>Incaricati della costruzione, i Frati Minori in breve tempo edificarono la chiesa e il monastero annesso.<br />
La chiesa si arricchì di opere d’arte e il convento raggiunse dimensioni tanto ragguardevoli che risulta che nell’Ottocento occupasse tutta piazzetta Plebiscito.<br />
Il monastero era costituito da tre chiostri con relativi giardini.<br />
Durante il periodo napoleonico la chiesa rimase quasi sempre aperta conservando la sua funzione, a parte una breve parentesi in cui divenne prima magazzino e poi ospedale.<br />
Successivamente fu restituita ai religiosi, che però nel 1810 la lasciarono definitivamente.<br />
L’evento più importante che si è svolto in questa chiesa è stata la proclamazione, avvenuta con <strong>plebiscito</strong> nel <strong>1848</strong>, dell’annessione di Piacenza al Regno di Sardegna.</p>
<p>La chiesa conserva all’interno sepolture, dipinti, sculture e resti di affreschi del XIV e XV secolo. Notevole il compianto su Cristo Morto nella cappella absidale, opera di Luca Reti (XVII sec.). La cappella dell’Immacolata Concezione presenta opere di Giovanni Battista Trotti detto “Il Malosso” (1597). Nella cupola si può scorgere la Vergine incoronata alla presenza della Santissima Trinità, in un cielo di nuvole arricchito da numerosissime figure ritratte con cromie squillanti e in pose scorciate, tipiche della Maniera.</p>
<p><strong>INDIRIZZO</strong><br />
Piazza Cavalli, 68</p>
<p><strong>LOCALITA'</strong><br />
<a href="https://visitpiacenza.it/localita/piacenza/">Piacenza</a></p>
<p><strong>CHIUSURA SETTIMANALE</strong><br />
Aperto tutti i giorni</p>
<p><strong>ORARIO</strong></p>
<p>Lunedì-Sabato: 9-12/16-18 (al pomeriggio l’orario può subire variazioni)<br />
Domenica: 9.30-12/16-18</p>
<p><strong>TELEFONO</strong></p>
<p>+39 0523 321988</p>
`;

SCHEDE[6] = `
<p>La <strong>cattedrale o duomo di <a href="https://visitpiacenza.it/localit%C3%A0/piacenza">Piacenza</a></strong> è dedicata a Santa Maria Assunta e Santa Giustina, si tratta di un importante esempio di architettura romanica in Italia, è stata costruita tra l’anno 1122 e il 1233.</p>
<p><strong>L’architettura esterna del Duomo di Piacenza</strong></p>
<p>La costruzione del campanile, invece,  si protrasse sino al 1333 e nel 1341 collocarono alla sua sommità la scultura in rame dorato raffigurante un angelo detta <em>Angil dal Dom</em>, ancora oggi presente in loco. L’edificio religioso ha una grandiosità dai tratti semplici e maestosi, improntata ad una austera ed equilibrata eleganza artistica.<br />
La facciata a capanna, di arenaria e marmo rosa di Verona, presenta tre portali con bassorilievi, alcuni dei quali opera di allievi di Wiligelmo e Nicolò.</p>
<p><strong>L’architettura interna e la decorazione del Duomo di Piacenza</strong></p>
<p>L’interno è a croce latina, con tre navate divise da venticinque massicci pilastri. Il transetto è anch’esso suddiviso in tre navate e all’incrocio c’è il tiburio ottagonale, decorato con affreschi secenteschi.</p>
<p>All’interno, sono da segnalare: le <strong>formelle</strong> delle corporazioni medioevali (che parteciparono economicamente alla costruzione del duomo), i magnifici affreschi absidali di <strong>Camillo Procaccini e Ludovico Carracci</strong> (XVII sec.), la cappella del Battistero con vasca paleocristiana.</p>
<p>La cripta a croce greca, con 108 colonnine romaniche, conserva le venerate reliquie di <strong>Santa Giustina</strong> (compatrona di Piacenza insieme a Sant’Antonino), alla quale era dedicata la prima cattedrale distrutta dal terremoto del 1117.</p>
<p><strong>La cupola e gli affreschi di Morazzone e Guercino</strong></p>
<p>La <strong>Cupola del Guercino</strong>, dipinta da uno dei massimi artisti emiliani di tutti i tempi, si trova all’interno del Duomo di Piacenza.</p>
<p>Giovanni Francesco Barbieri, noto come il <strong>Guercino</strong>, nacque a Cento nel 1591 e visse gran parte della sua vita a Bologna. L’artista emiliano è una figura con pochi tratti folcloristici – se non fosse per quel suo <strong>strabismo</strong> che gli consegnò il soprannome con cui lo conosciamo – ma non per questo poco amata dal grande pubblico.</p>
<p>A Piacenza il Guercino realizzò uno dei suoi capolavori, affrescando <strong>tra il 1626 e 1627</strong> la <strong>cupola del Duomo</strong>. Si tratta di un lavoro monumentale, di grande respiro.<br />
Qui Pier Francesco Mazzucchelli detto il Morazzone iniziò a dipingere i <strong>Profeti</strong> nel 1625, ma morì dopo aver ultimato solamente i primi due spicchi. Nel 1626 gli subentrò il Guercino, che completò gli altri sei scomparti della cupola (i profeti <em>Aggeo</em>, <em>Osea</em>, <em>Zaccaria</em>, <em>Ezechiele</em>, <em>Michea</em>, <em>Geremia</em>), le lunette in cui si alternano episodi dell’<strong>infanzia di Gesù</strong> a otto affascinanti <strong>Sibille</strong> e il fregio del tamburo.</p>
<p>Dal momento che dal basso gli affreschi si stagliano talmente lontani che diventa quasi impossibile apprezzarli a dovere, per valorizzare e rendere più avvicinabili i profeti e le sibille è stata realizzata, in occasione dell’evento Guercino a Piacenza, la salita in quota all’interno della Cupola che rimane tutt’oggi fruibile.</p>
<p><strong>Informazioni pratiche:</strong><br />
Altezza massima del percorso (cupola): 27 metri<br />
Numero di gradini in salita: 136.</p>
<p>L’accesso per la salita alla cupola si trova in via Prevostura 7, sul retro della Cattedrale dove si accede al <a href="https://visitpiacenza.it/arte-e-cultura/museo-kronos-e-cupola-del-guercino/">Museo Kronos</a>.</p>
<p><strong>INDIRIZZO</strong><br />
Piazza Duomo, 33</p>
<p><strong>LOCALITA'</strong><br />
<a href="https://visitpiacenza.it/localita/piacenza/">Piacenza</a></p>
<p><strong>CHIUSURA SETTIMANALE</strong><br />
Aperto tutti i giorni</p>
<p><strong>ORARIO</strong></p>
<p>Tutti i giorni: 8.30-12.30/15.30-19.30<br />
Sabato: 8.30-19.30</p>
<p><strong>TELEFONO</strong></p>
<p>+39 0523 340770</p>
<p><strong>SITO WEB</strong></p>
<p><a href="https://piacenzapace.it/davedere/cattedrale-di-piacenza/">piacenzapace.it/davedere/cattedrale-di-piacenza/</a></p>
`;

SCHEDE[20] = `
<p>La <a href="https://riccioddi.it/"><strong>Galleria d'Arte Moderna Ricci Oddi</strong></a> si trova a Piacenza in Via San Siro, 13 ed è uno dei principali musei d'arte moderna dell'Ottocento e del Novecento in Italia.</p>
<p><strong>Informazioni pratiche</strong></p>
<ul>
<li><p><strong>Indirizzo:</strong> Via San Siro, 13 – 29121 Piacenza (PC)</p></li>
<li><p><strong>Telefono:</strong> +39 0523 320742</p></li>
<li><p><strong>Orari abituali:</strong> martedì, mercoledì e giovedì 9:30–13:00; venerdì, sabato e domenica 9:30–18:00; chiuso il lunedì. <em></em></p></li>
<li><p><strong>Biglietti:</strong> intero 9 €; riduzioni disponibili (ad esempio 5 € per categorie ridotte e gratuità previste per alcune fasce o convenzioni).</p></li>
<li><p><strong>Servizi:</strong> audioguide bilingue gratuite accessibili anche tramite QR code, accesso disabili e percorsi rinnovati dopo gli interventi di riqualificazione.</p></li>
</ul>
<p><strong>Cosa vedere</strong></p>
<ul>
<li><p><strong>La collezione:</strong> nata dal lascito del collezionista Giuseppe Ricci Oddi (inaugurata nel 1931 nell'edificio progettato da Giulio Ulisse Arata), raccoglie centinaia di opere tra Ottocento e Novecento, con macchiaioli, divisionismo e pittura italiana del XX secolo (come Pellizza da Volpedo, Boccioni, Carrà, Casorati, Morandi).</p></li>
<li><p><strong>Il capolavoro:</strong> celeberrimo il <em>Ritratto di signora</em> di <strong>Gustav Klimt</strong> (trafugato nel 1997 e ritrovato nel 2019).</p></li>
</ul>
<p>Sito web:</p>
<p>https://riccioddi.it/</p>
`;

window.MONUMENTI = [
  { n: 1,  nome: 'Piazza Cavalli',                        model: '1_Piazza_cavalli.glb', scheda: SCHEDE[1],  pos: [985, 565] },
  { n: 2,  nome: 'Palazzo Gotico',                        model: '2_Palazzo_Gotico.glb', scheda: null,      pos: [918, 585] },
  { n: 3,  nome: 'Palazzo Mercanti',                      model: '3_Palazzo_mercanti.glb', scheda: SCHEDE[3],  pos: [870, 545] },
  { n: 4,  nome: 'Palazzo del Governatore',               model: '4_Palazzo_del_Governatore.glb', scheda: SCHEDE[4],  pos: [965, 510] },
  { n: 5,  nome: 'Basilica di San Francesco',             model: '5_Basilica_San_Francesco.glb', scheda: SCHEDE[5],  pos: [1035, 665] },
  { n: 6,  nome: 'Duomo',                                 model: '6_Duomo.glb', scheda: SCHEDE[6],  pos: [1222, 775] },
  { n: 7,  nome: 'Basilica di Sant’Antonino',        model: null,     scheda: null,      pos: [1075, 850] },
  { n: 8,  nome: 'Chiesa di San Savino',                  model: null,     scheda: null,      pos: [1435, 770] },
  { n: 9,  nome: 'Basilica di Santa Maria di Campagna',   model: null,     scheda: null,      pos: [155, 280] },
  { n: 10, nome: 'Chiesa di San Sisto',                   model: null,     scheda: null,      pos: [925, 180] },
  { n: 11, nome: 'Chiesa di San Sepolcro',                model: null,     scheda: null,      pos: null },
  { n: 12, nome: 'Chiesa di San Giovanni in Canale',      model: null,     scheda: null,      pos: null },
  { n: 13, nome: 'Palazzo Farnese',                       model: null,     scheda: null,      pos: [1140, 320] },
  { n: 14, nome: 'Monumento alla Lupa',                   model: '14_Monumento_alla_lupa.glb', scheda: null,      pos: [1650, 1020] },
  { n: 15, nome: 'Collegio Alberoni',                     model: null,     scheda: null,      pos: [1975, 1335] },
  { n: 16, nome: 'Teatro Municipale',                     model: '16_Teatro_Municipale.glb', scheda: null,      pos: [918, 850] },
  { n: 17, nome: 'Teatro Filodrammatici',                 model: null,     scheda: null,      pos: null },
  { n: 18, nome: 'Palazzo Mandelli',                      model: null,     scheda: null,      pos: null },
  { n: 19, nome: 'Palazzo Landi (Tribunale)',             model: null,     scheda: null,      pos: null },
  { n: 20, nome: 'Galleria d’Arte Moderna Ricci Oddi', model: '20_Galleria_Ricci_oddi.glb', scheda: SCHEDE[20], pos: [885, 945] },
  { n: 21, nome: 'Palazzo Costa',                         model: null,     scheda: null,      pos: null },
  { n: 22, nome: 'Biblioteca comunale Passerini Landi',   model: null,     scheda: null,      pos: null },
  { n: 23, nome: 'Palazzo Galli',                         model: null,     scheda: null,      pos: null },
  { n: 24, nome: 'Palazzo Rota Pisaroni',                 model: null,     scheda: null,      pos: null },
  { n: 25, nome: 'Palazzo Anguissola Cimafava Rocca',     model: null,     scheda: null,      pos: null },
  { n: 26, nome: 'Palazzo Malvicini Fontana',             model: null,     scheda: null,      pos: null },
  { n: 27, nome: 'Palazzo Anguissola da Grazzano',        model: null,     scheda: null,      pos: null },
  { n: 28, nome: 'Sala dei Teatini',                      model: null,     scheda: null,      pos: null }
];
