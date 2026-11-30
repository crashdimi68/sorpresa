// ============================================================
// CONFIGURAZIONE - modifica qui nome e testi generali
// ============================================================
const CONFIG = {
  partnerName: "Amore", // il nome della tua ragazza
  titolo: "Il nostro Albero dei Ricordi",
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
    title: `Ciao ${CONFIG.partnerName}!`,
    text: "Ho preparato qualcosa per aspettare insieme il Natale: il nostro Albero dei Ricordi.",
  },
  {
    icon: "🎁",
    title: "Come funziona",
    text: "Ogni giorno, da qui a Natale, si sblocca una decorazione sull'albero. Tocca una pallina accesa per aprirla.",
  },
  {
    icon: "💭",
    title: "Ricordi e domande",
    text: "Alcune palline nascondono un nostro ricordo, altre un piccolo quiz a risposta multipla su di noi.",
  },
  {
    icon: "⭐",
    title: "Il punteggio",
    text: "Rispondendo bene ai quiz riempi la barra qui sotto l'albero. Vediamo quanto mi conosci!",
  },
  {
    icon: "🔁",
    title: "Tutto chiaro?",
    text: 'Se vuoi rivedere queste indicazioni basta premere il bottone "Intro" sotto la barra del punteggio. Buon divertimento!',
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
// 2) type: "quiz"    -> una domanda a risposta multipla
//    { day, title, type: "quiz", message (facoltativo, testo
//      sopra la domanda), quiz: { question, options:[...],
//      correctIndex, points } }
//    "correctIndex" e' la posizione (0 = prima opzione, 1 =
//    seconda, ecc.) della risposta giusta dentro "options".
//    "points" sono i punti assegnati se risponde giusto.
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
    day: 1, title: "Giorno 1", type: "memory",
    message: "Si parte! 24 giorni per arrivare a Natale insieme a te. Ogni giorno una pallina, ogni pallina un pezzetto di noi. Pronta?",
    image: null,
  },
  {
    day: 2, title: "Giorno 2", type: "memory",
    message: "Ricordi la prima volta che ci siamo visti? Io sì, perfettamente. Da lì è iniziato tutto questo.",
    image: null,
  },
  {
    day: 3, title: "Giorno 3 - Quiz", type: "quiz",
    message: "Mettiamoci alla prova: quanto mi conosci?",
    quiz: {
      question: "Qual è il mio piatto preferito?",
      options: ["Pizza", "Lasagne", "Sushi", "Carbonara"],
      correctIndex: 0,
      points: 10,
    },
  },
  {
    day: 4, title: "Giorno 4", type: "memory",
    message: "Una delle cose che amo di più di te è come ridi per le tue stesse battute. Non cambiare mai.",
    image: null,
  },
  { day: 5,  title: "Giorno 5",  type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 5.", image: null },
  {
    day: 6, title: "Giorno 6", type: "memory",
    message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 6 (sotto alla foto).",
    image: "img/esempio-foto.svg", // sostituiscila con una vostra foto, es. "img/day06.jpg"
  },
  {
    day: 7, title: "Giorno 7 - Quiz", type: "quiz",
    message: "✏️ Facoltativo: una frase prima della domanda.",
    quiz: {
      question: "✏️ Scrivi qui la domanda del quiz.",
      options: ["✏️ Opzione A", "✏️ Opzione B", "✏️ Opzione C", "✏️ Opzione D"],
      correctIndex: 0,
      points: 10,
    },
  },
  { day: 8,  title: "Giorno 8",  type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 8.", image: null },
  { day: 9,  title: "Giorno 9",  type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 9.", image: null },
  { day: 10, title: "Giorno 10", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 10.", image: null },
  {
    day: 11, title: "Giorno 11 - Quiz", type: "quiz",
    message: "✏️ Facoltativo: una frase prima della domanda.",
    quiz: {
      question: "✏️ Scrivi qui la domanda del quiz.",
      options: ["✏️ Opzione A", "✏️ Opzione B", "✏️ Opzione C", "✏️ Opzione D"],
      correctIndex: 0,
      points: 10,
    },
  },
  { day: 12, title: "Giorno 12", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 12.", image: null },
  { day: 13, title: "Giorno 13", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 13.", image: null },
  { day: 14, title: "Giorno 14", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 14.", image: null },
  {
    day: 15, title: "Giorno 15 - Quiz", type: "quiz",
    message: "✏️ Facoltativo: una frase prima della domanda.",
    quiz: {
      question: "✏️ Scrivi qui la domanda del quiz.",
      options: ["✏️ Opzione A", "✏️ Opzione B", "✏️ Opzione C", "✏️ Opzione D"],
      correctIndex: 0,
      points: 10,
    },
  },
  { day: 16, title: "Giorno 16", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 16.", image: null },
  { day: 17, title: "Giorno 17", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 17.", image: null },
  { day: 18, title: "Giorno 18", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 18.", image: null },
  {
    day: 19, title: "Giorno 19 - Quiz", type: "quiz",
    message: "✏️ Facoltativo: una frase prima della domanda.",
    quiz: {
      question: "✏️ Scrivi qui la domanda del quiz.",
      options: ["✏️ Opzione A", "✏️ Opzione B", "✏️ Opzione C", "✏️ Opzione D"],
      correctIndex: 0,
      points: 10,
    },
  },
  { day: 20, title: "Giorno 20", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 20.", image: null },
  { day: 21, title: "Giorno 21", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 21.", image: null },
  { day: 22, title: "Giorno 22", type: "memory", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 22.", image: null },
  {
    day: 23, title: "Giorno 23 - Quiz", type: "quiz",
    message: "✏️ Facoltativo: una frase prima della domanda.",
    quiz: {
      question: "✏️ Scrivi qui la domanda del quiz.",
      options: ["✏️ Opzione A", "✏️ Opzione B", "✏️ Opzione C", "✏️ Opzione D"],
      correctIndex: 0,
      points: 10,
    },
  },
  { day: 24, title: "Vigilia di Natale 🎄", type: "memory", message: "✏️ Scrivi qui il messaggio speciale per la Vigilia.", image: null },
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
