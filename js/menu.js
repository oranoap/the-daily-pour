/* ============================================================
   menu.js — Today's Menu (search, filter, sort, paginate, FLIP)
   Single state object; one render() function paints everything.
   ============================================================ */

(function () {
  'use strict';

  const PER_PAGE = 24;

  // --- State -------------------------------------------------
  const state = {
    search: '',
    categories: new Set(), // empty = "All"
    sort: 'az',
    page: 1,
  };

  // --- DOM refs ----------------------------------------------
  let grid, filtersEl, searchInput, sortSelect, countEl,
      emptyEl, loadMoreEl, loadMoreBtn;

  // --- Sort comparators --------------------------------------
  const SORTS = {
    az:        (a, b) => a.name.localeCompare(b.name),
    cheap:     (a, b) => a.homeCost - b.homeCost,
    expensive: (a, b) => b.homeCost - a.homeCost,
    quickest:  (a, b) => a.minutes - b.minutes,
    savings:   (a, b) => (b.cafePrice - b.homeCost) - (a.cafePrice - a.homeCost),
  };

  // --- Derive visible list -----------------------------------
  function getFiltered() {
    const all = window.RECIPES || [];
    const q = state.search.trim().toLowerCase();
    const cats = state.categories;

    let list = all.filter((r) => {
      if (cats.size > 0 && !cats.has(r.category)) return false;
      if (!q) return true;
      // Search across name, description, note, category label
      const hay = (
        (r.name || '') + ' ' +
        (r.description || '') + ' ' +
        (r.note || '') + ' ' +
        (r.category || '')
      ).toLowerCase();
      return hay.includes(q);
    });

    const cmp = SORTS[state.sort] || SORTS.az;
    list.sort(cmp);
    return list;
  }

  function getVisible(filtered) {
    return filtered.slice(0, state.page * PER_PAGE);
  }

  // --- Renderers ---------------------------------------------
  function renderChips() {
    const cats = window.RECIPE_CATEGORIES || {};
    const pieces = [];
    pieces.push(`
      <button type="button" class="menu-chip ${state.categories.size === 0 ? 'menu-chip--active' : ''}"
              data-cat="" aria-pressed="${state.categories.size === 0}">All</button>
    `);
    Object.keys(cats).forEach((id) => {
      const active = state.categories.has(id);
      pieces.push(`
        <button type="button" class="menu-chip ${active ? 'menu-chip--active' : ''}"
                data-cat="${id}" aria-pressed="${active}">${cats[id]}</button>
      `);
    });
    filtersEl.innerHTML = pieces.join('');
  }

  function cardWrapper(r) {
    const inner = (window.TDP && window.TDP.recipeCardHTML) ? window.TDP.recipeCardHTML(r) : '';
    return `<div class="card-flip" data-flip-id="${r.id}">${inner}</div>`;
  }

  function paint(visible) {
    grid.innerHTML = visible.map(cardWrapper).join('');
  }

  function updateMeta(filteredCount, visibleCount) {
    if (filteredCount === 0) {
      countEl.textContent = '';
      emptyEl.hidden = false;
      grid.hidden = true;
      loadMoreEl.hidden = true;
      return;
    }
    grid.hidden = false;
    emptyEl.hidden = true;
    const drinks = filteredCount === 1 ? 'drink' : 'drinks';
    if (visibleCount < filteredCount) {
      countEl.textContent = `showing ${visibleCount} of ${filteredCount} ${drinks}`;
      loadMoreEl.hidden = false;
    } else {
      countEl.textContent = `${filteredCount} ${drinks}`;
      loadMoreEl.hidden = true;
    }
  }

  // --- Render with FLIP --------------------------------------
  function render(opts) {
    opts = opts || {};
    const filtered = getFiltered();
    const visible = getVisible(filtered);

    // FLIP capture before swap. Skip on first render or when GSAP/Flip
    // isn't available — just paint without animation.
    const canFlip = !opts.skipFlip
      && window.gsap && window.Flip
      && grid.children.length > 0
      && !matchMedia('(prefers-reduced-motion: reduce)').matches;

    let snapshot = null;
    if (canFlip) {
      snapshot = window.Flip.getState(grid.querySelectorAll('.card-flip'), {
        props: 'opacity',
      });
    }

    paint(visible);
    updateMeta(filtered.length, visible.length);

    if (canFlip && snapshot) {
      window.Flip.from(snapshot, {
        duration: 0.5,
        ease: 'power2.out',
        absolute: true,
        scale: false,
        // Cards filtered out: fade & shrink away.
        onLeave: (els) => window.gsap.to(els, {
          opacity: 0,
          y: 8,
          duration: 0.3,
          ease: 'power1.in',
        }),
        // Cards filtered in: fade & rise into place.
        onEnter: (els) => window.gsap.fromTo(els,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        ),
      });
    }
  }

  // --- Listeners ---------------------------------------------
  function attachListeners() {
    // Live search — no debounce; 200 recipes filter cheaply.
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      state.page = 1;
      render();
    });

    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });

    // Chip clicks — delegate from the filters container.
    filtersEl.addEventListener('click', (e) => {
      const chip = e.target.closest('.menu-chip');
      if (!chip) return;
      const cat = chip.dataset.cat;
      if (cat === '') {
        state.categories.clear();
      } else if (state.categories.has(cat)) {
        state.categories.delete(cat);
      } else {
        state.categories.add(cat);
      }
      state.page = 1;
      renderChips();
      render();
    });

    loadMoreBtn.addEventListener('click', () => {
      state.page += 1;
      render();
    });
  }

  // --- Init --------------------------------------------------
  function init() {
    grid         = document.getElementById('menu-grid');
    filtersEl    = document.getElementById('menu-filters');
    searchInput  = document.getElementById('menu-search-input');
    sortSelect   = document.getElementById('menu-sort-select');
    countEl      = document.getElementById('menu-count');
    emptyEl      = document.getElementById('menu-empty');
    loadMoreEl   = document.getElementById('menu-load-more');
    loadMoreBtn  = document.getElementById('menu-load-more-btn');

    if (!grid || !filtersEl) return;

    renderChips();
    render({ skipFlip: true });
    attachListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
