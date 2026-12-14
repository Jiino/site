/* ==========================================
   GG HUB - JavaScript
   1. Menu mobile
   2. Thème clair / sombre
   3. Recherche et filtre du catalogue
   4. Favoris
   ========================================== */


/* ---------- Éléments de la page ---------- */

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");

const themeButton = document.querySelector("[data-theme-toggle]");

const searchInput = document.querySelector("#game-search");
const genreSelect = document.querySelector("#genre-filter");
const resultCount = document.querySelector("#result-count");
const gameCards = document.querySelectorAll("[data-game-card]");
const favoriteForm = document.querySelector("#favorite-form");
const favoriteNameInput = document.querySelector("#favorite-game-name");
const favoriteMessage = document.querySelector("#favorite-message");
const favoriteList = document.querySelector("#favorite-games");
const favoriteEmptyMessage = document.querySelector("#favorite-empty");
const lastFavoriteGame = document.querySelector("#last-favorite-game");


/* ---------- 1. Menu mobile ---------- */

function toggleMenu() {
  menu.classList.toggle("open");

  if (menu.classList.contains("open")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
}


/* ---------- 2. Thème clair / sombre ---------- */

function loadTheme() {
  const savedTheme = localStorage.getItem("gghub-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("gghub-theme", "light");
  } else {
    localStorage.setItem("gghub-theme", "dark");
  }
}


/* ---------- 3. Recherche et filtre du catalogue ---------- */

function gameMatches(card, text, genre) {
  const nameOk = card.dataset.name.toLowerCase().includes(text);
  const aliases = (card.dataset.alias || "").toLowerCase().split(",");
  const aliasOk = aliases.some((alias) => alias.trim().startsWith(text));
  const genreOk = genre === "all" || card.dataset.genre === genre;

  return (nameOk || aliasOk) && genreOk;
}

function filterGames() {
  const text = searchInput.value.trim().toLowerCase();
  const genre = genreSelect.value;
  let visibleCount = 0;

  for (let i = 0; i < gameCards.length; i++) {
    const card = gameCards[i];

    if (gameMatches(card, text, genre)) {
      card.hidden = false;
      visibleCount++;
    } else {
      card.hidden = true;
    }
  }

  resultCount.textContent = visibleCount + " jeu(x) affiché(s)";
}


/* ---------- 4. Favoris (enregistrés dans le localStorage) ---------- */

const catalogueGameIds = new Set([
  "adopt-me",
  "blox-fruits",
  "tower-of-hell",
  "doors",
  "forgotten-memories",
  "the-mimic",
  "murder-mystery-2",
  "the-strongest-battlegrounds",
  "chaos-battlegrounds",
  "soulbound",
  "arsenal",
  "rivals",
  "tower-defense-simulator",
  "anime-adventures",
  "universal-tower-defense-z",
  "anime-crusaders-x",
  "jailbreak",
  "natural-disaster-survival",
  "pet-simulator-99",
  "your-bizarre-adventure",
  "sakura-stand",
  "a-universal-time",
  "deepwoken"
]);

const gamePages = {
  "adopt-me": "adopt-me.html",
  "blox-fruits": "blox-fruits.html",
  doors: "doors.html"
};

function slugifyGameName(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatFavoriteName(id) {
  return id.replace(/-/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function getFavoriteUrl(id) {
  if (Object.prototype.hasOwnProperty.call(gamePages, id)) {
    return gamePages[id];
  }
  if (catalogueGameIds.has(id)) {
    return "catalogue.html#game-" + id;
  }
  return "catalogue.html";
}

function findFavoriteButton(id) {
  const buttons = document.querySelectorAll("[data-favorite]");

  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.favorite === id) {
      return buttons[i];
    }
  }
  return null;
}

function getFavoriteFromButton(button) {
  const card = button.closest(".card");
  const heading = card ? card.querySelector("h3") : null;
  const name = heading ? heading.textContent.trim() : button.dataset.favorite;

  return {
    id: button.dataset.favorite,
    name: name,
    url: getFavoriteUrl(button.dataset.favorite)
  };
}

function normalizeFavorite(value) {
  if (typeof value === "string") {
    const button = findFavoriteButton(value);
    if (button) {
      return getFavoriteFromButton(button);
    }

    return {
      id: value,
      name: formatFavoriteName(value),
      url: getFavoriteUrl(value)
    };
  }

  if (value && typeof value.id === "string" && typeof value.name === "string") {
    return {
      id: value.id,
      name: value.name,
      url: getFavoriteUrl(value.id)
    };
  }

  return null;
}

function getFavorites() {
  const saved = localStorage.getItem("gghub-favorites");

  if (saved === null) {
    return [];
  }
  return JSON.parse(saved).map(normalizeFavorite).filter(Boolean);
}

function saveFavorites(favorites) {
  localStorage.setItem("gghub-favorites", JSON.stringify(favorites));
}

function updateLastFavorite(name) {
  localStorage.setItem("gghub-last-favorite", name);

  if (lastFavoriteGame) {
    lastFavoriteGame.textContent = "Dernier jeu mis en favoris : " + name;
  }
}

function loadLastFavorite() {
  if (!lastFavoriteGame) {
    return;
  }

  const name = localStorage.getItem("gghub-last-favorite");
  lastFavoriteGame.textContent = name
    ? "Dernier jeu mis en favoris : " + name
    : "Dernier jeu mis en favoris : Aucun pour le moment.";
}

function showFavoriteState(button, isFavorite, name) {
  button.classList.toggle("is-favorite", isFavorite);
  button.setAttribute("aria-pressed", String(isFavorite));
  button.textContent = isFavorite ? "♥ Favori" : "♡ Favori";
  button.setAttribute(
    "aria-label",
    (isFavorite ? "Retirer " : "Ajouter ") + name + (isFavorite ? " des" : " aux") + " favoris"
  );
}

function toggleFavorite(event) {
  const button = event.currentTarget;
  const favorites = getFavorites();
  const favorite = getFavoriteFromButton(button);
  const position = favorites.findIndex((item) => item.id === favorite.id);

  if (position === -1) {
    favorites.push(favorite);
    updateLastFavorite(favorite.name);
  } else {
    favorites.splice(position, 1);
  }

  saveFavorites(favorites);
  refreshFavorites();
}

function renderFavoriteList(favorites) {
  if (!favoriteList) {
    return;
  }

  favoriteList.replaceChildren();

  for (let i = 0; i < favorites.length; i++) {
    const favorite = favorites[i];
    const item = document.createElement("li");
    const link = document.createElement("a");
    const removeButton = document.createElement("button");

    item.className = "favorite-item";
    link.href = favorite.url;
    link.textContent = favorite.name;
    removeButton.className = "btn btn-outline btn-small";
    removeButton.type = "button";
    removeButton.textContent = "Supprimer";
    removeButton.setAttribute("aria-label", "Supprimer " + favorite.name + " des favoris");
    removeButton.addEventListener("click", function () {
      removeFavorite(favorite.id);
    });

    item.append(link, removeButton);
    favoriteList.append(item);
  }

  if (favoriteEmptyMessage) {
    favoriteEmptyMessage.hidden = favorites.length > 0;
  }
}

function refreshFavorites() {
  const favorites = getFavorites();
  const buttons = document.querySelectorAll("[data-favorite]");

  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i];
    const favorite = getFavoriteFromButton(button);
    const isFavorite = favorites.some((item) => item.id === favorite.id);

    showFavoriteState(button, isFavorite, favorite.name);
  }

  renderFavoriteList(favorites);
}

