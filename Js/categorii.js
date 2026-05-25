/* ── FESTIVO — categorii.js ──
   Pagina: categorii.html
   Dependință: shared.js (încărcat înainte)

   Conține: grid produse filtrat pe categorii.
   Dacă URL-ul conține ?cat=Baloane, filtrul se activează automat.

   Refolosește renderShopGrid + initShopFilters din produse.js —
   SAU poate fi inclus standalone (codul e duplicat mai jos
   pentru independență completă față de produse.js).
*/

let activeFilter = "Toate";
let activeSort = "recomandat";
let showOnlyFavorites = false;

function renderShopGrid() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;

  let list = PRODUCTS.slice();

  if (showOnlyFavorites) {
    list = list.filter((p) => isFavorite(p.id));
  }

  if (activeFilter !== "Toate") {
    list = list.filter((p) => p.cat === activeFilter);
  }

  if (activeSort === "pret-asc") list.sort((a, b) => a.price - b.price);
  else if (activeSort === "pret-desc") list.sort((a, b) => b.price - a.price);
  else if (activeSort === "nou") {
    list = list
      .filter((p) => p.badge === "Nou")
      .concat(list.filter((p) => p.badge !== "Nou"));
  } else if (activeSort === "oferte") {
    list = list
      .filter((p) => p.oldPrice)
      .concat(list.filter((p) => !p.oldPrice));
  }

  if (list.length === 0) {
    grid.innerHTML =
      '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-light)">' +
      (showOnlyFavorites
        ? "Nu ai adaugat niciun produs la favorite."
        : "Niciun produs in aceasta categorie.") +
      "</div>";
    return;
  }

  grid.innerHTML = list.map(buildProductCard).join("");
}

function initShopFilters() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      showOnlyFavorites = false;
      document
        .querySelectorAll(".filter-chip, .filter-chip-fav")
        .forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.cat || chip.textContent.trim();
      renderShopGrid();
    });
  });

  const favChip = document.querySelector(".filter-chip-fav");
  if (favChip) {
    favChip.addEventListener("click", () => {
      showOnlyFavorites = !showOnlyFavorites;
      document
        .querySelectorAll(".filter-chip, .filter-chip-fav")
        .forEach((c) => c.classList.remove("active"));
      if (showOnlyFavorites) {
        favChip.classList.add("active");
        activeFilter = "Toate";
      } else {
        document
          .querySelector(".filter-chip[data-cat='Toate']")
          ?.classList.add("active");
      }
      renderShopGrid();
    });
  }

  const sortSelect = document.querySelector(".filter-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      activeSort = sortSelect.value;
      renderShopGrid();
    });
  }

  // Activează automat categoria din URL: categorii.html?cat=Baloane
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get("cat");
  if (urlCat) {
    activeFilter = urlCat;
    const matchingChip = document.querySelector(
      '.filter-chip[data-cat="' + urlCat + '"]'
    );
    if (matchingChip) {
      document
        .querySelectorAll(".filter-chip, .filter-chip-fav")
        .forEach((c) => c.classList.remove("active"));
      matchingChip.classList.add("active");
    }
  }

  renderShopGrid();
}

document.addEventListener("DOMContentLoaded", () => {
  initShopFilters();
});
