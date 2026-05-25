/* nav.js — injects shared navigation & footer into every page */

const NAV_HTML = `
<nav class="nav">
  <div class="nav-inner">
    <a href="index.html" class="nav-logo">Festivo<span>·</span></a>
    <ul class="nav-links">
      <li><a href="index.html">Acasă</a></li>
      <li><a href="categorii.html">Categorii</a></li>
      <li><a href="produse.html">Shop</a></li>
      <li><a href="despre.html">Despre noi</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <div class="search-wrap">
        <input type="text" class="search-input" placeholder="Caută produse…" autocomplete="off" />
        <button id="search-toggle" class="btn-icon" aria-label="Caută">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </button>
        <div id="search-results" class="search-results"></div>
      </div>
      <a href="produse.html" class="btn-icon fav-btn-nav" aria-label="Favorite" onclick="sessionStorage.setItem('openFavorites','1')" style="position:relative">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span class="fav-badge" style="display:none">0</span>
      </a>
      <a href="cos.html" class="btn-icon cart-btn" aria-label="Cos" style="position:relative">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="cart-badge" style="display:none">0</span>
      </a>
      <button id="menu-btn" class="btn-icon mobile-menu-btn" aria-label="Meniu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </div>
</nav>

<div id="mobile-nav" class="mobile-nav">
  <div class="mobile-nav-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
      <span style="font-family:'Cormorant Garamond',serif;font-size:1.4rem">Festivo<span style="color:var(--blush-dark)">·</span></span>
      <button onclick="document.getElementById('mobile-nav').classList.remove('open')" style="background:none;border:none;cursor:pointer;font-size:1.5rem;color:var(--text-mid)">×</button>
    </div>
    <a href="index.html">Acasă</a>
    <a href="categorii.html">Categorii</a>
    <a href="produse.html">Shop</a>
    <a href="despre.html">Despre noi</a>
    <a href="contact.html">Contact</a>
    <a href="cos.html" style="margin-top:1rem">🛍 Coș de cumpărături</a>
  </div>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>Festivo<span>·</span></h3>
        <p>Transformăm fiecare petrecere într-o amintire de neuitat. Produse premium pentru momente speciale.</p>
        <div class="footer-social" style="margin-top:1.5rem">
          <a href="#" class="social-link">in</a>
          <a href="#" class="social-link">ig</a>
          <a href="#" class="social-link">fb</a>
          <a href="#" class="social-link">tt</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Shop</h4>
        <ul>
          <li><a href="produse.html">Toate produsele</a></li>
          <li><a href="categorii.html">Categorii</a></li>
          <li><a href="produse.html">Noutăți</a></li>
          <li><a href="produse.html">Oferte</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Informații</h4>
        <ul>
          <li><a href="despre.html">Despre noi</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="#">Livrare & Retur</a></li>
          <li><a href="#">FAQ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <ul>
          <li><a href="#">Termeni & Condiții</a></li>
          <li><a href="#">Politica de Confidențialitate</a></li>
          <li><a href="#">Cookies</a></li>
          <li><a href="#">ANPC</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Festivo · Toate drepturile rezervate</span>
      <span>Creat cu ♡ în Moldova</span>
    </div>
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  const navEl = document.getElementById("nav-placeholder");
  const footerEl = document.getElementById("footer-placeholder");
  if (navEl) navEl.outerHTML = NAV_HTML;
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;
});
