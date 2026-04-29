/* ============================================================
   beans.js — Beans index page
   - Reads window.BEANS from data-beans.js
   - Renders link-cards that route to bean.html?id=<slug>
   ============================================================ */

(function () {
  'use strict';

  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s)
    : String(s);

  function cardHTML(b) {
    return `
      <a class="bean-card" href="bean.html?id=${escapeHtml(b.id)}">
        <p class="bean-card__eyebrow">${escapeHtml(b.eyebrow)}</p>
        <h2 class="bean-card__title">${escapeHtml(b.title)}</h2>
        <p class="bean-card__summary">${escapeHtml(b.summary)}</p>
        <span class="bean-card__more">Read on →</span>
      </a>
    `;
  }

  function init() {
    const grid = document.getElementById('beans-grid');
    if (!grid) return;
    const list = window.BEANS || [];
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
