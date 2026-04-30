/* ============================================================
   post.js — blog post detail page
   - Fetches content/posts.json (managed by Decap CMS at /admin/)
   - Reads ?id from URL, looks up the post by id.
     Missing/unknown id → location.replace('journal.html').
   - Renders the body via marked.js (markdown → HTML).
   - Below the article, shows two most-recent related posts.
   ============================================================ */

(function () {
  'use strict';

  const POSTS_URL = 'content/posts.json';
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];

  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s)
    : String(s);

  function formatDate(iso) {
    if (!iso) return '';
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso;
    return MONTHS_LONG[parseInt(m[2], 10) - 1] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
  }

  // Convert post.body (markdown) → HTML via marked.
  // If marked failed to load (CDN blocked), fall back to a tiny
  // wrap-in-<p> so the user still sees text.
  function renderBody(md) {
    if (!md) return '';
    if (window.marked && typeof window.marked.parse === 'function') {
      return window.marked.parse(md);
    }
    return '<pre style="white-space: pre-wrap; font-family: var(--font-body);">' +
           escapeHtml(md) + '</pre>';
  }

  function relatedCardHTML(p) {
    return `
      <a class="related-card" href="post.html?id=${escapeHtml(p.id)}">
        <p class="related-card__date">${escapeHtml(formatDate(p.date))}</p>
        <h3 class="related-card__title">${escapeHtml(p.title)}</h3>
        <p class="related-card__excerpt">${escapeHtml(p.excerpt || '')}</p>
        <span class="related-card__more">Read more →</span>
      </a>
    `;
  }

  async function loadPosts() {
    try {
      const res = await fetch(POSTS_URL, { cache: 'no-cache' });
      if (!res.ok) return [];
      const data = await res.json();
      return (data && Array.isArray(data.posts)) ? data.posts : [];
    } catch (_) {
      return [];
    }
  }

  async function init() {
    const root = document.getElementById('post-root');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const all = await loadPosts();
    const post = id ? all.find((p) => p.id === id) : null;

    if (!post) {
      // No matching post → back to the journal index.
      location.replace('journal.html');
      return;
    }

    if (window.TDP && window.TDP.setMeta) {
      window.TDP.setMeta({
        title: post.title + ' · The Daily Pour',
        description: post.excerpt || '',
        url: 'https://dailypour.cafe/post.html?id=' + post.id,
      });
    } else {
      document.title = post.title + ' · The Daily Pour';
    }

    const related = all
      .filter((p) => p.id !== post.id)
      .slice()
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 2);

    root.innerHTML = `
      <article class="post">
        <header class="post__header">
          <p class="post__date">${escapeHtml(formatDate(post.date))}</p>
          <h1 class="post__title">${escapeHtml(post.title)}</h1>
          ${post.excerpt ? `<p class="post__excerpt">${escapeHtml(post.excerpt)}</p>` : ''}
        </header>
        <div class="post__body">${renderBody(post.body)}</div>
        <footer class="post__footer">
          <a class="post__back" href="journal.html">← back to the blog</a>
        </footer>
      </article>

      ${related.length ? `
        <aside class="related" aria-label="More from the blog">
          <p class="eyebrow eyebrow--sm">— more from the blog —</p>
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
