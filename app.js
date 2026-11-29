
"use strict";

/*
 * OraStream
 * Catalogue communautaire : films, séries et animés.
 * Les informations ci-dessous proviennent des publications
 * communiquées par l'utilisateur.
 */

const discordInvite = "https://discord.gg/3UsNHp7Xn";

const contents = [
  // FILMS
  {
    id: 1,
    title: "Harry Potter et la Chambre des secrets",
    category: "film",
    age: "Il y a 15 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 2,
    title: "Harry Potter à l'école des sorciers",
    category: "film",
    age: "Il y a 15 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 3,
    title: "Le Chant du loup",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 4,
    title: "Tirailleurs",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 5,
    title: "Tombé du ciel",
    category: "film",
    age: "Il y a 18 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 6,
    title: "Ninho - Le prix à payer",
    category: "film",
    age: "Il y a 25 jours",
    comments: 1,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 7,
    title: "Spider-Man Brand New Day",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 2,
    description: "Publication partagée dans le salon Films."
  },
  {
    id: 8,
    title: "Enola Holmes 3",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 0,
    description: "L'aventure entraîne la détective Enola H..."
  },
  {
    id: 9,
    title: "Toy Story 5",
    category: "film",
    age: "Il y a plus de 30 jours",
    comments: 0,
    description: "Buzz, Woody, Jessie et le reste de la ban..."
  },

  // SÉRIES
  {
    id: 10,
    title: "Koba LaD Demain j'arrête - Saison 1",
    category: "serie",
    age: "Il y a 14 jours",
    comments: 1,
    description: "Publication partagée dans le salon Séries."
  },
  {
    id: 11,
    title: "Lupin - Partie 3",
    category: "serie",
    age: "Il y a 18 jours",
    comments: 1,
    description: "Publication partagée dans le salon Séries."
  },
  {
    id: 12,
    title: "Lupin - Partie 2",
    category: "serie",
    age: "Il y a 27 jours",
    comments: 1,
    description: "Publication partagée dans le salon Séries."
  },
  {
    id: 13,
    title: "Lupin - Partie 1",
    category: "serie",
    age: "Il y a 28 jours",
    comments: 1,
    description: "Publication partagée dans le salon Séries."
  },
  {
    id: 14,
    title: "Lupin - Partie 4",
    category: "serie",
    age: "Il y a plus de 30 jours",
    comments: 1,
    description: "Publication ancienne du salon Séries."
  }
];

const categoryNames = {
  all: "Tous les contenus",
  film: "Films",
  serie: "Séries",
  anime: "Animés"
};

const categoryThemes = {
  all: "default",
  film: "film",
  serie: "serie",
  anime: "anime"
};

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

let activeCategory = "all";
let searchTerm = "";

function getCategoryLabel(category) {
  return categoryNames[category] || "Contenu";
}

function getCategoryEmoji(category) {
  const emojis = {
    film: "🍿",
    serie: "📺",
    anime: "🌸"
  };

  return emojis[category] || "🎬";
}

function updateTheme(category) {
  document.body.dataset.theme = categoryThemes[category] || "default";
}

function updateNavigation(category) {
  document.querySelectorAll(".nav-link").forEach(button => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("active", isActive);
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("selected", isActive);
  });
}

function updateHeading(category) {
  if (category === "all") {
    elements.title.textContent = "Découvre les publications";
    elements.description.textContent =
      "Les contenus partagés sur le serveur OraStream.";
    return;
  }

  elements.title.textContent = `Explore les ${getCategoryLabel(category).toLowerCase()}`;
  elements.description.textContent =
    `Les publications de la communauté dans la catégorie ${getCategoryLabel(category)}.`;
}

function createCard(item, index) {
  const card = document.createElement("article");
  card.className = "content-card";
  card.style.animationDelay = `${Math.min(index * 45, 350)}ms`;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Afficher les détails de ${item.title}`);

  const top = document.createElement("div");
  top.className = "card-top";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent =
    `${getCategoryEmoji(item.category)} ${getCategoryLabel(item.category)}`;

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
  card.append(top, title, description, footer);

  card.addEventListener("click", () => openDetails(item));

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails(item);
    }
  });

  return card;
}

function renderContents() {
  const filtered = contents.filter(item => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLocaleLowerCase("fr").includes(searchTerm) ||
      item.description.toLocaleLowerCase("fr").includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  elements.grid.replaceChildren();

  filtered.forEach((item, index) => {
    elements.grid.appendChild(createCard(item, index));
  });

  elements.count.textContent =
    `${filtered.length} contenu${filtered.length > 1 ? "s" : ""}`;

  elements.empty.classList.toggle("hidden", filtered.length !== 0);
  elements.grid.classList.toggle("hidden", filtered.length === 0);
}

function setCategory(category) {
  if (!Object.hasOwn(categoryNames, category)) return;

  activeCategory = category;
  updateTheme(category);
  updateNavigation(category);
  updateHeading(category);
  renderContents();

  document.getElementById("catalog").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function openDetails(item) {
  elements.dialogTitle.textContent = item.title;
  elements.dialogCategory.textContent =
    `${getCategoryEmoji(item.category)} ${getCategoryLabel(item.category)}`;
  elements.dialogDescription.textContent = item.description;
  elements.dialogMeta.textContent =
    `${item.age} · ${item.comments} commentaire${item.comments > 1 ? "s" : ""}`;

  elements.dialog.showModal();
}

function resetFilters() {
  elements.search.value = "";
  searchTerm = "";
  setCategory("all");
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.filter);
  });
});

document.querySelectorAll(".top-card").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

elements.search.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLocaleLowerCase("fr");
  renderContents();
});

document.getElementById("exploreButton").addEventListener("click", () => {
  document.getElementById("catalog").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("resetButton").addEventListener("click", resetFilters);

document.getElementById("closeDialog").addEventListener("click", () => {
  elements.dialog.close();
});

elements.dialog.addEventListener("click", event => {
  if (event.target === elements.dialog) {
    elements.dialog.close();
  }
});

// Raccourci clavier pour accéder à la recherche.
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
});

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// Initialisation.
updateTheme("all");
updateNavigation("all");
renderContents();
