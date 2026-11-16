// ============================================================
// CONFIGURAZIONE - modifica qui nome e testi generali
// ============================================================
const CONFIG = {
  partnerName: "Amore", // il nome della tua ragazza
  titolo: "Il nostro Albero dei Ricordi",
  sottotitolo: "Apri una decorazione al giorno fino a Natale",
};

// ============================================================
// CONTENUTI DEI 24 GIORNI
// Modifica "message" con i vostri ricordi/messaggi.
// "image" e' opzionale: metti il percorso di una foto dentro
// la cartella img/ (es. "img/day01.jpg") oppure lascia null.
// ============================================================
const DAYS = [
  { day: 1,  title: "Giorno 1",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 1.", image: null },
  { day: 2,  title: "Giorno 2",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 2.", image: null },
  { day: 3,  title: "Giorno 3",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 3.", image: null },
  { day: 4,  title: "Giorno 4",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 4.", image: null },
  { day: 5,  title: "Giorno 5",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 5.", image: null },
  { day: 6,  title: "Giorno 6",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 6.", image: null },
  { day: 7,  title: "Giorno 7",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 7.", image: null },
  { day: 8,  title: "Giorno 8",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 8.", image: null },
  { day: 9,  title: "Giorno 9",  message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 9.", image: null },
  { day: 10, title: "Giorno 10", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 10.", image: null },
  { day: 11, title: "Giorno 11", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 11.", image: null },
  { day: 12, title: "Giorno 12", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 12.", image: null },
  { day: 13, title: "Giorno 13", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 13.", image: null },
  { day: 14, title: "Giorno 14", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 14.", image: null },
  { day: 15, title: "Giorno 15", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 15.", image: null },
  { day: 16, title: "Giorno 16", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 16.", image: null },
  { day: 17, title: "Giorno 17", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 17.", image: null },
  { day: 18, title: "Giorno 18", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 18.", image: null },
  { day: 19, title: "Giorno 19", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 19.", image: null },
  { day: 20, title: "Giorno 20", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 20.", image: null },
  { day: 21, title: "Giorno 21", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 21.", image: null },
  { day: 22, title: "Giorno 22", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 22.", image: null },
  { day: 23, title: "Giorno 23", message: "✏️ Scrivi qui il ricordo o il messaggio per il giorno 23.", image: null },
  { day: 24, title: "Vigilia di Natale 🎄", message: "✏️ Scrivi qui il messaggio speciale per la Vigilia.", image: null },
];

// ============================================================
// POSIZIONI DELLE 24 DECORAZIONI SULL'ALBERO (in % rispetto
// al contenitore .tree-wrapper). Non serve toccarle.
// ============================================================
const POSITIONS = [
  { x: 46, y: 12 }, { x: 54, y: 12 },
  { x: 38, y: 24 }, { x: 50, y: 24 }, { x: 62, y: 24 },
  { x: 32, y: 36 }, { x: 43, y: 36 }, { x: 57, y: 36 }, { x: 68, y: 36 },
  { x: 22, y: 50 }, { x: 36, y: 50 }, { x: 50, y: 50 }, { x: 64, y: 50 }, { x: 78, y: 50 },
  { x: 20, y: 64 }, { x: 35, y: 64 }, { x: 50, y: 64 }, { x: 65, y: 64 }, { x: 80, y: 64 },
  { x: 15, y: 80 }, { x: 32, y: 80 }, { x: 50, y: 80 }, { x: 68, y: 80 }, { x: 85, y: 80 },
];
