/* ── FESTIVO — produs.js ──
   Pagina: produs.html
   Dependință: shared.js (încărcat înainte)

   Conține: populare detalii produs din URL,
            galerie imagini cu thumbs, control cantitate.
*/

/* ─ Populare pagina de produs din URL ?id= ─ */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));

  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  // Titlu
  document.querySelector(".product-title-lg").innerHTML = product.name;

  // Preț
  document.querySelector(".price-lg").innerHTML =
    product.price +
    ' <span style="font-size:1.2rem;color:var(--text-mid)">lei</span>';

  // Categorie
  document.querySelector(".section-label").textContent = product.cat;

  // Imagine principală
  const mainImg = document.getElementById("gallery-main-img");
  if (mainImg) mainImg.src = product.img;

  // Thumb-uri galerie
  const thumbsContainer = document.getElementById("gallery-thumbs");
  if (thumbsContainer) {
    thumbsContainer.innerHTML = "";

    product.images.forEach((img, index) => {
      const thumb = document.createElement("div");
      thumb.className = index === 0 ? "thumb active" : "thumb";
      thumb.dataset.img = img;
      thumb.innerHTML = `
        <img src="${img}"
          style="width:100%;height:100%;object-fit:cover;display:block"/>
      `;

      thumb.addEventListener("click", function () {
        document.querySelectorAll(".thumb").forEach((t) => {
          t.classList.remove("active");
        });
        thumb.classList.add("active");
        mainImg.style.opacity = "0";
        setTimeout(() => {
          mainImg.src = img;
          mainImg.style.opacity = "1";
        }, 150);
      });

      thumbsContainer.appendChild(thumb);
    });
  }

  // Control cantitate
  initQty();
});

/* ─ Quantity controls ─ */
function initQty() {
  document.querySelectorAll(".qty-control").forEach((ctrl) => {
    const minus = ctrl.querySelector("[data-minus]");
    const plus = ctrl.querySelector("[data-plus]");
    const display = ctrl.querySelector(".qty-num");
    let val = parseInt(display?.textContent || "1");

    minus?.addEventListener("click", () => {
      if (val > 1) {
        val--;
        display.textContent = val;
      }
    });
    plus?.addEventListener("click", () => {
      val++;
      display.textContent = val;
    });
  });
}
