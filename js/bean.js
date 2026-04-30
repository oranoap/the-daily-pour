/* ============================================================
   bean.js — Bean topic detail page
   - Reads ?id from the URL, looks up the topic in
     window.BEANS (from data-beans.js).
   - Missing/unknown id → location.replace('beans.html').
   - Renders the article: header + sectioned body.
   - Below the article, shows two suggestions to keep reading.
   ============================================================ */

(function () {
  'use strict';

  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s)
    : String(s);

  function sectionHTML(s) {
    return `
      <section class="bean__section">
        <h2 class="bean__section-title">${escapeHtml(s.heading)}</h2>
        <div class="bean__section-body">${s.body || ''}</div>
      </section>
    `;
  }

  function relatedCardHTML(b) {
    return `
      <a class="related-card" href="bean.html?id=${escapeHtml(b.id)}">
        <p class="related-card__date">${escapeHtml(b.eyebrow)}</p>
        <h3 class="related-card__title">${escapeHtml(b.title)}</h3>
        <p class="related-card__excerpt">${escapeHtml(b.summary || '')}</p>
        <span class="related-card__more">Read on →</span>
      </a>
    `;
  }

  function init() {
    const root = document.getElementById('bean-root');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const all = window.BEANS || [];
    const b = id ? all.find((x) => x.id === id) : null;

    if (!b) {
      location.replace('beans.html');
      return;
    }

    if (window.TDP && window.TDP.setMeta) {
      window.TDP.setMeta({
        title: b.title + ' · The Daily Pour',
        description: b.summary || '',
        url: 'https://dailypour.cafe/bean.html?id=' + b.id,
      });
    } else {
      document.title = b.title + ' · The Daily Pour';
    }

    // Two related cards: the next two in the list, wrapping around.
    const idx = all.indexOf(b);
    const related = [];
    for (let i = 1; i <= 2 && all.length > 1; i++) {
      related.push(all[(idx + i) % all.length]);
    }

    root.innerHTML = `
      <article class="bean">
        <header class="bean__header">
          <p class="bean__eyebrow">${escapeHtml(b.eyebrow)}</p>
          <h1 class="bean__title">${escapeHtml(b.title)}</h1>
          ${b.summary ? `<p class="bean__summary">${escapeHtml(b.summary)}</p>` : ''}
        </header>

        <div class="bean__body">
          ${(b.sections || []).map(sectionHTML).join('')}
        </div>

        <footer class="bean__footer">
          <a class="bean__back" href="beans.html">← back to beans</a>
        </footer>
      </article>

      ${related.length ? `
        <aside class="related" aria-label="More on beans">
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
