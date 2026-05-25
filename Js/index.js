/* ── FESTIVO — index.js ──
   Pagina: index.html
   Dependință: shared.js (încărcat înainte)

   Homepage-ul nu are logică JS suplimentară —
   tot ce e necesar (cart badge, fav badge, search,
   mobile nav, active nav) este init-iat deja de shared.js.

   Adaugă aici orice logică specifică paginii principale
   (de ex. un slider hero, un carousel de produse recomandate etc.)
*/

document.addEventListener("DOMContentLoaded", () => {
  // Exemplu: afișează primele 4 produse ca "recomandate" pe homepage
  // Dacă ai un element cu id="home-featured-grid", decomentează blocul de jos:
  /*
  const featuredGrid = document.getElementById("home-featured-grid");
  if (featuredGrid) {
    const featured = PRODUCTS.slice(0, 4);
    featuredGrid.innerHTML = featured.map(buildProductCard).join("");
  }
  */
});
