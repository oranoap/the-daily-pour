/* ============================================================
   data-pricing.js
   Shared pricing constants used by the cost calculator and
   the savings strip. Edit freely — these are USD US-grocery
   averages, April 2026.
   The per-recipe homeCost / cafePrice values live on each
   recipe in data-recipes.js. The numbers below are the
   building blocks those per-recipe figures should square with.
   ============================================================ */

window.PRICING = {
  // Cost-calculator inputs
  defaultCupsPerWeek: 5,
  minCupsPerWeek: 1,
  maxCupsPerWeek: 50,

  // Time multipliers
  // 4.33 = 52 weeks / 12 months
  weeklyToMonthly: 4.33,
  weeklyToYearly: 52,

  // Currency
  currencySymbol: '$',
  currencyCode: 'USD',

  // Reference ingredient averages — informational. Use these to
  // back-derive a recipe's homeCost so numbers stay defensible.
  // Source: rough US grocery averages, April 2026.
  ingredientAverages: {
    // Espresso
    espressoBeans_perGram:    0.05,   // ~$22.50 per 16oz/454g specialty bag
    espressoShot_18g:         0.90,   // 18g dose × $0.05/g
    // Milk
    wholeMilk_perFlOz:        0.045,  // ~$5.80/gallon = ~$0.045/fl oz
    oatMilk_perFlOz:          0.075,
    almondMilk_perFlOz:       0.06,
    // Brewing water — assumed free for sanity
    // Sweeteners & flavors
    sugar_perTsp:             0.01,
    vanillaSyrup_perPump:     0.18,   // ~$8/750ml syrup, ~6ml per pump
    chocolateSyrup_perTbsp:   0.20,
    // Tea / matcha
    matchaPowder_perGram:     0.30,   // ceremonial-grade matcha
    teaBag:                   0.18,
    // Spice
    pumpkinSpice_perTsp:      0.08,
    // Toppings
    whipCream_perDollop:      0.15,
  },

  // Disclaimer shown in the recipe-detail cost-calculator UI.
  disclaimer: 'Estimates based on US grocery averages. Your actual cost depends on what you buy and where.',
};