function removeFavorite(id) {
  const favorites = getFavorites().filter((favorite) => favorite.id !== id);
  saveFavorites(favorites);
  refreshFavorites();

  if (favoriteMessage) {
    favoriteMessage.textContent = "Jeu supprimé des favoris.";
  }
}

function addManualFavorite(event) {
  event.preventDefault();
  const name = favoriteNameInput.value.trim();
  const id = slugifyGameName(name);

  if (!id) {
    favoriteMessage.textContent = "Saisis un nom de jeu valide.";
    return;
  }

  const favorites = getFavorites();
  if (favorites.some((favorite) => favorite.id === id)) {
    favoriteMessage.textContent = name + " est déjà dans tes favoris.";
    return;
  }

  favorites.push({
    id: id,
    name: name,
    url: getFavoriteUrl(id)
  });
  saveFavorites(favorites);
  refreshFavorites();
  favoriteMessage.textContent = name + " ajouté à tes favoris.";
  updateLastFavorite(name);
  favoriteForm.reset();
}

function loadFavorites() {
  const buttons = document.querySelectorAll("[data-favorite]");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", toggleFavorite);
  }

  if (favoriteForm) {
    favoriteForm.addEventListener("submit", addManualFavorite);
  }

  loadLastFavorite();
  refreshFavorites();
}


/* ---------- Démarrage : branchement des événements ---------- */

function init() {
  // Menu mobile
  if (menuButton && menu) {
    menuButton.addEventListener("click", toggleMenu);
  }

  // Thème
  loadTheme();
  if (themeButton) {
    themeButton.addEventListener("click", toggleTheme);
  }

  // Catalogue
  if (searchInput && genreSelect && resultCount) {
    searchInput.addEventListener("input", filterGames);
    genreSelect.addEventListener("change", filterGames);
  }

  // Favoris
  loadFavorites();
}

init();
