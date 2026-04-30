/* ============================================================
   main.js — runs on every page
   - Marks the active nav link
   - Exposes window.TDP.observeFadeIns(root?) so any page that
     dynamically renders .fade-in elements (e.g. recipe cards
     created later in the page lifecycle) can wire them up too.
   ============================================================ */

(function () {
  'use strict';

  // Active nav link
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.chalk-nav__links a').forEach((a) => {
    const target = a.getAttribute('href');
    if (!target || target === '#') return;
    if (target === here) a.classList.add('is-active');
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function observeFadeIns(root) {
    root = root || document;
    const els = root.querySelectorAll('.fade-in:not(.is-in)');
    if (!els.length) return;
    if (reduce) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---------------------------------------------------------
  // Shared recipe card markup. Both the homepage's featured
  // strip and the Today's Menu grid render this — keeping it
  // here avoids drift. Each page wraps the returned card with
  // its own outer element (fade-in stagger, FLIP container, etc).
  // ---------------------------------------------------------
  function recipeCardHTML(r) {
    if (!r) return '';
    const saved = (r.cafePrice - r.homeCost).toFixed(2);
    return `
      <a class="recipe-card" href="recipe.html?id=${r.id}">
        <div class="recipe-card__badge" aria-hidden="true">
          <div class="recipe-card__badge-label">save</div>
          <div class="recipe-card__badge-amount">$${saved}</div>
        </div>
        <div class="recipe-card__icon" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M28 52 Q28 50 30 50 L82 50 Q84 50 84 52 L80 92 Q79 96 75 96 L37 96 Q33 96 32 92 Z"/>
            <path d="M32 58 L80 58" opacity="0.5"/>
            <path d="M84 60 Q98 60 98 72 Q98 84 84 84"/>
          </svg>
        </div>
        <h3 class="recipe-card__name">${r.name}</h3>
        <div class="recipe-card__meta">${r.minutes} min · ${r.difficulty}</div>
        <div class="recipe-card__note">"${r.note}"</div>
        <div class="recipe-card__prices">
          <div>At home · <strong>$${r.homeCost.toFixed(2)}</strong></div>
          <div class="strike">Cafe $${r.cafePrice.toFixed(2)}</div>
        </div>
      </a>`;
  }

  // ---------------------------------------------------------
  // String + ingredient helpers — used by recipe.html and the
  // homepage's Today's Pour card. Centralized to avoid drift.
  // ---------------------------------------------------------
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Quantity-name split for ingredient lines. The leading number
  // (with optional unit phrase) goes into a Caveat <span>; the
  // rest goes into a Lora <span>. Lines without a leading number
  // fall back to all-Lora.
  const _UNITS = '(?:fl oz|oz|tbsp|tsp|cups?|grams?|g|ml|lbs?|kg|pinch|pinches|dollops?|pumps?|sprigs?|shots?|double shot|single shot|tablespoons?|teaspoons?)';
  const _QTY_RE = new RegExp(
    '^(\\d+(?:[\\.\\/\\-]\\d+)?(?:\\s*' + _UNITS + ')?)\\s+(.+)$',
    'i'
  );
  function formatIngredient(line) {
    const m = String(line).match(_QTY_RE);
    if (m) {
      return (
        '<span class="ingredient-qty">' + escapeHtml(m[1]) + '</span> ' +
        '<span class="ingredient-name">' + escapeHtml(m[2]) + '</span>'
      );
    }
    return '<span class="ingredient-name">' + escapeHtml(line) + '</span>';
  }

  // Detail pages call this once they've loaded their data. Updates
  // title, description, canonical, and Open Graph + Twitter Card
  // tags so that crawlers and social previews get per-page metadata
  // even though the content is rendered client-side.
  function setMeta(opts) {
    const title = opts.title;
    const desc  = opts.description || '';
    const url   = opts.url || location.href.split('#')[0];
    if (title) document.title = title;

    function setOrCreate(selector, attr, value) {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const parts = selector.match(/\[([^=]+)="([^"]+)"\]/);
        if (parts) el.setAttribute(parts[1], parts[2]);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    }

    if (desc) setOrCreate('meta[name="description"]', 'content', desc);
    setOrCreate('meta[property="og:title"]',       'content', title || '');
    setOrCreate('meta[property="og:description"]', 'content', desc);
    setOrCreate('meta[property="og:url"]',         'content', url);
    setOrCreate('meta[name="twitter:title"]',       'content', title || '');
    setOrCreate('meta[name="twitter:description"]', 'content', desc);

    // Canonical link tag
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  // Public namespace — pages call TDP.observeFadeIns(node) after
  // they render dynamic content that contains .fade-in elements.
  window.TDP = window.TDP || {};
  window.TDP.observeFadeIns   = observeFadeIns;
  window.TDP.recipeCardHTML   = recipeCardHTML;
  window.TDP.escapeHtml       = escapeHtml;
  window.TDP.formatIngredient = formatIngredient;
  window.TDP.setMeta          = setMeta;

  // Initial pass for static .fade-in elements present at load time.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => observeFadeIns());
  } else {
    observeFadeIns();
  }
})();
