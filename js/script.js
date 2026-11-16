(function () {
  "use strict";

  // ---------- Testi iniziali ----------
  document.getElementById("titolo").textContent = CONFIG.titolo;
  document.getElementById("sottotitolo").textContent = CONFIG.sottotitolo;
  document.getElementById("nomeFooter").textContent = CONFIG.partnerName;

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

  // ---------- Stato caselle apert ----------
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

  // ---------- Modale ----------
  const overlay = document.getElementById("overlay");
  const modalDay = document.getElementById("modalDay");
  const modalTitle = document.getElementById("modalTitle");
  const modalMessage = document.getElementById("modalMessage");
  const modalImage = document.getElementById("modalImage");

  function apriModale(data) {
    modalDay.textContent = `Giorno ${data.day}`;
    modalTitle.textContent = data.title;
    modalMessage.textContent = data.message;
    if (data.image) {
      modalImage.src = data.image;
      modalImage.alt = data.title;
      modalImage.hidden = false;
    } else {
      modalImage.hidden = true;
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

  DAYS.forEach((data, index) => {
    const pos = POSITIONS[index];
    const btn = document.createElement("button");
    btn.className = "ornament";
    btn.style.left = pos.x + "%";
    btn.style.top = pos.y + "%";
    btn.setAttribute("aria-label", `Giorno ${data.day}`);
    btn.textContent = data.day;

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
      apriModale(data);
    });

    ornamentsContainer.appendChild(btn);
  });
})();
