/* ── FESTIVO — promo-modal.js ──
   Adaugă în index.html:  <script src="Js/promo-modal.js"></script>
   SAU copiază direct în Js/index.js
*/

(function () {
  // Nu afișa din nou dacă userul l-a închis în această sesiune
  if (sessionStorage.getItem("festivo_promo_seen") === "1") return;

  const DELAY_MS = 5000; // 5 secunde

  function openPromo() {
    const overlay = document.getElementById("promo-overlay");
    if (!overlay) return;
    overlay.classList.add("visible");
    document.body.style.overflow = "hidden"; // blochează scroll
  }

  function closePromo() {
    const overlay = document.getElementById("promo-overlay");
    if (!overlay) return;
    overlay.classList.remove("visible");
    document.body.style.overflow = "";
    sessionStorage.setItem("festivo_promo_seen", "1");
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(openPromo, DELAY_MS);

    // Închide la X
    document
      .getElementById("promo-close")
      ?.addEventListener("click", closePromo);

    // Închide la "Nu, mulțumesc"
    document
      .getElementById("promo-skip")
      ?.addEventListener("click", closePromo);

    // Închide la click pe overlay (în afara modalului)
    document
      .getElementById("promo-overlay")
      ?.addEventListener("click", function (e) {
        if (e.target === this) closePromo();
      });

    // Închide la Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePromo();
    });
  });
})();

/* ─ Copy promo code ─ */
function copyPromoCode(btn) {
  navigator.clipboard.writeText("FESTIVO10").then(function () {
    btn.textContent = "Copiat ✓";
    btn.classList.add("copied");
    setTimeout(function () {
      btn.textContent = "Copiază";
      btn.classList.remove("copied");
    }, 2000);
  });
}
