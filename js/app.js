"use strict";

/* =========================================
   ORASTREAM — APPLICATION
========================================= */

const CONTENTS = [
  // FILMS
  {
    id: 1,
    title: "Harry Potter et la Chambre des secrets",
    category: "film",
    age: "Il y a 15 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 2,
    title: "Harry Potter à l'école des sorciers",
    category: "film",
    age: "Il y a 15 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 3,
    title: "Le Chant du loup",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 4,
    title: "Tirailleurs",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 5,
    title: "Tombé du ciel",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 6,
    title: "Ninho - Le prix à payer",
    category: "film",
    age: "Il y a 25 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 7,
    title: "Spider-Man Brand New Day",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 2,
    poster: "",
    description: ""
  },
  {
    id: 8,
    title: "Enola Holmes 3",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 0,
    poster: "",
    description: "L'aventure entraîne la détective Enola H..."
  },
  {
    id: 9,
    title: "Toy Story 5",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 0,
    poster: "",
    description: "Buzz, Woody, Jessie et le reste de la ban..."
  },

  // SÉRIES
  {
    id: 10,
    title: "Koba LaD Demain j'arrête - Saison 1",
    category: "serie",
    age: "Il y a 14 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 11,
    title: "Lupin - Partie 3",
    category: "serie",
    age: "Il y a 18 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 12,
    title: "Lupin - Partie 2",
    category: "serie",
    age: "Il y a 27 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 13,
    title: "Lupin - Partie 1",
    category: "serie",
    age: "Il y a 28 jours",
    comments: 1,
    poster: "",
    description: ""
  },
  {
    id: 14,
    title: "Lupin - Partie 4",
    category: "serie",
    age: "Il y a plus de 30 jours",
    comments: 1,
    poster: "",
    description: ""
  }
];

/* CONFIGURATION */

const CATEGORY_NAMES = {
  all: "Tous les contenus",
  film: "Films",
  serie: "Séries",
  anime: "Animés"
};

const CATEGORY_THEMES = {
  all: "default",
  film: "film",
  serie: "serie",
  anime: "anime"
};

const CATEGORY_EMOJIS = {
  film: "🍿",
  serie: "📺",
  anime: "🌸"
};

/* ÉLÉMENTS HTML */

const elements = {
  grid: document.getElementById("contentGrid"),
  search: document.getElementById("searchInput"),
  count: document.getElementById("resultCount"),

  title: document.getElementById("catalogTitle"),
  description: document.getElementById("catalogDescription"),

  empty: document.getElementById("emptyState"),

  dialog: document.getElementById("detailsDialog"),
  dialogTitle: document.getElementById("dialogTitle"),
  dialogCategory: document.getElementById("dialogCategory"),
  dialogDescription: document.getElementById("dialogDescription"),
  dialogMeta: document.getElementById("dialogMeta")
};

/* ÉTAT DE L'APPLICATION */

let activeCategory = "all";
let searchTerm = "";

/* =========================================
   OUTILS
========================================= */

function getCategoryName(category) {
  return CATEGORY_NAMES[category] || "Contenu";
}

function getCategoryEmoji(category) {
  return CATEGORY_EMOJIS[category] || "🎬";
}

function getDescription(item) {
  return item.description ||
    `Publication du salon ${getCategoryName(item.category)} sur le Discord OraStream.`;
}

function normalizeText(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

/* =========================================
   THÈMES
========================================= */

function updateTheme(category) {
  document.body.dataset.theme =
    CATEGORY_THEMES[category] || "default";
}

function updateNavigation(category) {
  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.filter === category
    );
  });
}

function updateHeading(category) {
  if (category === "all") {
    elements.title.textContent = "Découvre les publications";

    elements.description.textContent =
      "Les contenus partagés sur le serveur OraStream.";

    return;
  }

  elements.title.textContent =
    `Explore les ${getCategoryName(category).toLowerCase()}`;

  elements.description.textContent =
    `Les publications de la communauté dans la catégorie ${getCategoryName(category)}.`;
}

/* =========================================
   CRÉATION DES CARTES
========================================= */

