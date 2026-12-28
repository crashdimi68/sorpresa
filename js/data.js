// ============================================================
// CONFIGURAZIONE - modifica qui nome e testi generali
// ============================================================
const CONFIG = {
  partnerName: "Amore", // il nome della tua ragazza
  titolo: "Il Calendario dell'Avviky",
  sottotitolo: "Apri una decorazione al giorno fino a Natale",
};

// ============================================================
// SCHEDE INTRODUTTIVE (tutorial a flashcard)
// Vengono mostrate in automatico la prima volta che si apre il
// sito, e si possono rivedere in ogni momento col bottone
// circolare "Intro". Modifica pure i testi.
// ============================================================
const INTRO_CARDS = [
  {
    icon: "🎄",
    title: "메리 크리스마스 !!",
    text: "Beeeeenvenutaaaa amoremio!! Ho preparato questa sorpresina per aspettare insieme il Natale. (Spero di aver scritto bene il titolo sopra :D)",
  },
  {
    icon: "🗓️",
    title: "Cosa è questa cosa ?!",
    text: "So che ti starai chiedendo cosa sia tutto questo (non è vero ma stai al gioco daaaai). Ti presento: il Calendario dell'Avvento di Viky, o forse dovrei dire IL CALENDARIO DELL'AVVIKY !!",
    note: "(ma come il calendario dell'avviky)",
  },
  {
    icon: "🧩",
    title: "Come funziona ?",
    text: "Ok nomi discutibili a parte (anche se è bellissimo sto ridendo come un coglione da solo) ti spiego come funziona. Invece di fare il solito calendario con le caselle ho pensato di farlo più a modo mio, quindi le caselle saranno le palline dell'alberoooooo. Se Dio (e Claude) vuole, ogni giorno dovresti essere in grado di aprire una sola pallina, quella del giorno giusto (spero, prossimo ingegnere informatico btw :D)",
  },
  {
    icon: "🤫",
    title: "Niente spoiler (quasi) !!!",
    text: "Non ti dirò cosa ci sarà nelle caselle, però un piccolo spoiler devo fartelo... ci sono delle caselle (o palline) SPECIALI :)))",
  },
  {
    icon: "🏆",
    title: 'Definiamo "SPECIALI"',
    text: 'Come ben sai non sono per nulla una persona competitiva, ma per niente al mondo. Proprio per questo ho deciso che dentro alcune palline random ci saranno delle domande. Ah e per inciso: dal momento che io sono il creatore di questo giochino nessuno mi vieta di fare domande che possano andare dal "Quando ci siamo messi insieme" al "In che anno è stato scritto Le Naturales Quaestiones di Seneca" :D\nperò io fossi in te mi impegnerei parecchio nelle risposte...',
  },
  {
    icon: "📊",
    title: "La fucking temibile BARRA",
    text: 'Mi immagino la tua faccia a punto interrogativo leggendo il titolo, quindi ecco a te la risposta alla domanda: Che cos\'è sta BARRA ?\nBene, sotto l\'albero troverai una barra del punteggio, che ovviamente aumenterà in funzione delle risposte corrette che darai. Le risposte non potranno esser cambiate, una volta confermate sono irreversibili.',
  },
  {
    icon: "🎁",
    title: "Si ok ma tutto qui ?",
    text: "Ah amoremiograndeamorechemicredi, mi sono scordato forse di dirti un particolare. Questa barra diventerà forse il tuo peggior nemico di questo mese di Dicembre, perché da lei dipenderà il tuo regalo di Natale :D :D :D <3 <3 <3",
  },
  {
    icon: "🙈",
    title: "Riflessioni",
    text: "Forse penserai che sono un po' sadico, e che dare Claude premium in mano a me è un po' come dare un fucile carico in mano ad uno scimpanzè. Hai assolutamente ragione!",
  },
  {
    icon: "❤️",
    title: "TI AMO",
    text: "Divertiti patata!!!!! Puoi rivedere questo tutorial tutte le volte che vorrai basta cliccare sul tasto INTRO sotto alla tua amica barra. PS: Ti amo tantooooo",
  },
];

