/* ============================================================
   journal.js — Journal index page
   - Fetches content/posts.json (managed by Decap CMS at /admin/)
   - Sorts newest first
   - Renders a vertical list of post cards
   - Whole card is a link to post.html?id=<slug>
   ============================================================ */

(function () {
  'use strict';

  const POSTS_URL = 'content/posts.json';
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];

  function escapeHtml(s) {
    return (window.TDP && window.TDP.escapeHtml)
      ? window.TDP.escapeHtml(s)
      : String(s);
  }

  function formatDate(iso) {
    if (!iso) return '';
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso;
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    return MONTHS_LONG[month] + ' ' + day + ', ' + year;
  }

  function postCardHTML(p) {
    return `
      <a class="post-card" href="post.html?id=${escapeHtml(p.id)}">
        <p class="post-card__date">${escapeHtml(formatDate(p.date))}</p>
        <h2 class="post-card__title">${escapeHtml(p.title)}</h2>
        <p class="post-card__excerpt">${escapeHtml(p.excerpt || '')}</p>
        <span class="post-card__more">Read more →</span>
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
    const list = document.getElementById('journal-list');
    const empty = document.getElementById('journal-empty');
    if (!list) return;

    const all = await loadPosts();
    const posts = all.slice().sort((a, b) =>
      (b.date || '').localeCompare(a.date || ''));

    if (!posts.length) {
      list.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;
    list.innerHTML = posts.map(postCardHTML).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
