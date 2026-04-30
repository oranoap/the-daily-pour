/* ============================================================
   recipe.js — recipe detail page
   - Reads ?id from URL, looks up the recipe in window.RECIPES.
     Invalid id → location.replace('menu.html') (no history pollution).
   - Renders the page.
   - Wires the cost calculator: live updates with GSAP count-up.
   ============================================================ */

(function () {
  'use strict';

  // Per-element animation tracker so rapid input changes don't
  // queue up overlapping tweens fighting over textContent.
  const tweens = new WeakMap();

  // Shared helpers live in main.js → window.TDP. Tiny local
  // wrappers so callers below can read straight.
  const escapeHtml = (s) => (window.TDP && window.TDP.escapeHtml)
    ? window.TDP.escapeHtml(s) : String(s);
  const formatIngredient = (s) => (window.TDP && window.TDP.formatIngredient)
    ? window.TDP.formatIngredient(s) : escapeHtml(s);

  function renderRecipe(r) {
    const cats = window.RECIPE_CATEGORIES || {};
    const catLabel = cats[r.category] || r.category || '';
    const ingredients = (r.ingredients || []).map(
      (line) => `<li>${formatIngredient(line)}</li>`
    ).join('');
    const steps = (r.steps || []).map(
      (line) => `<li>${escapeHtml(line)}</li>`
    ).join('');

    const meta = [
      catLabel,
      `${r.minutes || '?'} min · ${r.difficulty || ''}`,
      r.source ? `from ${r.source}` : null,
    ].filter(Boolean);

    const metaHTML = meta
      .map((bit, i) => (i === 0 ? '' : '<span class="recipe__sep">·</span>') + `<span>${escapeHtml(bit)}</span>`)
      .join(' ');

    return `
      <article class="recipe">
        <header class="recipe__header">
          <p class="eyebrow eyebrow--sm">— a recipe card —</p>
          <h1 class="recipe__title">${escapeHtml(r.name)}</h1>
          <p class="recipe__desc">${escapeHtml(r.description || r.note || '')}</p>
          <div class="recipe__meta">${metaHTML}</div>
        </header>

        <div class="recipe__body">
          <section class="recipe__ingredients">
            <h2 class="recipe__sub">Ingredients</h2>
            <ul>${ingredients}</ul>
          </section>
          <section class="recipe__steps">
            <h2 class="recipe__sub">Steps</h2>
            <ol>${steps}</ol>
          </section>
        </div>

        <section class="recipe__cost">
          <h2 class="recipe__sub recipe__sub--cost">What it costs</h2>
          <p class="cost-calc__intro">
            At
            <input id="cups-input" type="number"
                   value="${(window.PRICING && window.PRICING.defaultCupsPerWeek) || 5}"
                   min="${(window.PRICING && window.PRICING.minCupsPerWeek) || 1}"
                   max="${(window.PRICING && window.PRICING.maxCupsPerWeek) || 50}"
                   inputmode="numeric" aria-label="Cups per week" />
            cups a week, you'd save <strong data-cost-out="weekly">$0.00</strong> weekly.
            That's <strong data-cost-out="yearly">$0.00</strong> a year.
          </p>
          <div class="cost-calc__breakdown">
            <div>
              <div class="cost-calc__num" data-cost-out="per-cup">$0.00</div>
              <div class="cost-calc__lab">saved per cup</div>
            </div>
            <div>
              <div class="cost-calc__num" data-cost-out="weekly">$0.00</div>
              <div class="cost-calc__lab">a week</div>
            </div>
            <div>
              <div class="cost-calc__num" data-cost-out="monthly">$0.00</div>
              <div class="cost-calc__lab">a month</div>
            </div>
            <div>
              <div class="cost-calc__num" data-cost-out="yearly">$0.00</div>
              <div class="cost-calc__lab">a year</div>
            </div>
          </div>
          <p class="cost-calc__compare">
            Compared to <strong>$${r.cafePrice.toFixed(2)}</strong>${r.cafeReference ? ' at ' + escapeHtml(r.cafeReference) : ''}.
          </p>
          ${(window.PRICING && window.PRICING.disclaimer)
              ? `<p class="cost-calc__disclaimer">${escapeHtml(window.PRICING.disclaimer)}</p>`
              : ''
          }
        </section>

        <a class="recipe__back" href="menu.html">← back to recipes</a>
      </article>
    `;
  }

  function setCost(key, value, decimals) {
    const els = document.querySelectorAll('[data-cost-out="' + key + '"]');
    decimals = decimals == null ? 2 : decimals;
    els.forEach((el) => {
      const cur = parseFloat(el.dataset.current || '0');
      // Kill any in-flight tween on this element to prevent overlap.
      if (tweens.has(el)) {
        try { tweens.get(el).kill(); } catch (_) {}
        tweens.delete(el);
      }
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (window.gsap && !reduce) {
        const obj = { v: cur };
        const tw = window.gsap.to(obj, {
          v: value,
          duration: 0.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = '$' + obj.v.toFixed(decimals);
          },
        });
        tweens.set(el, tw);
      } else {
        el.textContent = '$' + value.toFixed(decimals);
      }
      el.dataset.current = String(value);
    });
  }

  function setupCostCalc(recipe) {
    const cupsInput = document.getElementById('cups-input');
    if (!cupsInput) return;
    const P = window.PRICING || {};
    const minCups = P.minCupsPerWeek || 1;
    const maxCups = P.maxCupsPerWeek || 50;
    const w2m = P.weeklyToMonthly || 4.33;
    const w2y = P.weeklyToYearly || 52;

    function readCups() {
      let n = parseFloat(cupsInput.value);
      if (isNaN(n)) n = P.defaultCupsPerWeek || 5;
      return Math.max(minCups, Math.min(maxCups, n));
    }

    function recompute() {
      const cups = readCups();
      const perCup = recipe.cafePrice - recipe.homeCost;
      const weekly = perCup * cups;
      const monthly = weekly * w2m;
      const yearly = weekly * w2y;

      setCost('per-cup', perCup, 2);
      setCost('weekly',  weekly,  2);
      setCost('monthly', monthly, 2);
      setCost('yearly',  yearly,  2);
    }

    cupsInput.addEventListener('input', recompute);
    cupsInput.addEventListener('change', () => {
      // On change (blur/enter), clamp the visible value too so the
      // user sees what their input actually computed against.
      const clamped = readCups();
      if (parseFloat(cupsInput.value) !== clamped) {
        cupsInput.value = clamped;
      }
    });

    recompute();
  }

  function init() {
    const root = document.getElementById('recipe-root');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const all = window.RECIPES || [];
    const recipe = id ? all.find((r) => r.id === id) : null;

    if (!recipe) {
      // Spec §5.4: invalid id → redirect to menu.html.
      // Use replace so the broken URL isn't kept in history.
      location.replace('menu.html');
      return;
    }

    const saved = (recipe.cafePrice - recipe.homeCost).toFixed(2);
    const desc = recipe.description + ' Make it at home for $' + recipe.homeCost.toFixed(2) + ' instead of paying $' + recipe.cafePrice.toFixed(2) + ' at the cafe — save $' + saved + ' a cup.';
    if (window.TDP && window.TDP.setMeta) {
      window.TDP.setMeta({
        title: recipe.name + ' · The Daily Pour',
        description: desc,
        url: 'https://dailypour.cafe/recipe.html?id=' + recipe.id,
      });
    } else {
      document.title = recipe.name + ' · The Daily Pour';
    }
    root.innerHTML = renderRecipe(recipe);
    setupCostCalc(recipe);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