// ============================================================
// CONTENUTI DEI 24 GIORNI
//
// Ogni giorno puo' essere di due tipi:
//
// 1) type: "memory"  -> un ricordo/messaggio (come prima)
//    { day, title, type: "memory", message, image }
//
// 2) type: "quiz"    -> una domanda a risposta multipla, con
//    anche foto + ricordo se vuoi una casella "ibrida"
//    { day, title, type: "quiz", message (facoltativo, testo
//      sopra la domanda), image (facoltativo, come sopra),
//      quiz: { question, options:[...],
//      correctIndex, points, correctText, wrongText } }
//    "correctIndex" e' la posizione (0 = prima opzione, 1 =
//    seconda, ecc.) della risposta giusta dentro "options".
//    "points" sono i punti assegnati se risponde giusto.
//    "correctText"/"wrongText" sono facoltativi: il messaggio
//    mostrato dopo la risposta. Se li ometti viene usato quello
//    di default ("RISPOSTA ESATTA, AGGIUNGIAMO PUNTI ALLA
//    BARRA" / "RISPOSTA ERRATA, INIZIAMO MALE...").
//
// "image" e' opzionale: metti il percorso di una foto dentro
// la cartella img/ (es. "img/day01.jpg") oppure lascia null.
// ============================================================
// ------------------------------------------------------------
// ESEMPIO (giorni 1-4): cosi' puoi vedere come compilare i tuoi.
// Cambia pure testi, foto e domande con la vostra storia vera.
// ------------------------------------------------------------
const DAYS = [
  {
    day: 1, title: "ED ECCOCI SUBITO CON LA PRIMA DOMANDA", type: "quiz",
    message: "Primo giorno via il dente via il dolore, oggi è 1 dicembre e per iniziare siccome è il primo giorno andrò con una domanda davvero facile:",
    quiz: {
      question: "Cosa ti ho chiesto la prima volta che ti ho rivolto parola ?",
      options: [
        "Una penna",
        "Un Libro",
        "Una cosa che mi era caduta sotto la tua sedia",
        "Mezza Piotta visto che stavi vedendo i voli per le Maldive e pensavo fossi figlia boh di un qualche sceicco ?",
      ],
      correctIndex: 1,
      points: 10,
    },
  },
  {
    day: 2, title: "Giorno 2", type: "memory",
    message: "Tranquilla tranquilla, niente domanda. Oggi pallina ricordo!!!! Ti ricordi questa foto?? Da quanto è che non la vedevi ? Ci tenevo a darti qualche dato su questa foto: è stata scattata il 30 gennaio 2024, più precisamente alle 17:17 e ricordo ancora benissimo il sorriso di Rita quando ci ha chiesto di farci una foto. Da questa foto sono passati esattamente 1037 giorni = 24 888 ore = 1 493 280 minuti = 89 596 800 secondi... più di 89 milioni di secondi fa !!!!",
    image: "img/day02.jpg",
  },
  {
    day: 3, title: "Giorno 3 - Quiz", type: "quiz",
    message: "Oggi pallina ibrida, ricordo + quiz !!! Questa foto risale al lontano 29 febbraio 2024 in quel di Trastevere alle 23:52 e ci porta direttamente alla domanda del giorno :)",
    image: "img/day03.jpg",
    quiz: {
      question: "Da lì a poco cosa sarebbe successo:",
      options: [
        "Niente di eclatante e degno di nota",
        "Tommaso si sarebbe dichiarato a Giulia",
        "Samu avrebbe fatto a botte con un bangladino perché a detta sua lo guardava male",
        "Viky Spolliciate",
      ],
      correctIndex: 3,
      points: 10,
    },
  },
  {
    day: 4, title: "Pallina curiosità", type: "memory",
    message: "Oggi pallina soft, ti racconto una pillola di curiosità sul mio Natale. Da bambino mi divertivo troppo a fare il presepe, ma oltre a quello che facevamo a casa immenso ne facevo sempre uno mio che volevo tenere praticamente tutto l'anno. Questa fissa mi è presa con un calendario dell'avvento dei Playmobil, dove ogni casella era un pezzo del presepe. Quindi amore preparati perché un domani nella nostra futura casa, qualora volessi fare il presepe, andrò a comprare apposta dei Playmobil per farlo ibrido :D",
    image: null,
  },
  {
    day: 5, title: "Pallina scuse mega galattiche di perdono supremo", type: "memory",
    message: "rieccoci qui, perdonami la pausa amoremiograndeamorechemicredi, speravo di farcela anche con la laurea di mezzo ma è stato più hardcore del previsto. Almeno lo apri tutto insieme come avevi chiesto al day 1 (sdrammatizziamo dai)",
    image: null,
  },
  {
    day: 6, title: "Pallina quizzzzzzzzzzzzzz", type: "quiz",
    message: "Allooooooora ricomincerei con una domanda un po' tricky ma che dovresti saperla dai...",
    quiz: {
      question: "QUAL E' IL MIO POKEMON PREFERITO ?!?!?!?!?!?!?!?",
      options: ["Pikachu", "Zekrom", "Drago bianco occhi blu", "Gengar", "Franco", "Reddito"],
      correctIndex: 3,
      points: 10,
    },
  },
  {
    day: 7, title: "Pallina esplorativa", type: "memory",
    message: "Questa pallina serve a me per farmi un'idea sulla tua idea di regalo, considerando che cambierà in base al tuo punteggio (eh sì amore mio, poi alla fine ti spiegherò come eheheh).\nSecondo te cosa potresti ricevere a seconda della tua performance ??",
    image: null,
  },
  {
    day: 8, title: "Pallina nostalgica ✋", type: "memory",
    message: "Amore ma vogliamo parlare di come stai bene in una 500 d'epoca ? sembri una vera squadrista pronta a fare le ronde. Vecchia nostalgicona che sei eheheh",
    image: "img/day08.jpg",
  },
  {
    day: 9, title: "Pallina habibi", type: "memory",
    message: "Dalla tua faccia immagino avessi capito che il mio focus principale non era la carne... ovviamente perché è haram, non per altro eh",
    image: "img/day09.jpg",
  },
  {
    day: 10, title: "Quiz tatuaggioso pazzerello", type: "quiz",
    message: "Eccoci qui al nuovo quizzzzzzzzz: premettendo che il tuo tatuaggio sia bellissimo,",
    image: "img/day10.jpg",
    quiz: {
      question: "Cosa ti saresti dovuta tatuare in realtà???",
      options: [
        "HASTA LA MUERTE, con una pistola ed un coltello intrecciati",
        "FAMILIA, con una donna chicana",
        "LOYALTY, nce sta spazio pe l'infami ammerde",
        "MI HANNO BUTTATA NEI LUPI E NE SONO USCITA CAPOBRANCO, AUUUUUUUU",
      ],
      correctIndex: 3,
      points: 10,
    },
  },
  {
    day: 11, title: "Another fucking quizzzzz 🎵🎵🎵", type: "quiz",
    message: "Amore, questa è una domanda a trabocchetto ehehe, ALLOOOOOOORA:",
    quiz: {
      question: "Quali di questi cantanti <strong><u>NON</u></strong> abbiamo mai sentito dal vivo?",
      options: ["Diss Gacha", "Franco126", "FCKYOURCLIQUE", "Giorgio Poi", "Ketama126", "Fulminacci"],
      correctIndex: 4,
      points: 10,
    },
  },
  {
    day: 12, title: "Pallina opera d'arte", type: "memory",
    image: "img/day12.jpg",
    frame: true,
    caption: "Narcolessia, olio su tela. 5 gennaio 2026, Roma",
    message: null,
  },
  {
    day: 13, title: "Pallina bananosissima", type: "memory",
    message: "abbastanza autoesplicativa, stavo cercando foto nostre e ho riesumato questa. Meritava",
    image: "img/day13.jpg",
  },
  {
    day: 14, title: "Pallina quizzzz viaggioooooooooooo", type: "quiz",
    message: "Alloooooora,",
    quiz: {
      question: "Qual è il posto in Europa che più mi ispira in assoluto andare a vedere ???? (dovresti saperlo :D)",
      options: ["NAPOLI", "AMSTERDAM", "ISLANDA", "NORVEGIA"],
      correctIndex: 2,
      points: 10,
    },
  },
  {
    day: 15, title: "Pallina romanticosa", type: "memory",
    message: "questa è la prima rosa che ti ho regalatooooo, guarda come eri in imbarazzo ihihi :)))))",
    image: "img/day15.jpg",
  },
  {
    day: 16, title: "Quiz btssssssssssssssssssssssssssssssssssssssss", type: "quiz",
    message: "allora, chiederti chi sia il mio bias è inutile (jiminchia lover here), quindi ti chiederò:",
    quiz: {
      question: "CHI E' IL MIO SECONDO PREFE",
      options: ["SUCA", "JOHN PENE", "TORBELLA", "O SUCCHIA", "V PER VENDETTA", "LEMON"],
      correctIndex: 1,
      points: 10,
    },
  },
  {
    day: 17, title: "Pallina forza Lazio grande Lazio daje Lazio roma merdaaaaaaaaaaaa", type: "memory",
    message: "la tua prima partita allo stadioooooo.\n27 ottobre 2024, Lazio-Genoa 3-0: goal della sedia a.k.a. ER TIGRE Noslin, goal Pedrito e goal Vecino\nForza Lazio sempre amore ricordatelo",
    image: "img/day17.jpg",
  },
  {
    day: 18, title: "Pallina quiz Chloeeeeeeee", type: "quiz",
    message: null,
    quiz: {
      question: "Qual è il soprannome con cui reddito chiama Chloe ?",
      options: ["CANE", "PUTTANA", "PATRIZIA", "DUCE", "ADRIANA"],
      correctIndex: 4,
      points: 10,
    },
  },
  {
    day: 19, title: "Pallina cibooooooo", type: "memory",
    message: "comincio a pensare (anzi sono abbastanza sicuro) che ami più il cibo di me. Questa è la tua faccia mentre aspettavi finissi di fare le foto per mangiare le zoccolette cacio e pepe.\nPS: sei bellissimaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    image: "img/day19.jpg",
  },
  {
    day: 20, title: "Another quiz, stavolta quiz arigatogozaimasu", type: "quiz",
    message: "stiamo arrivando alla fine, quindi ora è giunto il momento di metterti in difficoltà eheheheheh",
    quiz: {
      question: "QUAL E' IL MIO SUPER ANIME PREFERITO IN ASSOLUTO",
      options: ["Your lie in April", "HxH", "La città incantata", "Quella volta in cui mi sono reincarnato in un salary man di un'altra dimensione dopo che il mio miglior amico mi ha sparato per sbaglio"],
      correctIndex: 3,
      points: 10,
    },
  },
  {
    day: 21, title: "Pallina Viky tilt", type: "memory",
    message: "e perché in questo momento la tua faccia è così ?\nPS: la risposta giusta era hxh ma in realtà andava bene qualunque cosa visto che è la mia triade a pari merito, volevo solo vedere la tua reazione ad una domanda troll :)",
    image: "img/day21.jpg",
  },
  {
    day: 22, title: "Pallina Viky malaticcia", type: "memory",
    message: "questa pallina amoremiograndissimopatatoso è per ricordarti che io sono seeeeempre qui con te, anche quando hai la super mega lebbra e potresti attaccarmi un virus non ancora ben identificato. Se serve una infermierina io sono sempre qui per te <3<3<3 :)))))",
    image: "img/day22.jpg",
  },
  {
    day: 23, title: "Pallina speciale caffè letterario", type: "memory",
    message: "Volevo mettere questa fotina nell'alberello perché è una foto che non vedevo da tanto. Data 24 marzo 2025, ci avviciniamo verso i 2 anni d'età di questa foto però è sempre super attuale. Come tu dici di esser fiera di me anche io sono super fiero di te, qualunque cosa tu faccia io starò sempre dalla tua parte in prima linea. Sei tanto speciale patata 💜💜💜💜💜💜",
    image: "img/day23.jpg",
  },
  {
    day: 24, title: "Pallina finale definitiva lieto fine gran finale bellissimo 100000/10", type: "memory",
    message: "ESCHIUSMI, COME POTEVO NON FINIRE CON QUESTA PALLINAAAA:\nil nostro primo bacio, dove tutto è iniziato, giorno 28 giugno 2024. OGGI ESATTAMENTE 2 ANNI E 6 MESI FA. TANTI AUGURI PATATA MIA, TI AMO TANTO TANTO TANTO TANTO\n\nbuon nataleeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee 💜💜💜💜💜💜💜💜💜💜",
    image: "img/day24.jpg",
  },
];

