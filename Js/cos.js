/* ── FESTIVO — cos.js ──
   Pagina: cos.html
   Dependință: shared.js (încărcat înainte)

   Conține: afișare coș, modificare cantitate, ștergere produs,
            calcul subtotal + livrare + total.
*/

function renderCart() {
  const list = document.getElementById("cart-list");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  const shippingEl = document.getElementById("cart-shipping");
  const emptyEl = document.getElementById("cart-empty");

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = "";
    if (emptyEl) emptyEl.style.display = "block";
    if (subtotalEl) subtotalEl.textContent = "0 lei";
    if (shippingEl) shippingEl.textContent = "20 lei";
    if (totalEl) totalEl.textContent = "20 lei";
    return;
  }

  if (emptyEl) emptyEl.style.display = "none";

  list.innerHTML = cart
    .map((item, idx) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      const imgHTML = prod
        ? '<img src="' +
          prod.img +
          '" alt="' +
          item.name +
          '" style="width:100%;height:100%;object-fit:cover;border-radius:8px" loading="lazy"/>'
        : "";

      return (
        '<div class="cart-item">' +
        '<div class="cart-item-img">' + imgHTML + "</div>" +
        "<div>" +
        '<div class="cart-item-name">' + item.name + "</div>" +
        '<div class="cart-item-cat">' + item.cat + "</div>" +
        '<div class="cart-item-price">' + item.price + "</div>" +
        "</div>" +
        '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">' +
        '<div class="qty-control">' +
        '<button class="qty-btn" onclick="changeCartQty(' + idx + ',-1)">-</button>' +
        '<span class="qty-num">' + item.qty + "</span>" +
        '<button class="qty-btn" onclick="changeCartQty(' + idx + ',1)">+</button>' +
        "</div>" +
        '<button onclick="removeFromCart(' + idx + ')" ' +
        'style="background:none;border:none;font-size:0.8rem;color:var(--text-light);cursor:pointer;text-decoration:underline;font-family:\'DM Sans\',sans-serif">' +
        "elimina</button>" +
        "</div>" +
        "</div>"
      );
    })
    .join("");

  const subtotal = cart.reduce((s, i) => {
    const num = parseFloat(i.price.replace(" lei", "").replace(",", "."));
    return s + (isNaN(num) ? 0 : num * i.qty);
  }, 0);

  const shipping = subtotal > 200 ? 0 : 20;
  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(0) + " lei";
  if (shippingEl) shippingEl.textContent = shipping === 0 ? "Gratuit" : "20 lei";
  if (totalEl) totalEl.textContent = (subtotal + shipping).toFixed(0) + " lei";
}

function changeCartQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
  showToast("Produs eliminat din cos");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
});
