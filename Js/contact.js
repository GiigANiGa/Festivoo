/* ── FESTIVO — contact.js ──
   Pagina: contact.html
   Dependință: shared.js (încărcat înainte)

   Conține: submit formular contact cu toast de confirmare.
*/

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Mesajul tau a fost trimis!");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initContactForm();
});