// ============================================================
// POSIZIONI DELLE 24 DECORAZIONI SULL'ALBERO (in % rispetto
// al contenitore .tree-wrapper).
// Il giorno 24 e' da solo in cima, il giorno 1 in basso: righe
// a piramide, 1-2-3-4-6-8 decorazioni per riga. Non serve
// toccarle.
// ============================================================
const POSITIONS = [
  { x: 85, y: 80 }, // giorno 1
  { x: 75, y: 80 }, // giorno 2
  { x: 65, y: 80 }, // giorno 3
  { x: 55, y: 80 }, // giorno 4
  { x: 45, y: 80 }, // giorno 5
  { x: 35, y: 80 }, // giorno 6
  { x: 25, y: 80 }, // giorno 7
  { x: 15, y: 80 }, // giorno 8
  { x: 80, y: 64 }, // giorno 9
  { x: 68, y: 64 }, // giorno 10
  { x: 56, y: 64 }, // giorno 11
  { x: 44, y: 64 }, // giorno 12
  { x: 32, y: 64 }, // giorno 13
  { x: 20, y: 64 }, // giorno 14
  { x: 78, y: 50 }, // giorno 15
  { x: 59, y: 50 }, // giorno 16
  { x: 41, y: 50 }, // giorno 17
  { x: 22, y: 50 }, // giorno 18
  { x: 68, y: 36 }, // giorno 19
  { x: 50, y: 36 }, // giorno 20
  { x: 32, y: 36 }, // giorno 21
  { x: 62, y: 24 }, // giorno 22
  { x: 38, y: 24 }, // giorno 23
  { x: 50, y: 12 }, // giorno 24 - da solo in cima
];
