(function () {
  "use strict";

  // ---------- Testi iniziali ----------
  document.getElementById("titolo").textContent = CONFIG.titolo;
  document.getElementById("sottotitolo").textContent = CONFIG.sottotitolo;

  // ---------- Modalita' test (?test=1 nell'URL) ----------
  const params = new URLSearchParams(window.location.search);
  if (params.has("test")) {
    if (params.get("test") === "0") {
      localStorage.removeItem("xmasTestMode");
    } else {
      localStorage.setItem("xmasTestMode", "1");
    }
  }
  const testMode = localStorage.getItem("xmasTestMode") === "1";
  if (testMode) {
    document.getElementById("testBanner").hidden = false;
  }

  // ---------- Stato caselle aperte ----------
  const STORAGE_KEY = "xmasOpenedDays";
  function getOpenedDays() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
    } catch (e) {
      return new Set();
    }
  }
  function saveOpenedDays(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  }
  const openedDays = getOpenedDays();

  // ---------- Stato risposte quiz ----------
  const QUIZ_STORAGE_KEY = "xmasQuizState";
  function getQuizState() {
    try {
      return JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function saveQuizState(state) {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(state));
  }
  const quizState = getQuizState();

  // ---------- Logica sblocco date ----------
  const now = new Date();
  const year = now.getFullYear();
  function isUnlocked(day) {
    if (testMode) return true;
    const unlockDate = new Date(year, 11, day); // dicembre = mese 11
    unlockDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today >= unlockDate;
  }

  // ---------- Countdown ----------
  (function renderCountdown() {
    const el = document.getElementById("countdown");
    const natale = new Date(year, 11, 25);
    natale.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.round((natale - today) / 86400000);
    if (diffDays > 0) {
      el.textContent = `${diffDays} giorni a Natale`;
    } else if (diffDays === 0) {
      el.textContent = "È Natale! 🎄";
    } else {
      el.textContent = "Buon Natale! 🎄";
    }
  })();

  // ---------- Neve ----------
  (function creaNeve() {
    const container = document.getElementById("snow");
    const n = window.innerWidth < 600 ? 22 : 36;
    for (let i = 0; i < n; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = Math.random() > .5 ? "❄" : "❅";
      const size = 8 + Math.random() * 14;
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = size + "px";
      flake.style.setProperty("--drift", (Math.random() * 60 - 30) + "px");
      flake.style.animationDuration = (8 + Math.random() * 10) + "s";
      flake.style.animationDelay = (Math.random() * -18) + "s";
      container.appendChild(flake);
    }
  })();

  // ---------- Punteggio quiz ----------
  const quizDays = DAYS.filter((d) => d.type === "quiz");
  const maxScore = quizDays.reduce((sum, d) => sum + d.quiz.points, 0);

  function currentScore() {
    let score = 0;
    for (const d of quizDays) {
      const risposta = quizState[d.day];
      if (risposta && risposta.correct) score += d.quiz.points;
    }
    return score;
  }

  const scoreFill = document.getElementById("scoreFill");
  const scoreText = document.getElementById("scoreText");
  function updateScoreBar() {
    const score = currentScore();
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    scoreFill.style.width = pct + "%";
    scoreText.textContent = `${score} / ${maxScore} punti`;
  }
  if (maxScore === 0) {
    document.getElementById("scoreSection").hidden = true;
  }

  // ---------- Modale ----------
  const overlay = document.getElementById("overlay");
  const modalDay = document.getElementById("modalDay");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  function svuotaModalBody() {
    modalBody.innerHTML = "";
  }

  function renderRicordo(data) {
    if (data.image) {
      const img = document.createElement("img");
      img.className = data.frame ? "modal-image modal-image-framed" : "modal-image";
      img.src = data.image;
      img.alt = data.title;
      modalBody.appendChild(img);
    }
    if (data.caption) {
      const cap = document.createElement("p");
      cap.className = "modal-caption";
      cap.textContent = data.caption;
      modalBody.appendChild(cap);
    }
    if (data.message) {
      const p = document.createElement("p");
      p.className = "modal-message";
      p.textContent = data.message;
      modalBody.appendChild(p);
    }
  }

  const DEFAULT_CORRECT_TEXT = "RISPOSTA ESATTA, AGGIUNGIAMO PUNTI ALLA BARRA";
  const DEFAULT_WRONG_TEXT = "RISPOSTA ERRATA, INIZIAMO MALE...";

  function renderQuiz(data, onAnswered) {
    if (data.image) {
      const img = document.createElement("img");
      img.className = "modal-image";
      img.src = data.image;
      img.alt = data.title;
      modalBody.appendChild(img);
    }
    if (data.message) {
      const intro = document.createElement("p");
      intro.className = "modal-message";
      intro.textContent = data.message;
      modalBody.appendChild(intro);
    }
    const domanda = document.createElement("p");
    domanda.className = "quiz-question";
    domanda.innerHTML = data.quiz.question;
    modalBody.appendChild(domanda);

    const lista = document.createElement("div");
    lista.className = "quiz-options";

    const risposta = quizState[data.day];
    const giaRisposto = !!risposta;

    function mostraEsito(correct) {
      const esito = document.createElement("p");
      esito.className = "quiz-esito " + (correct ? "esito-corretto" : "esito-errato");
      esito.textContent = correct
        ? (data.quiz.correctText || DEFAULT_CORRECT_TEXT)
        : (data.quiz.wrongText || DEFAULT_WRONG_TEXT);
      modalBody.appendChild(esito);
    }

    data.quiz.options.forEach((testoOpzione, i) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "quiz-option";
      opt.textContent = testoOpzione;

      if (giaRisposto) {
        opt.disabled = true;
        if (i === data.quiz.correctIndex) opt.classList.add("correct");
        if (i === risposta.chosen && i !== data.quiz.correctIndex) opt.classList.add("wrong");
      } else {
        opt.addEventListener("click", () => {
          const correct = i === data.quiz.correctIndex;
          quizState[data.day] = { chosen: i, correct };
          saveQuizState(quizState);
          Array.from(lista.children).forEach((el, j) => {
            el.disabled = true;
            if (j === data.quiz.correctIndex) el.classList.add("correct");
            if (j === i && !correct) el.classList.add("wrong");
          });
          updateScoreBar();
          mostraEsito(correct);
          if (onAnswered) onAnswered(correct);
        });
      }
      lista.appendChild(opt);
    });

    modalBody.appendChild(lista);

    if (giaRisposto) {
      mostraEsito(risposta.correct);
    }
  }

  function apriModale(data, onAnswered) {
    modalDay.textContent = `Giorno ${data.day}`;
    modalTitle.textContent = data.title;
    svuotaModalBody();
    if (data.type === "quiz") {
      renderQuiz(data, onAnswered);
    } else {
      renderRicordo(data);
    }
    overlay.hidden = false;
  }
  function chiudiModale() {
    overlay.hidden = true;
  }
  document.getElementById("modalClose").addEventListener("click", chiudiModale);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) chiudiModale();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") chiudiModale();
  });

  // ---------- Render decorazioni ----------
  const ornamentsContainer = document.getElementById("ornaments");
  const COLORI = ["color-rosso", "color-celeste", "color-viola"];

  DAYS.forEach((data, index) => {
    const pos = POSITIONS[index];
    const btn = document.createElement("button");
    btn.className = "ornament " + COLORI[data.day % COLORI.length];
    btn.style.left = pos.x + "%";
    btn.style.top = pos.y + "%";
    btn.style.setProperty("--sparkle-delay", (Math.random() * 5).toFixed(2) + "s");
    btn.setAttribute("aria-label", `Giorno ${data.day}`);

    const numero = document.createElement("span");
    numero.className = "ornament-number";
    numero.textContent = data.day;
    btn.appendChild(numero);

    let badge = null;
    if (data.type === "quiz") {
      badge = document.createElement("span");
      badge.className = "ornament-badge";
      btn.appendChild(badge);
    }

    function refreshClass() {
      const unlocked = isUnlocked(data.day);
      const opened = openedDays.has(data.day);
      btn.classList.remove("locked", "unlocked", "opened");
      if (opened) {
        btn.classList.add("opened");
      } else if (unlocked) {
        btn.classList.add("unlocked");
      } else {
        btn.classList.add("locked");
      }
      if (badge) {
        const risposta = quizState[data.day];
        badge.classList.remove("badge-correct", "badge-wrong", "badge-pending");
        if (risposta) {
          badge.hidden = false;
          badge.textContent = risposta.correct ? "✓" : "✗";
          badge.classList.add(risposta.correct ? "badge-correct" : "badge-wrong");
        } else {
          badge.hidden = true;
          badge.textContent = "";
        }
      }
    }
    refreshClass();

    btn.addEventListener("click", () => {
      const unlocked = isUnlocked(data.day);
      if (!unlocked) {
        btn.classList.remove("shake");
        requestAnimationFrame(() => btn.classList.add("shake"));
        return;
      }
      const wasOpened = openedDays.has(data.day);
      if (!wasOpened) {
        openedDays.add(data.day);
        saveOpenedDays(openedDays);
        refreshClass();
        btn.classList.add("just-opened");
        setTimeout(() => btn.classList.remove("just-opened"), 500);
      }
      apriModale(data, () => refreshClass());
    });

    ornamentsContainer.appendChild(btn);
  });

  updateScoreBar();

  // ---------- Intro a flashcard ----------
  const INTRO_SEEN_KEY = "xmasIntroSeen";
  const introOverlay = document.getElementById("introOverlay");
  const introCard = document.getElementById("introCard");
  const introContent = document.getElementById("introContent");
  const introDots = document.getElementById("introDots");
  const introPrevBtn = document.getElementById("introPrev");
  let introIndex = 0;

  INTRO_CARDS.forEach(() => {
    const dot = document.createElement("span");
    introDots.appendChild(dot);
  });

  function renderIntroCard() {
    introContent.innerHTML = "";
    const card = INTRO_CARDS[introIndex];

    const icon = document.createElement("span");
    icon.className = "intro-icon";
    icon.textContent = card.icon;
    introContent.appendChild(icon);

    const title = document.createElement("h2");
    title.className = "intro-title";
    title.textContent = card.title;
    introContent.appendChild(title);

    const text = document.createElement("p");
    text.className = "intro-text";
    text.textContent = card.text;
    introContent.appendChild(text);

    if (card.note) {
      const note = document.createElement("p");
      note.className = "intro-note";
      note.textContent = card.note;
      introContent.appendChild(note);
    }

    Array.from(introDots.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === introIndex);
    });
    introPrevBtn.hidden = introIndex === 0;
  }

  function apriIntro() {
    introIndex = 0;
    renderIntroCard();
    introOverlay.hidden = false;
  }
  function chiudiIntro() {
    introOverlay.hidden = true;
    localStorage.setItem(INTRO_SEEN_KEY, "1");
  }
  function avantiIntro() {
    if (introIndex < INTRO_CARDS.length - 1) {
      introIndex++;
      renderIntroCard();
    } else {
      chiudiIntro();
    }
  }

  introCard.addEventListener("click", avantiIntro);
  introPrevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (introIndex > 0) {
      introIndex--;
      renderIntroCard();
    }
  });
  document.getElementById("introClose").addEventListener("click", (e) => {
    e.stopPropagation();
    chiudiIntro();
  });
  document.getElementById("introReopenBtn").addEventListener("click", apriIntro);

  if (!localStorage.getItem(INTRO_SEEN_KEY)) {
    apriIntro();
  }
})();
