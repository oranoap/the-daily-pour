/* ============================================================
   technique.js — Technique detail page
   - Reads ?id from the URL, looks up the technique in
     window.TECHNIQUES (from data-techniques.js).
   - Missing/unknown id → location.replace('techniques.html').
   - Renders the article: header + sectioned body. Section bodies
     are pre-formatted HTML strings (see data-techniques.js).
   - Below the article, shows two suggestions to keep reading.
   ============================================================ */

(function () {
  'use strict';

  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s)
    : String(s);

  function sectionHTML(s) {
    return `
      <section class="technique__section">
        <h2 class="technique__section-title">${escapeHtml(s.heading)}</h2>
        <div class="technique__section-body">${s.body || ''}</div>
      </section>
    `;
  }

  function relatedCardHTML(t) {
    return `
      <a class="related-card" href="technique.html?id=${escapeHtml(t.id)}">
        <p class="related-card__date">${escapeHtml(t.eyebrow)}</p>
        <h3 class="related-card__title">${escapeHtml(t.title)}</h3>
        <p class="related-card__excerpt">${escapeHtml(t.summary || '')}</p>
        <span class="related-card__more">Read on →</span>
      </a>
    `;
  }

  function init() {
    const root = document.getElementById('technique-root');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const all = window.TECHNIQUES || [];
    const t = id ? all.find((x) => x.id === id) : null;

    if (!t) {
      // No matching technique → back to the index.
      location.replace('techniques.html');
      return;
    }

    if (window.TDP && window.TDP.setMeta) {
      window.TDP.setMeta({
        title: t.title + ' · The Daily Pour',
        description: t.summary || '',
        url: 'https://dailypour.cafe/technique.html?id=' + t.id,
      });
    } else {
      document.title = t.title + ' · The Daily Pour';
    }

    // Two related cards: the next two in the list, wrapping around.
    const idx = all.indexOf(t);
    const related = [];
    for (let i = 1; i <= 2 && all.length > 1; i++) {
      related.push(all[(idx + i) % all.length]);
    }

    root.innerHTML = `
      <article class="technique">
        <header class="technique__header">
          <p class="technique__eyebrow">${escapeHtml(t.eyebrow)}</p>
          <h1 class="technique__title">${escapeHtml(t.title)}</h1>
          ${t.summary ? `<p class="technique__summary">${escapeHtml(t.summary)}</p>` : ''}
        </header>

        <div class="technique__body">
          ${(t.sections || []).map(sectionHTML).join('')}
        </div>

        <footer class="technique__footer">
          <a class="technique__back" href="techniques.html">← back to techniques</a>
        </footer>
      </article>

      ${related.length ? `
        <aside class="related" aria-label="More techniques">
          <p class="eyebrow eyebrow--sm">keep reading</p>
          <div class="related__list">
            ${related.map(relatedCardHTML).join('')}
          </div>
        </aside>
      ` : ''}
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
