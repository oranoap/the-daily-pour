# The Daily Pour — Engineering Spec

**Version:** 2.0
**Date:** April 24, 2026

---

## How to use this document

This spec is the **functional and content source of truth** for the site. Pair it with the Claude Design handoff bundle at `C:\Users\Oranp\Downloads\Coffee Shops\design_handoff_daily_pour_homepage` — that's the **visual source of truth** for colors, typography, spacing, the homepage layout, and the five scroll scenes.

When the bundle and this spec disagree on visuals: bundle wins.
When they disagree on logic, content, scope, or features: this spec wins.

---

## 1. Project overview

A static website for "The Daily Pour" — a cozy rustic coffee site featuring 200 cafe drink recipes, the cost to make each at home vs. buying it at a cafe, and a small editorial blog about coffee culture and technique.

**The signature visual idea (from the design bundle):** the coffee shop draws itself as you scroll. Hand-illustrated SVG scenes (espresso machine, pour, recipe book, pastry case, chalkboard menu) animate their strokes in as they enter the viewport.

**Primary user flows:**
1. Land on the homepage, watch the new hero animation, scroll through the cafe-drawing scenes.
2. Browse 200 recipes on the Today's Menu page with search, category filters, sort, and pagination.
3. Read a recipe — see ingredients, steps, and a per-recipe cost calculator with weekly/monthly/yearly savings.
4. Read the blog (the "Journal") for coffee technique posts and cafe culture.
5. Optionally toggle ambient cafe music.

---

## 2. Tech stack

- **HTML, CSS, JavaScript (ES modules)** — vanilla, no framework.
- **GSAP** — animation library, loaded from CDN.
- **Google Fonts** — Fraunces (headings), Lora (body), Caveat (handwritten accents).

**No build tooling.** No Node, no npm, no React, no bundler. Open `index.html` in a browser to develop.

**Important:** the design bundle's components are written in JSX (React). Claude Code should **port them to vanilla JS** — keep the SVG path strings verbatim, the color tokens verbatim, the motion timings verbatim, but rewrite the React component logic as plain DOM/JS. Don't import React.

**Deployment:** Netlify drag-and-drop static hosting.

---

## 3. Design system (pull verbatim from bundle README.md)

- **Colors:** cream `#F4EBDD`, creamWarm `#F0E3CE`, creamDeep `#EADBC4`, paper `#FBF5EA`, espresso `#2B1D14`, espressoSoft `#4A3528`, caramel `#B8733A`, sage `#7C8B6F`, chalk `#1F1A17`, chalkDust `#E8E0D2`.
- **Fonts:** Fraunces (headings), Caveat (handwritten accents), Lora (body).
- **Type scale, spacing, radius, shadows:** see bundle README.
- **Motion timings:** see bundle README.

Set these as CSS custom properties in `css/base.css`.

---

## 4. File structure

```
the-daily-pour/
├── index.html              Homepage
├── menu.html               Today's Menu (200 recipes, search/filter/sort/paginate)
├── recipe.html             Recipe detail (loads by ?id=)
├── journal.html            Blog index
├── post.html               Blog post detail (loads by ?id=)
├── css/
│   ├── base.css
│   ├── components.css
│   └── pages.css
├── js/
│   ├── data-recipes.js
│   ├── data-posts.js
│   ├── data-pricing.js
│   ├── home.js
│   ├── menu.js
│   ├── recipe.js
│   ├── journal.js
│   ├── post.js
│   ├── music.js
│   └── main.js
├── audio/
│   └── *.mp3               Royalty-free cafe ambient (Pixabay Music)
├── images/                 SVG illustrations from the bundle, photo assets
└── favicon.ico
```

---

## 5. Page-by-page spec

### 5.1 Sticky chalkboard nav (every page)

From the bundle, exactly. One change: add **"Journal"** to the nav links.

Final link order (Caveat 22px, chalkDust): **Today's Menu · Techniques · Beans · Journal · Our Story**

(Techniques, Beans, Our Story are placeholder links for v2 — for v1 they can route to `#` or be hidden.)

### 5.2 Homepage (`index.html`)

Top to bottom:

1. **Nav** (5.1)
2. **Hero — NEW concept (replaces bundle's `drawing-cup.jsx`):**
   - When the page loads, an animated line-drawn story plays out as a single SVG illustration in four beats:
     - **Beat 1 (~2s):** Hand-drawn lines sketch a full coffee shop scene (counter, espresso machine, customers, shelves), loose travel-journal style.
     - **Beat 2 (~1s):** The shop scene dissolves — strokes erase or fade gracefully.
     - **Beat 3 (~2s):** A close-up scene draws in: a hand pouring coffee from a carafe into a cup, steam rising.
     - **Beat 4 (~1s):** The filled cup is set down on a wooden table — final still frame.
   - When the cup settles, it sits to the right side. To its left, the headline fades in: **Your favorite coffee recipes**
   - Only hero copy. No subheading, no CTA button.
   - Drawing style and stroke values match the bundle's existing illustrations.
3. **Five scroll scenes** — verbatim from the bundle (`scroll-scenes.jsx`). Espresso machine → pour → recipe book → pastry case → chalkboard menu. Each draws on intersection. Per-scene loops (steam, stirring, ripples) start after the draw completes. Body copy from bundle's `index.html` verbatim.
4. **Savings strip** — verbatim from bundle, but update the third stat to **200 — "recipes to get you started"**. First two stats unchanged.
5. **Today's pour (Recipe of the Day)** — section between savings strip and featured recipes. Section header in Caveat: "— today's pour —". A single recipe card styled like a hand-written menu card: name, one-line description, ingredients, steps. **Rotates daily** (not per-page-load) — same recipe for everyone visiting on the same calendar day. Logic in section 7. Caveat note at bottom: "back tomorrow with something new."
6. **Featured recipes strip** — six recipe cards, bundle's existing layout. Hand-picked highlights (latte, cappuccino, cold brew, flat white, mocha, cortado).
7. **Footer** — verbatim from bundle.

### 5.3 Today's Menu (`menu.html`) — needs UI beyond the bundle

The bundle handles only 6 recipes. With 200 we need:

**Header:** "Today's Menu" in chalkboard style.

**Search bar:** sticky below the nav. Live filter as user types. Caveat placeholder ("search for a drink..."), rustic styling.

**Category filter chips:** horizontal scroll on mobile. Categories: All, Hot espresso, Cold espresso, Drip & pour-over, Cold brew, Tea-based, Specialty / flavored, Regional classics, Dessert / spiked, Seasonal. Multi-select; chips combine with OR.

**Sort dropdown:** A–Z (default) · cheapest first · most expensive first · quickest · most savings.

**Recipe grid:** bundle's recipe card design, three columns desktop, one mobile. Same hover (lift + sage badge).

**Pagination:** 24 per page, "Load more" button. Or infinite scroll on mobile.

**Empty state:** Caveat note "— nothing matches — try a different search —" plus an empty-cup line-art.

**Sort/filter changes use GSAP FLIP** to reshuffle cards smoothly.

### 5.4 Recipe detail (`recipe.html`)

Reads `?id=<slug>` from URL, looks up recipe in `data-recipes.js`. Invalid id → redirect to `menu.html`.

Layout: hand-written recipe card on a wooden table.

1. Recipe name (Fraunces 52), one-line description (Lora italic), category tag, source/attribution.
2. Two-column desktop, stacked mobile:
   - Left: ingredients (imperial, Caveat for quantities, Lora for names).
   - Right: numbered steps in Lora.
3. **Cost calculator** (section 6).
4. "← back to today's menu" link in Caveat.

### 5.5 Journal (`journal.html`) — NEW

Blog index. Same nav and footer.

**Header:** Caveat eyebrow "— the journal —", Fraunces H2 "Notes on coffee, mostly."

**Body:** vertical list of post cards (not a grid — feels editorial).

**Post card** (paper bg, no border, dashed creamDeep rule between cards):
- Date in Caveat espressoSoft
- Title in Fraunces 32px
- Excerpt in Lora 18px (max 3 lines)
- "Read more →" in Caveat caramel
- Whole card clickable → `post.html?id=<slug>`

**v1 starter posts (Claude Code creates):** 5–8 posts on coffee technique and culture. Suggested topics:
- "How to taste like a coffee buyer" — basic cupping concepts.
- "Your espresso is bitter. Here's why." — extraction primer.
- "Microfoam, not bubbles" — milk steaming basics.
- "The economics of a coffee habit" — math behind home brewing payback.
- "What pour-over actually does" — why manual brewing matters.
- "A tour of cafe culture, in twelve drinks" — regional variations.
- "The minimum viable home setup" — gear without gear-snobbery.
- "Why I keep coming back to a cortado" — short opinion piece.

Each post: 600–1200 words, Lora body, Fraunces headings, occasional Caveat pull quotes.

### 5.6 Blog post detail (`post.html`)

Reads `?id=<slug>`. Long-form reading layout, max-width 720px, generous line-height, paper bg.

Top: Caveat date, Fraunces H1 title, Lora italic excerpt as subhead.
Body: Lora 19px, line-height 1.7, Fraunces H2 subheadings, optional Caveat pull quotes.
Bottom: "← back to the journal" link, then 2 related-post cards.

---

## 6. Cost calculator (per recipe)

**Input:** number input, cups per week (default 5, min 1, max 50).

**Per-recipe constants:** `homeCost`, `cafePrice`, `cafeReference`.

**Outputs (animated count-up via GSAP, 600ms ease-out):**
- Per cup saved: `cafePrice - homeCost`
- Weekly: `savings * cupsPerWeek`
- Monthly: `weekly * 4.33`
- Yearly: `weekly * 52`

**Tone:** "At 5 cups a week, you'd save $21.80 weekly. That's $1,133.60 a year."

Editable in `data-pricing.js`.

---

## 7. Daily Recipe of the Day rotation

Deterministic per calendar day:

```javascript
function getDailyRecipe(recipes) {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now - new Date(now.getFullYear(), 0, 0)) / 86400000
  );
  const seed = (now.getFullYear() * 366 + dayOfYear) % recipes.length;
  return recipes[seed];
}
```

Rotates at local midnight. Static-friendly — computed in browser.

---

## 8. Music toggle

- Off by default. Browsers block autoplay anyway.
- Royalty-free tracks from Pixabay Music in `audio/`. 2–3 MP3s, looped, random selection.
- Toggle in fixed bottom-right corner. Click to fade in over 2s, click again to fade out.
- Volume 30%, no slider in v1.
- State persisted across pages via `sessionStorage`.

---

## 9. Recipe data — 200 recipes

### 9.1 Status

Launch target is 200 recipes. Producing all 200 is a multi-session task. The data file scales — site works with however many are present.

### 9.2 Recipe object shape

```javascript
{
  id: "latte",
  name: "Cafe Latte",
  category: "hot-espresso",
  description: "Silky microfoam, a slow pour.",
  ingredients: [
    "1 double shot espresso (about 2 fl oz, from 18g beans)",
    "6 fl oz whole milk"
  ],
  steps: [
    "Pull a double shot of espresso into a warmed cup.",
    "Steam 6 fl oz of milk to about 150F with light foam.",
    "Pour the milk in steadily, finishing with a thin foam layer."
  ],
  homeCost: 0.92,
  cafePrice: 5.75,
  cafeReference: "Starbucks grande",
  minutes: 6,
  difficulty: "Easy",
  note: "Silky microfoam, a slow pour.",
  source: "Italian tradition"
}
```

### 9.3 Categories (10 — these populate the filter chips)

`hot-espresso`, `cold-espresso`, `drip-pour-over`, `cold-brew`, `tea-based`, `specialty`, `regional`, `dessert-spiked`, `seasonal`, `non-coffee`

### 9.4 Sourcing approach

Recipe content delivered in batches from Cowork. Claude Code does NOT need to source recipes — only build the structure. If `data-recipes.js` is empty or partial when CC starts, build against the schema and a small placeholder set; data backfills separately.

### 9.5 Pricing constants (`data-pricing.js`)

USD, US grocery averages April 2026 estimates. Editable.

---

## 10. Build phases

1. **Foundation.** File structure. Design tokens into `base.css`. Google Fonts. GSAP CDN. Sticky nav. Footer. Stub pages.
2. **Port bundle's homepage.** Translate JSX scenes to vanilla JS. Verify scroll scenes draw correctly. Verify savings strip count-up.
3. **New hero.** Four-beat dissolve animation (replaces `drawing-cup.jsx`). SVG line drawing, GSAP timeline, headline fade-in after final beat.
4. **Recipe data layer.** `data-recipes.js`, `data-pricing.js`. Schema and seed recipes.
5. **Today's Menu page.** Recipe card port. Search. Filter chips. Sort dropdown. Load-more. Empty state. GSAP FLIP.
6. **Recipe detail page.** Template. URL param parsing. Cost calculator with count-up.
7. **Daily Recipe of the Day.** Rotation logic on homepage.
8. **Journal index.** `data-posts.js`. Card list rendering.
9. **Blog post detail.** Long-form layout. URL param parsing.
10. **Music toggle.** Audio. Toggle UI. Fade. sessionStorage.
11. **Mobile pass.** All pages responsive.
12. **QA.** Browser testing. Console sweep. Lighthouse.
13. **Deploy.** Netlify drag-and-drop.

---

## 11. Out of scope for v1

User accounts, recipe submissions, post comments, newsletter signup, analytics, multi-language, e-commerce, affiliate links, full About page.

---

## 12. Success criteria

- All implemented recipes render correctly on desktop and mobile.
- Hero animation plays smoothly without jank.
- Five scroll scenes draw in correctly on intersection.
- Search, filter, sort, pagination all work on Today's Menu.
- Cost calculator math accurate to the cent and animates without glitch.
- Daily Recipe of the Day same for all visitors on the same day.
- Blog index and post pages render with at least 5 starter posts.
- Music toggle works and persists across navigation.
- Site loads in under 2 seconds.
- No console errors.
- Deployed to Netlify with a live URL.

---

## 13. Handoff

**One-line instruction to Claude Code:**

> *"Read this engineering spec and the design bundle at `C:\Users\Oranp\Downloads\Coffee Shops\design_handoff_daily_pour_homepage`. Build the site in vanilla HTML/CSS/JS + GSAP. Port the bundle's React components to vanilla. Work through the 13 build phases in order — check in after each phase. Explain your reasoning as you go."*

---