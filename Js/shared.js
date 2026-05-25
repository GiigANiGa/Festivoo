/* ── FESTIVO — shared.js ──
   Inclus în TOATE paginile HTML (înainte de js-ul specific paginii).
   Conține: PRODUCTS, cart, favorites, toast, badge updates,
            search, mobile nav, active nav link.
*/

/* ─────────────────────────────────────────────
   PRODUSE — editează aici toate produsele
───────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: "Set Baloane Pastel 50 buc",
    price: 350,
    oldPrice: null,
    cat: "Baloane",
    badge: "Nou",
    img: "images/LandingPage/SetBaloanePastel_LandingPage.jpg",
    images: [
      "images/LandingPage/SetBaloanePastel_LandingPage.jpg",
      "images/Produse/PastelBaloaneRoz_2.jpg",
      "images/Produse/PastelBaloaneGreen_3.avif",
      "images/Produse/PastelBaloaneBlue_3.jpg",
    ],
  },
  {
    id: 2,
    name: "Banner Happy Birthday Roz",
    price: 450,
    oldPrice: null,
    cat: "Decoruri",
    badge: null,
    img: "images/Produse/HappyBirthdayBannerPink_1.png",
    images: [
      "images/Produse/HappyBirthdayBannerPink_1.png",
      "images/Produse/HappyBirthdayBannerPink_2.png",
      "images/Produse/HappyBirthdayBannerPink_3.png",
      "images/Produse/HappyBirthdayBannerPink_4.png",
    ],
  },
  {
    id: 3,
    name: "Confetti Auriu 200g Premium",
    price: 280,
    oldPrice: null,
    cat: "Confetti",
    badge: null,
    img: "images/Produse/ConfettiProduse.jpg",
    images: [
      "images/Produse/ConfettiProduse.jpg",
      "images/LandingPage/ConfetiiAurii_LandingPage.jpg",
    ],
  },
  {
    id: 4,
    name: "Lumanari Aurii Set",
    price: 220,
    oldPrice: null,
    cat: "Lumanari",
    badge: "Nou",
    img: "images/Produse/GoldenCandle_1.png",
    images: [
      "images/Produse/GoldenCandle_1.png",
      "images/Produse/GoldenCandle_2.png",
      "images/Produse/GoldenCandle_3.png",
      "images/Produse/GoldenCandle_4.png",
    ],
  },
  {
    id: 5,
    name: "Farfurii Florale Pastel x8",
    price: 320,
    oldPrice: 40,
    cat: "Vesela",
    badge: "Sale",
    img: "images/LandingPage/SetFarfuriiPastel_LandingPage.png",
    images: [
      "images/LandingPage/SetFarfuriiPastel_LandingPage.png",
      "images/LandingPage/Vesela_LandingPage.jpg",
    ],
  },
  {
    id: 6,
    name: "Ghirlande Hartie Roz Set 3",
    price: 380,
    oldPrice: null,
    cat: "Decoruri",
    badge: null,
    img: "images/LandingPage/PinkGarlandsSet3_LandingPage.png",
    images: [
      "images/LandingPage/PinkGarlandsSet3_LandingPage.png",
      "images/Produse/PinkGarlandsPRoduse_2.png",
      "images/Produse/PinkGarlandsPRoduse_3.png",
      "images/Produse/PinkGarlandsPRoduse_4.png",
    ],
  },
  {
    id: 7,
    name: "Pahare Aurii x10",
    price: 290,
    oldPrice: null,
    cat: "Vesela",
    badge: null,
    img: "images/Produse/GoldenCUps_1.png",
    images: [
      "images/Produse/GoldenCUps_1.png",
      "images/Produse/GoldenCUps_2.png",
      "images/Produse/GoldenCUps_3.png",
      "images/Produse/GoldenCUps_4.png",
    ],
  },
  {
    id: 8,
    name: "Set Lumanari Colorate",
    price: 180,
    oldPrice: null,
    cat: "Lumanari",
    badge: null,
    img: "images/LandingPage/MixedSwirlyCandles_LandingPAge.png",
    images: [
      "images/LandingPage/MixedSwirlyCandles_LandingPAge.png",
      "images/Produse/LumanariColorateProduse_2.png",
      "images/Produse/LumanariColorateProduse_3.png",
    ],
  },
  {
    id: 9,
    name: "Meri Meri x Liberty Bright Lanterns Set 3",
    price: 1200,
    oldPrice: null,
    cat: "Seturi",
    badge: null,
    img: "images/LandingPage/Meri Meri x Liberty Bright Lanterns Set 3_LandingPage.png",
    images: [
      "images/LandingPage/Meri Meri x Liberty Bright Lanterns Set 3_LandingPage.png",
      "images/Produse/MerMeriXBrightPRoduse_2.png",
      "images/Produse/MerMeriXBrightPRoduse_3.png",
      "images/Produse/MerMeriXBrightPRoduse_4.png",
    ],
  },
  {
    id: 10,
    name: "Baloane Folie Inima",
    price: 550,
    oldPrice: null,
    cat: "Baloane",
    badge: null,
    img: "images/Produse/BallonHeart1.jpg",
    images: [
      "images/Produse/BallonHeart1.jpg",
      "images/Produse/BallonHeart2.jpg",
      "images/Produse/BallonHeart3.jpg",
      "images/Produse/BallonHeart4.jpg",
    ],
  },
  {
    id: 11,
    name: "MeriMeri x Liberty Party Coroana",
    price: 400,
    oldPrice: null,
    cat: "Accesorii",
    badge: null,
    img: "images/LandingPage/MeriMeriXLALALACoroana_LandingPage.png",
    images: [
      "images/LandingPage/MeriMeriXLALALACoroana_LandingPage.png",
      "images/Produse/MeriMeriCrown_2.png",
      "images/Produse/MeriMeriCrown_3.png",
      "images/Produse/MeriMeriCrown_4.png",
    ],
  },
  {
    id: 12,
    name: "Set Masa Nunta Premium",
    price: 2500,
    oldPrice: 2950,
    cat: "Seturi",
    badge: "Sale",
    img: "images/Produse/WeddingTableSet_1.jpg",
    images: [
      "images/Produse/WeddingTableSet_1.jpg",
      "images/Produse/WeddingTableSet_2.jpg",
      "images/Produse/WeddingTableSet_3.jpg",
      "images/Produse/WeddingTableSet_4.jpg",
    ],
  },
  {
    id: 13,
    name: "Charm Party Bags Set",
    price: 650,
    oldPrice: null,
    cat: "Accesorii",
    badge: "Nou",
    img: "images/LandingPage/CharmPartyBags_LandingPage.png",
    images: [
      "images/LandingPage/CharmPartyBags_LandingPage.png",
      "images/Produse/CharmPArtyBagsProduse_2.png",
      "images/Produse/CharmPArtyBagsProduse_3.png",
      "images/Produse/CharmPArtyBagsProduse_4.png",
    ],
  },
  {
    id: 14,
    name: "Set Decoruri Complet",
    price: 1800,
    oldPrice: 2200,
    cat: "Seturi",
    badge: "Sale",
    img: "images/LandingPage/SetDecor_LandingPage.jpg",
    images: [
      "images/LandingPage/SetDecor_LandingPage.jpg",
      "images/LandingPage/Decoors_LandingPage.jpg",
    ],
  },
];

/* ─ Favorites state ─ */
let favorites = JSON.parse(localStorage.getItem("festivo_favorites") || "[]");

