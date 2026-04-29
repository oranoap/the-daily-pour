/* ============================================================
   data-techniques.js
   Single source of truth for the Techniques index AND each
   technique detail page. Schema:
   {
     id:       string  // URL slug, kebab-case
     eyebrow:  string  // Caveat label above the title
     title:    string  // page + card title
     summary:  string  // 1-2 sentence preview (shown on the index card)
     sections: [{ heading: string, body: string (HTML) }]
   }
   ============================================================ */

window.TECHNIQUES = [

  {
    id: 'extraction',
    eyebrow: 'extraction',
    title: 'Pulling espresso',
    summary: 'The 1:2 rule, the three knobs you adjust, and how to taste your way to a great shot.',
    sections: [
      {
        heading: 'The 1:2 rule',
        body: `<p>The number to remember is <strong>1:2</strong>. That means 18 grams of coffee in, 36 grams of espresso out, in about 25 to 30 seconds. Hit that and almost any decent bean will give you a balanced shot.</p>
<p>The 18g number is for a "double" basket, which is what nearly every home espresso machine uses. The 36g out is measured by weight, not volume. A small kitchen scale that reads to a tenth of a gram, set under your cup, is the most useful tool you can buy for under $20.</p>
<p>Why this ratio? It lands you in the sweet spot where the water has pulled out the sweet, balanced compounds in the coffee but hasn't started pulling the bitter ones. Below 1:2 and you'll likely under-extract (sour, thin). Above 1:2 and you start over-extracting (bitter, ashy).</p>`,
      },
      {
        heading: 'What extraction means',
        body: `<p>When hot water passes through coffee under pressure, it dissolves things in roughly this order: bright fruit acids first, then sweet sugars and body, and finally bitter tannins and dry phenolics.</p>
<p>Coffee professionals talk about "extraction yield" as a percentage. A balanced shot pulls about 18 to 22 percent of the dry coffee weight into the cup. Below 18 percent, you'll mostly get the bright sour acids without the sweetness underneath. Above 22 percent, the bitter compounds start dominating and the cup tastes ashy.</p>
<p>You don't need to measure extraction yield with a refractometer. You just need to taste the shot and know which direction to move when something's off.</p>`,
      },
      {
        heading: 'The three knobs',
        body: `<p>You can move three things to change how a shot extracts.</p>
<p><strong>Grind</strong> is the biggest lever. Finer grind means more surface area exposed, slower water flow, longer contact, higher extraction. Coarser is the opposite. If your shot is bitter, grind coarser. If it's sour, grind finer. Move one click at a time and pull a new shot before judging.</p>
<p><strong>Dose</strong> is how much coffee you put in the basket. More coffee creates more resistance, which slows the water down. Bumping from 18 to 19 grams can save a shot when grind alone isn't doing it. Most baskets are designed around an 18-gram dose, so don't go above 20 unless you've changed baskets.</p>
<p><strong>Temperature</strong> controls how aggressively the water extracts. Hotter water pulls more out, faster. If your machine has a temperature setting, drop it 2 degrees Fahrenheit if you're chasing brightness, or raise it 2 if you want more body. Most home machines run a touch too hot out of the box.</p>`,
      },
      {
        heading: 'Reading your shot',
        body: `<p>Taste tells you what to fix.</p>
<ul>
  <li><strong>Bitter, ashy, dry on the tongue.</strong> Over-extracted. Grind coarser, or shorten the shot.</li>
  <li><strong>Sour, thin, sharp at the front of the mouth.</strong> Under-extracted. Grind finer, or extend the shot.</li>
  <li><strong>Salty or astringent.</strong> Usually means uneven extraction. Check that the puck is level before pulling and that you're tamping flat.</li>
  <li><strong>Lots of light brown crema that vanishes fast.</strong> Stale beans, or beans that need to rest a few more days post-roast.</li>
</ul>
<p>A balanced shot tastes sweet upfront, has a syrupy body, and finishes clean without lingering bitterness.</p>`,
      },
      {
        heading: 'The daily routine',
        body: `<p>Once you've dialed in a bag, you don't need to redo the whole loop every day. Just check in.</p>
<p>In the morning, pull your first shot at the locked-in setting. Time it. Taste it. If it lands close to where you want, lock in and move on with your day. If it drifts a bit, nudge the grind one click and pull the second shot.</p>
<p>Beans loosen up as they age. The setting that worked on day five will likely need a click finer by day twenty. Re-dial gently, no need to overthink it.</p>
<p>If you're switching bags, treat it as a fresh dial-in. Even the same roaster, same blend, can taste meaningfully different from one batch to the next.</p>`,
      },
    ],
  },

  {
    id: 'milk',
    eyebrow: 'milk',
    title: 'Steaming microfoam',
    summary: 'Foam vs microfoam, the two phases of steaming, and how to pour without ruining what you made.',
    sections: [
      {
        heading: 'Foam vs microfoam',
        body: `<p>Foam is bubbles you can see. Microfoam is bubbles too small to see, all glossy and smooth and paint-thick. They look similar in the pitcher and behave totally differently in the cup.</p>
<p>Pour foamy milk over a shot and you'll get coffee with a foam cap that survives the drink and ends up as a mustache. Pour microfoamed milk over the same shot and the milk integrates with the espresso, gives the drink body, and finishes with a thin silky cap that pours where you want it.</p>
<p>The difference between the two isn't gear, it's technique. The same wand can produce either. The order of what you do matters more than the wand.</p>`,
      },
      {
        heading: 'The two phases',
        body: `<p>Steam wands do two things at once: they spin the milk and they inject air. The trick is doing them in the right order.</p>
<p><strong>Stretching.</strong> Hold the wand tip just below the surface of the cold milk. Open the steam valve. You'll hear a soft hissing sound as air gets injected. About 3 to 4 seconds of hiss for a 6 oz pour, or 6 to 8 seconds for a 10 oz pour. This is the only window where you're adding volume to the milk.</p>
<p><strong>Texturing.</strong> Push the wand deeper into the milk, just below the surface but submerged. The hiss should stop. The milk should start spinning visibly. Keep the pitcher off-center to encourage a vortex. This phase takes 15 to 20 seconds for a 6 oz pour. The bubbles you injected during stretching get folded into ever-smaller bubbles.</p>
<p>You're done when the pitcher is too hot to hold comfortably (around 150°F) and the surface looks like wet latex paint.</p>`,
      },
      {
        heading: 'What to listen for',
        body: `<p>Hold the pitcher steady at a slight angle, off-center under the wand, so the milk spins in a vortex. The wand should be just below the surface during stretching and a bit deeper during texturing. If the wand is too shallow, you get a screech and big bubbles. If it's too deep, the milk just heats without aerating.</p>
<p>Listen carefully. The hiss during stretching should be soft and steady, like air escaping a balloon. A loud screech means the wand is too shallow. Silence during stretching means the wand is too deep.</p>
<p>After steaming, tap the pitcher firmly on the counter and swirl. Real microfoam doesn't have visible bubbles. If bubbles surface, you didn't fold them in enough. Texture longer next time.</p>`,
      },
      {
        heading: 'Pour technique',
        body: `<p>How you pour matters as much as how you steamed.</p>
<p><strong>Start high to integrate.</strong> Pour from 5 to 6 inches above the cup. The thin stream cuts into the espresso and mixes with it. You'll see a brown swirl as the milk integrates.</p>
<p><strong>Drop low to layer.</strong> Once the cup is half full, drop the pitcher tip to within an inch of the surface. The closer you are, the more foam comes out per second. This is where latte art comes from.</p>
<p>Don't fight the milk. Microfoam wants to flow. If your pour gets choppy, you're either pushing too hard or your milk has bubbles. Slow down or steam better next time.</p>`,
      },
      {
        heading: 'Without a steam wand',
        body: `<p>You can make a passable microfoam with a French press. Pour warm milk into the press, plunge it up and down 30 to 40 times, then let it sit a moment. You'll get a foam that pours.</p>
<p>A handheld milk frother is fine for steamed-milk drinks but doesn't make real microfoam. Whisks just whip air in without folding it down.</p>
<p>Cold microfoam (for iced drinks) is easier. Cold milk shaken hard in a covered jar for 30 seconds produces a stable cold foam that floats cleanly on iced espresso drinks.</p>`,
      },
    ],
  },

  {
    id: 'pour-over',
    eyebrow: 'pour-over',
    title: 'Pour-over fundamentals',
    summary: 'The five basics behind the V60, Chemex, and Kalita. Bloom, ratio, grind, temperature, time.',
    sections: [
      {
        heading: 'The five basics',
        body: `<p>Pour-over methods like the V60, Chemex, and Kalita all share the same five fundamentals. Get these right and the cup is good. Get any one wrong and the cup is off.</p>
<ul>
  <li><strong>Ratio.</strong> 1 gram of coffee for every 16 grams of water. So 20g of coffee makes a 320g mug, 30g of coffee makes a full-size 480g pour.</li>
  <li><strong>Temperature.</strong> 200°F. If your kettle doesn't have a thermometer, just-off-boil (let it sit 30 seconds after boiling) is plenty close.</li>
  <li><strong>Grind.</strong> Medium, like coarse sand. If the brew tastes thin and sour, go finer. If it tastes harsh and bitter, go coarser.</li>
  <li><strong>Bloom.</strong> Pour twice the coffee weight in water, wait 30 seconds. We'll cover this next.</li>
  <li><strong>Total brew time.</strong> About 3 to 3:30 minutes from when you pour the first water until the cup finishes draining. Faster means under-extracted. Slower means over-extracted.</li>
</ul>`,
      },
      {
        heading: 'The bloom',
        body: `<p>Fresh coffee is full of CO2 from the roasting process. When hot water hits it, the gas escapes rapidly and pushes water away from the grounds, preventing even saturation. The bloom is how you let that gas out before the real brew starts.</p>
<p>Pour about twice the coffee weight in water in slow circles, soaking all the grounds. You'll see the bed puff up, almost like bread rising. Wait 30 seconds. The gas will finish escaping and the bed will settle.</p>
<p>If you skip the bloom, your brew time will be erratic and the cup will taste uneven, with some hits of sourness and some of bitterness. The bloom takes 30 seconds and fixes 90 percent of pour-over problems.</p>`,
      },
      {
        heading: 'The pour pattern',
        body: `<p>After the bloom, you're aiming for steady, even saturation of the bed.</p>
<p>Pour in slow concentric circles, starting from the center and working outward, then back to the center. Don't pour directly down the side wall of the filter. Water there bypasses the coffee bed and drips straight through.</p>
<p>Some methods use a continuous pour after the bloom. Others use pulses (pour 80g, wait 15 seconds, pour another 80g, etc.). Pulses give you more control over total brew time and are forgiving for beginners.</p>
<p>The bed should stay roughly flat throughout. If the bed slopes or has dimples, water will channel through the low spot and over-extract part of the coffee while leaving the rest under-extracted.</p>`,
      },
      {
        heading: 'Method differences',
        body: `<p>The three popular pour-over methods are similar but have subtle differences.</p>
<p><strong>V60.</strong> Conical, single hole at the bottom. Bright, clean cups. The single hole means the brew time is mostly determined by your pour speed and grind. The most user-controlled.</p>
<p><strong>Chemex.</strong> Conical, thick paper filter. Very clean cups (the thick paper strips most of the coffee oils). Slow and forgiving. Great for showcasing single origins.</p>
<p><strong>Kalita Wave.</strong> Flat-bottomed, three small holes. Forgiving and consistent. The flat bed makes it harder to over-extract one section. Great for beginners.</p>
<p>For a starter, the Kalita is the easiest. The V60 has the steepest learning curve but the best ceiling.</p>`,
      },
      {
        heading: 'Adjusting when it tastes off',
        body: `<p>Pour-over problems usually come back to extraction.</p>
<ul>
  <li><strong>Sour, thin, weak.</strong> Under-extracted. Grind finer, or pour slower.</li>
  <li><strong>Bitter, harsh, dry.</strong> Over-extracted. Grind coarser, or pour faster.</li>
  <li><strong>Tastes fine but the cup is muddy or has fines.</strong> Probably grind related. Check that your grinder is producing consistent particle sizes. Static can also kick fines into the bed.</li>
  <li><strong>Brew time way off (under 2:30 or over 4:00).</strong> Your grind is far from where it needs to be. Adjust 2 to 3 clicks at once and re-test.</li>
</ul>`,
      },
    ],
  },

  {
    id: 'dialing',
    eyebrow: 'dialing',
    title: 'Grinding & dialing in',
    summary: 'Why grind matters more than anything else, and how to dial in a fresh bag in five minutes.',
    sections: [
      {
        heading: 'Why grind matters',
        body: `<p>More than any other variable, grind controls how your coffee tastes. The grinder is doing about 80 percent of the work in any brew, regardless of method.</p>
<p>A good grinder produces particles that are all close to the same size. A bad grinder produces a mix of dust (which extracts too fast and tastes bitter) and large chunks (which extract too slow and taste thin). The result is a muddy cup that's bitter and weak at the same time.</p>
<p>Most people who think they have a "bean problem" actually have a grinder problem. If you're chasing a flavor improvement and you've already got decent beans, the grinder is the right place to spend money next.</p>`,
      },
      {
        heading: 'Grind sizes by method',
        body: `<p>Different brewing methods need different grind sizes because they have different contact times and pressures.</p>
<ul>
  <li><strong>Espresso.</strong> Very fine, like powdered sugar. The water has only 25 to 30 seconds of contact under high pressure, so the grind needs to be small enough to extract quickly.</li>
  <li><strong>Moka pot, Aeropress.</strong> Medium-fine, finer than table salt.</li>
  <li><strong>Pour-over (V60, Chemex, Kalita).</strong> Medium, like coarse sand.</li>
  <li><strong>Drip machine, batch brew.</strong> Medium to medium-coarse.</li>
  <li><strong>French press.</strong> Coarse, like crushed peppercorns. The long steep needs big particles to avoid over-extraction.</li>
  <li><strong>Cold brew.</strong> Very coarse, larger than couscous. The 12-hour steep would over-extract any finer grind.</li>
</ul>`,
      },
      {
        heading: 'The dialing loop',
        body: `<p>For espresso, every new bag needs a fresh dial-in. The same setting won't pull the same shot on a different bag, even from the same roaster.</p>
<p>The loop, with the first shot of any new bag:</p>
<ul>
  <li>Pull a shot at your current grind setting. Time it. Taste it.</li>
  <li><strong>Bitter or slow?</strong> Grind one click coarser. Pull another shot.</li>
  <li><strong>Sour or fast?</strong> Grind one click finer. Pull another shot.</li>
  <li>Keep nudging until the time and taste both land where you want.</li>
</ul>
<p>For pour-over, dialing in is less critical. If the cup tastes balanced, lock in. If it's off, adjust grind one notch at a time.</p>`,
      },
      {
        heading: 'Aging beans',
        body: `<p>Coffee changes as it ages. Right after roast, beans are still releasing CO2 and hard to extract. Around days 7 to 14, they hit their peak. After day 30, they start to fade.</p>
<p>What this means for grinding: a setting that works perfectly at day 7 will probably need to be a click finer by day 21. Older beans extract more easily, so they need slower flow to balance.</p>
<p>Re-dial once a week, gently. Just one click in either direction.</p>`,
      },
      {
        heading: 'Buying a grinder',
        body: `<p>Spend more than you think on a grinder. Spend less than you think on the brewer.</p>
<p><strong>For pour-over and drip:</strong> the Baratza Encore at $170 is the entry standard. Steps up: Baratza Virtuoso, Encore ESP. For really good: Comandante or Kingrinder hand grinders, $200 to $300.</p>
<p><strong>For espresso:</strong> you need a stepless or fine-stepped grinder. The Eureka Mignon Specialità (~$600) is the home espresso reference. Below that, the Baratza Encore ESP (~$199) is the cheapest decent option.</p>
<p>Skip blade grinders entirely. They'll fight every other improvement you make.</p>`,
      },
    ],
  },

  {
    id: 'tasting',
    eyebrow: 'tasting',
    title: 'Cupping & developing a palate',
    summary: 'How professionals taste coffee, and how to use the same method at home to learn what you actually like.',
    sections: [
      {
        heading: 'What cupping is',
        body: `<p>Cupping is how the coffee industry tastes coffee. Roasters cup to evaluate green beans, baristas cup to learn what good coffee tastes like, judges cup to score competitions. It's the standard way to compare coffees side by side.</p>
<p>For a home drinker, cupping isn't necessary. You can drink coffee all your life without cupping anything. But if you want to learn what you're tasting, cupping is the fastest way to build the skill.</p>
<p>The advantage of cupping over normal brewing is that it controls the variables. Same coffee, same water, same time, same temperature. Any flavor differences are coming from the bean, not from your technique.</p>`,
      },
      {
        heading: 'The basic method',
        body: `<p>You need: a small bowl or wide mug, a spoon, a kettle, a scale, and 12 grams of coffee per cup.</p>
<ul>
  <li>Grind the coffee coarsely (like sea salt). Dose 12 grams into the bowl.</li>
  <li>Smell the dry grounds. Make a note of what you pick up.</li>
  <li>Pour 200 grams of just-off-boil water onto the grounds. The bed will form a "crust" on top.</li>
  <li>Set a timer for 4 minutes. Don't touch it.</li>
  <li>At 4 minutes, "break the crust": dip the spoon into the bowl, push the floating grounds down, and inhale deeply over the top. The aroma is at its peak here.</li>
  <li>Skim the foam and any remaining floating grounds off the surface with the spoon.</li>
  <li>Wait another 4 to 6 minutes for the brew to cool to a drinkable temperature.</li>
  <li>With the spoon, scoop a bit and slurp loudly. The aeration spreads flavor across your tongue.</li>
</ul>
<p>Take notes. The first words that come are usually the most accurate.</p>`,
      },
      {
        heading: 'Building vocabulary',
        body: `<p>Don't try to taste blueberry on day one. Most people start with vague impressions and get more specific over time.</p>
<p>Start with four broad words: <strong>bright, sweet, balanced, bitter.</strong></p>
<p><em>Bright</em> is acidity, the tart sparkly quality at the front of your mouth. Lemon, green apple, vinegar.</p>
<p><em>Sweet</em> is the body, the round warm quality. Caramel, honey, baked sugar.</p>
<p><em>Balanced</em> means none of the four flavor families dominates. Most well-roasted, well-brewed coffee is balanced.</p>
<p><em>Bitter</em> is the dry, ashy quality at the back. Either intentional (dark roast) or a sign of over-extraction.</p>
<p>Once you can reliably tell those four apart, start adding specifics: lemon vs. orange, milk chocolate vs. dark chocolate, jasmine vs. bergamot.</p>`,
      },
      {
        heading: 'The weekly practice',
        body: `<p>The single best way to develop your palate: cup two different coffees side by side, once a week.</p>
<p>Pick coffees that are different. Light roast Ethiopian and dark roast Colombian. Or one washed and one natural process. Or two different roasters' takes on the same origin.</p>
<p>Cup them at the same time. Take notes on what's different between them. Over weeks, the differences become more vivid and easier to articulate.</p>
<p>The progress curve is slow but steep. After three months, you'll taste things you couldn't have noticed when you started.</p>`,
      },
      {
        heading: 'Cupping at home without gear',
        body: `<p>You don't need professional equipment. Any small bowl works. Your kitchen scale is fine. Just-off-boil water from any kettle is fine. A regular spoon is fine.</p>
<p>The only thing that really helps is consistency. Same bowl size, same water amount, same waiting time. As long as you're testing the same way every week, you'll learn from comparisons.</p>
<p>If you really want, you can buy a $20 cupping spoon (it's deeper than a regular soup spoon, designed for slurping). It's nice but not necessary.</p>`,
      },
    ],
  },

  {
    id: 'ratios',
    eyebrow: 'ratios',
    title: 'Brewing ratios that travel',
    summary: 'Memorize four numbers and you can make good coffee in any kitchen, with any brewer.',
    sections: [
      {
        heading: 'Why ratios matter',
        body: `<p>A ratio is the relationship between coffee and water by weight. It's the single most important variable in any brew because it determines how strong the cup is.</p>
<p>Ratios are by weight, not volume. 1 gram of coffee to 16 grams of water means weighing both, not measuring with cups or scoops. Volume measurements are unreliable because coffee bean density varies by roast and origin. The same scoop can hold significantly different amounts of coffee.</p>
<p>Once you've got the four common ratios memorized, you can walk into any kitchen with any coffee and any brewer and figure out what to do.</p>`,
      },
      {
        heading: 'The four common ratios',
        body: `<p>These cover almost every brewing method you'll encounter.</p>
<ul>
  <li><strong>Espresso. 1:2.</strong> 18 grams of coffee in, 36 grams of espresso out. Hit this in 25 to 30 seconds.</li>
  <li><strong>Pour-over. 1:16.</strong> 20 grams of coffee, 320 grams of water. Brew in 3 to 3:30 minutes.</li>
  <li><strong>French press. 1:15.</strong> 40 grams of coffee, 600 grams of water. Steep 4 minutes, then plunge.</li>
  <li><strong>Cold brew concentrate. 1:8.</strong> 4 ounces of coffee, 32 ounces of water. Steep 12 to 18 hours, then dilute the concentrate to taste (usually 1:1 with water or milk).</li>
</ul>`,
      },
      {
        heading: 'Adjusting strength',
        body: `<p>Once you know the standard ratio for your method, you can adjust to taste.</p>
<p>To make a brew <strong>stronger</strong>, lower the second number. 1:14 is stronger than 1:16, which is stronger than 1:18.</p>
<p>To make a brew <strong>lighter</strong>, raise the second number.</p>
<p>When you adjust the ratio, don't also change the grind in the same brew. Otherwise you won't know which change caused the taste shift. Adjust one variable, taste, then adjust the other if needed.</p>`,
      },
      {
        heading: 'Espresso vs everything else',
        body: `<p>Espresso is its own thing. The 1:2 ratio is much stronger than the 1:15 or 1:16 that other methods use. That's because espresso is brewed under pressure with very fine grind, and the 1:2 represents only about 25 to 30 seconds of contact time.</p>
<p>For non-espresso methods, 1:15 to 1:18 is the standard window. 1:15 makes a strong, syrupy cup. 1:18 makes a clean, tea-like cup. Most people land around 1:16.</p>
<p>If you're switching from a drip machine to pour-over and the new cup tastes weak, the issue is usually grind size, not ratio.</p>`,
      },
      {
        heading: 'Why a scale matters',
        body: `<p>A $15 kitchen scale that reads to 0.1 grams is the single best brewing upgrade you can buy.</p>
<p>Volume measurements are unreliable because coffee density varies. A heaping tablespoon of light roast and a heaping tablespoon of dark roast can differ by 30 percent in actual weight. Without a scale, you're effectively guessing.</p>
<p>With a scale, you can weigh dose, weigh yield, and create repeatable recipes. After a few weeks of weighing, you'll start to see patterns: the same weight gives the same result, every time. That's what consistency is.</p>
<p>Eyeballed brewing is mostly luck. Weighed brewing is just math.</p>`,
      },
    ],
  },

];
