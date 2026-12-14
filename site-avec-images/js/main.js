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

const favoriteButtons = document.querySelectorAll("[data-favorite]");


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

function getFavorites() {
  const saved = localStorage.getItem("gghub-favorites");

  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveFavorites(favorites) {
  localStorage.setItem("gghub-favorites", JSON.stringify(favorites));
}

function showFavoriteState(button, isFavorite) {
  button.classList.toggle("is-favorite", isFavorite);

  if (isFavorite) {
    button.textContent = "♥ Favori";
  } else {
    button.textContent = "♡ Favori";
  }
}

function toggleFavorite(event) {
  const button = event.currentTarget;
  const id = button.dataset.favorite;
  const favorites = getFavorites();
  const position = favorites.indexOf(id);

  if (position === -1) {
    favorites.push(id);
  } else {
    favorites.splice(position, 1);
  }

  saveFavorites(favorites);
  showFavoriteState(button, position === -1);
}

function loadFavorites() {
  const favorites = getFavorites();

  for (let i = 0; i < favoriteButtons.length; i++) {
    const button = favoriteButtons[i];
    const isFavorite = favorites.includes(button.dataset.favorite);

    showFavoriteState(button, isFavorite);
    button.addEventListener("click", toggleFavorite);
  }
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