function createCard(item, index) {
  const card = document.createElement("article");

  card.className = "content-card";
  card.style.animationDelay = `${Math.min(index * 45, 350)}ms`;

  card.tabIndex = 0;
  card.setAttribute("role", "button");

  card.setAttribute(
    "aria-label",
    `Afficher les détails de ${item.title}`
  );

  if (item.poster) {
    const poster = document.createElement("img");
    poster.className = "card-poster";
    poster.src = item.poster;
    poster.alt = "";
    poster.loading = "lazy";
    card.appendChild(poster);
  }

  const top = document.createElement("div");
  top.className = "card-top";

  const category = document.createElement("span");
  category.className = "card-category";

  category.textContent =
    `${getCategoryEmoji(item.category)} ${getCategoryName(item.category)}`;

  const age = document.createElement("span");
  age.className = "card-age";
  age.textContent = item.age;

  top.append(category, age);

  const title = document.createElement("h3");
  title.textContent = item.title;

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = item.description;

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const comments = document.createElement("span");

  comments.textContent =
    `${item.comments} commentaire${item.comments > 1 ? "s" : ""}`;

  const open = document.createElement("span");
  open.className = "card-open";
  open.textContent = "Découvrir ↗";

  footer.append(comments, open);

  card.append(top, title);
  if (item.description) card.append(description);
  card.append(footer);

  card.addEventListener("click", () => {
    openDetails(item);
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails(item);
    }
  });

  return card;
}

/* =========================================
   RECHERCHE ET FILTRES
========================================= */

function getFilteredContents() {
  return CONTENTS.filter(item => {
    const matchesCategory =
      activeCategory === "all" ||
      item.category === activeCategory;

    const searchableText = normalizeText(
      `${item.title} ${item.description} ${item.category}`
    );

    const matchesSearch =
      searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });
}

function renderContents() {
  const filtered = getFilteredContents();

  const fragment = document.createDocumentFragment();

  filtered.forEach((item, index) => {
    fragment.appendChild(createCard(item, index));
  });

  elements.grid.replaceChildren(fragment);

  elements.count.textContent =
    `${filtered.length} contenu${filtered.length > 1 ? "s" : ""}`;

  const noResults = filtered.length === 0;

  elements.empty.classList.toggle("hidden", !noResults);
  elements.grid.classList.toggle("hidden", noResults);
}

/* =========================================
   CHANGEMENT DE CATÉGORIE
========================================= */

function setCategory(category, shouldScroll = true) {
  if (!Object.hasOwn(CATEGORY_NAMES, category)) {
    return;
  }

  activeCategory = category;

  updateTheme(category);
  updateNavigation(category);
  updateHeading(category);
  renderContents();

  if (shouldScroll) {
    document.getElementById("catalog").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

/* =========================================
   FENÊTRE DE DÉTAILS
========================================= */

function openDetails(item) {
  elements.dialogTitle.textContent = item.title;

  elements.dialogCategory.textContent =
    `${getCategoryEmoji(item.category)} ${getCategoryName(item.category)}`;

  elements.dialogDescription.textContent = getDescription(item);

  elements.dialogMeta.textContent =
    `${item.age} · ${item.comments} commentaire${item.comments > 1 ? "s" : ""}`;

  elements.dialog.showModal();
}

function closeDetails() {
  if (elements.dialog.open) {
    elements.dialog.close();
  }
}

/* =========================================
   RÉINITIALISATION
========================================= */

function resetFilters() {
  elements.search.value = "";
  searchTerm = "";

  setCategory("all");
}

/* =========================================
   ÉVÉNEMENTS
========================================= */

// Navigation principale
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

// Filtres du catalogue
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.filter);
  });
});

// Cartes des tops
document.querySelectorAll(".top-card").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

// Recherche instantanée
elements.search.addEventListener("input", event => {
  searchTerm = normalizeText(event.target.value.trim());
  renderContents();
});

// Bouton explorer
document.getElementById("exploreButton").addEventListener("click", () => {
  document.getElementById("catalog").scrollIntoView({
    behavior: "smooth"
  });
});

// Réinitialiser
document.getElementById("resetButton").addEventListener("click", resetFilters);

// Fermer la fenêtre
document.getElementById("closeDialog").addEventListener("click", closeDetails);

// Cliquer à l'extérieur de la fenêtre pour fermer
elements.dialog.addEventListener("click", event => {
  if (event.target === elements.dialog) {
    closeDetails();
  }
});

// Raccourci de recherche sur ordinateur
document.addEventListener("keydown", event => {
  if (
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();
    elements.search.focus();
  }
});

/* =========================================
   INITIALISATION
========================================= */

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

const isApple = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
const hint = document.getElementById("shortcutHint");
if (hint) hint.textContent = isApple ? "⌘ K" : "Ctrl K";

updateTheme("all");
updateNavigation("all");
updateHeading("all");
renderContents();