function saveFavorites() {
  localStorage.setItem("festivo_favorites", JSON.stringify(favorites));
  updateFavBadge();
}

function updateFavBadge() {
  document.querySelectorAll(".fav-badge").forEach((el) => {
    el.textContent = favorites.length;
    el.style.display = favorites.length > 0 ? "flex" : "none";
  });
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast("Adaugat la favorite");
  } else {
    favorites.splice(idx, 1);
    showToast("Eliminat din favorite");
  }
  saveFavorites();
  document.querySelectorAll('.fav-btn[data-id="' + id + '"]').forEach((btn) => {
    const isFav = favorites.includes(id);
    btn.classList.toggle("active", isFav);
    btn.querySelector("svg").setAttribute("fill", isFav ? "currentColor" : "none");
  });
}

function isFavorite(id) {
  return favorites.includes(id);
}

/* ─ Cart state ─ */
let cart = JSON.parse(localStorage.getItem("festivo_cart") || "[]");

function saveCart() {
  localStorage.setItem("festivo_cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = total;
    el.style.display = total > 0 ? "flex" : "none";
  });
}

function addToCart(id, name, price, cat) {
  const existing = cart.find((i) => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price: price + " lei", cat, qty: 1 });
  }
  saveCart();
  showToast("+ " + name + " adaugat in cos");
}

