/* ============================================================
   techniques.js — Techniques index page
   - Reads window.TECHNIQUES from data-techniques.js
   - Renders link-cards that route to technique.html?id=<slug>
   ============================================================ */

(function () {
  'use strict';

  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s)
    : String(s);

  function cardHTML(t) {
    return `
      <a class="technique-card" href="technique.html?id=${escapeHtml(t.id)}">
        <p class="technique-card__eyebrow">${escapeHtml(t.eyebrow)}</p>
        <h2 class="technique-card__title">${escapeHtml(t.title)}</h2>
        <p class="technique-card__summary">${escapeHtml(t.summary)}</p>
        <span class="technique-card__more">Read on →</span>
      </a>
    `;
  }

  function init() {
    const grid = document.getElementById('techniques-grid');
    if (!grid) return;
    const list = window.TECHNIQUES || [];
    if (!list.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = list.map(cardHTML).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