/* ─ Toast ─ */
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ─ Build product card HTML ─ */
function buildProductCard(p) {
  const fav = isFavorite(p.id);
  let badgeHTML = "";
  if (p.badge === "Nou") {
    badgeHTML = '<span class="product-badge badge-new">Nou</span>';
  } else if (p.badge === "Sale" && p.oldPrice) {
    const pct = Math.round((1 - p.price / p.oldPrice) * 100);
    badgeHTML = '<span class="product-badge badge-sale">-' + pct + "%</span>";
  }

  let priceHTML = "";
  if (p.oldPrice) {
    priceHTML =
      '<div><span class="product-price">' +
      p.price +
      ' lei</span><span class="product-price-old">' +
      p.oldPrice +
      " lei</span></div>";
  } else {
    priceHTML = '<span class="product-price">' + p.price + " lei</span>";
  }

  const favFill = fav ? "currentColor" : "none";

  return (
    '<div class="product-card" data-id="' +
    p.id +
    '" data-cat="' +
    p.cat +
    '" onclick="window.location=\'produs.html?id=' +
    p.id +
    "'\">" +
    '<div class="product-img-wrap">' +
    '<div class="img-placeholder">' +
    '<img src="' +
    p.img +
    '" alt="' +
    p.name +
    '" loading="lazy" />' +
    "</div>" +
    badgeHTML +
    '<button class="fav-btn' +
    (fav ? " active" : "") +
    '" data-id="' +
    p.id +
    '" aria-label="Favorite" onclick="event.stopPropagation(); toggleFavorite(' +
    p.id +
    ')">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="' +
    favFill +
    '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
    "</button>" +
    "</div>" +
    '<div class="product-info">' +
    '<div class="product-cat">' +
    p.cat +
    "</div>" +
    '<div class="product-name">' +
    p.name +
    "</div>" +
    '<div class="product-footer">' +
    priceHTML +
    '<button class="btn-add" onclick="event.stopPropagation(); addToCart(' +
    p.id +
    ", '" +
    p.name.replace(/'/g, "\\'") +
    "', " +
    p.price +
    ", '" +
    p.cat +
    "')\">+</button>" +
    "</div>" +
    "</div>" +
    "</div>"
  );
}

/* ─ Search ─ */
function initSearch() {
  const wrap = document.querySelector(".search-wrap");
  const input = document.querySelector(".search-input");
  const toggleBtn = document.getElementById("search-toggle");
  const results = document.getElementById("search-results");

  if (!wrap || !input || !toggleBtn || !results) return;

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    wrap.classList.toggle("open");
    if (wrap.classList.contains("open")) input.focus();
    else {
      input.value = "";
      results.classList.remove("visible");
    }
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      results.classList.remove("visible");
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      results.classList.remove("visible");
      return;
    }

    results.innerHTML = matches
      .map(
        (p) =>
          '<div class="search-result-item" onclick="window.location=\'produs.html?id=' +
          p.id +
          "'\">" +
          '<div class="search-result-img">' +
          '<img src="' +
          p.img +
          '" alt="' +
          p.name +
          '" style="width:100%;height:100%;object-fit:cover;border-radius:4px" loading="lazy"/>' +
          "</div>" +
          "<div>" +
          '<div class="search-result-name">' +
          p.name +
          "</div>" +
          '<div class="search-result-price">' +
          p.price +
          " lei · " +
          p.cat +
          "</div>" +
          "</div>" +
          "</div>"
      )
      .join("");

    results.classList.add("visible");
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) {
      wrap.classList.remove("open");
      results.classList.remove("visible");
      input.value = "";
    }
  });
}

/* ─ Mobile nav ─ */
function initMobileNav() {
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => {
    if (e.target === nav) nav.classList.remove("open");
  });
}

/* ─ Active nav link ─ */
function setActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === page || (page === "" && href === "index.html"))
      a.classList.add("active");
  });
}

/* ─ Shared DOMContentLoaded init ─ */
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  updateFavBadge();
  initSearch();
  initMobileNav();
  setActiveNav();
});
