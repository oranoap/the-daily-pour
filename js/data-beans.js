/* ============================================================
   data-beans.js
   Single source of truth for the Beans index AND each bean
   detail page. Schema:
   {
     id:       string  // URL slug, kebab-case
     eyebrow:  string  // Caveat label above the title
     title:    string  // page + card title
     summary:  string  // 1-2 sentence preview (shown on the index card)
     sections: [{ heading: string, body: string (HTML) }]
   }
   ============================================================ */

window.BEANS = [

  {
    id: 'origins',
    eyebrow: 'where coffee grows',
    title: 'Origins',
    summary: 'Africa, Latin America, and Asia: the three big regions, what they taste like, and why "single-origin" matters.',
    sections: [
      {
        heading: 'The coffee belt',
        body: `<p>Coffee plants are picky. They want high altitudes (usually 800 to 2,200 meters), mild temperatures (60 to 75°F), distinct wet and dry seasons, and rich volcanic soil. That combination only exists in a thin band around the equator, between the Tropics of Cancer and Capricorn. Every coffee-producing country sits inside that band.</p>
<p>Within the belt, three big regions produce most of the specialty coffee you'll see: Africa, Latin America, and Asia/Indonesia. Each region tends to produce coffees with characteristic flavors. After a few cups from each region, you can usually guess where a coffee is from blind.</p>
<p>This isn't magic. The flavor is driven by climate, altitude, soil, the variety of coffee plant, and the way beans are processed after picking. All of those vary by region in patterns that show up in the cup.</p>`,
      },
      {
        heading: 'Africa',
        body: `<p>African coffees are bright, fruity, and floral. If you taste blueberry, jasmine, lemon, or bergamot in a coffee, it's probably from Africa.</p>
<p><strong>Ethiopia</strong> is widely accepted as the birthplace of coffee. Ethiopian coffees are often the most distinctive cups you'll taste anywhere. The two big regions are Yirgacheffe (delicate, floral, lemon-tea) and Sidamo (richer, fruitier, more body). Most Ethiopian coffees use heirloom varieties that grew wild for centuries.</p>
<p><strong>Kenya</strong> is known for big, syrupy bodies and tomato-blackcurrant flavors. Kenyan coffees often score highest in cupping competitions because of their intensity.</p>
<p><strong>Rwanda and Burundi</strong> are small producers but punch above their weight. Bright acidity, balanced sweetness, often clean and floral.</p>`,
      },
      {
        heading: 'Latin America',
        body: `<p>Latin American coffees are balanced and approachable. Cocoa, caramel, almond, baking spices, soft acidity. The "default" cafe blend in most of America is Latin American because it pleases the most palates.</p>
<p><strong>Colombia</strong> is the workhorse. Smooth, balanced, slightly sweet, with mild fruit. Almost any Colombian coffee will be drinkable, which is why so many blends start with one.</p>
<p><strong>Brazil</strong> is the largest producer in the world. Brazilian coffees tend toward chocolate, peanut, and low acidity. Most "Brazilian" beans you encounter are blended into espresso for body.</p>
<p><strong>Guatemala, Costa Rica, Honduras, and Mexico</strong> all produce coffees in this same balanced family, with subtle differences. Guatemala leans toward cocoa and dark fruit. Costa Rica is clean and bright. Honduras is sweet and balanced. Mexico is mellow and chocolatey.</p>`,
      },
      {
        heading: 'Asia and Indonesia',
        body: `<p>Asian and Indonesian coffees are earthy, full-bodied, and low in acid. Cedar, tobacco, dark chocolate, herbs. They're the heaviest, most savory coffees you'll find.</p>
<p><strong>Sumatra</strong> is the most distinctive. Sumatran coffees use a unique "wet-hulled" processing that gives them a very specific heavy, earthy quality. Some people love it, some don't. There's not much middle ground.</p>
<p><strong>Java</strong> historically gave coffee its slang name. Modern Java coffees are clean and earthy, less heavy than Sumatran.</p>
<p><strong>Sulawesi</strong> sits between the two: medium-bodied, often with herbal and tobacco notes.</p>
<p><strong>Vietnam</strong> grows mostly robusta (a different species than the arabica used in specialty coffee). Vietnamese coffee culture is strong but the beans tend not to show up in specialty cafes.</p>`,
      },
      {
        heading: 'Single-origin vs blends',
        body: `<p><strong>Single-origin</strong> means all the beans came from one place. That place can be a country (Colombia), a region (Yirgacheffe), a co-op (Kochere Yirgacheffe), or a single farm (Banko Gotiti). The smaller the source, the more specific the flavor.</p>
<p><strong>Blends</strong> mix beans from multiple origins to hit a target flavor profile. A good blend isn't lazy. It's a choice. Roasters blend to create something more balanced, more interesting, or more consistent year-round than any single origin could be.</p>
<p>Single origins are great for tasting and learning. They show off origin character. Blends are great for daily drinking and especially for espresso, where consistency and body matter more than nuance.</p>
<p>If you're new to specialty coffee, alternate. Try a single origin one week, a blend the next. You'll start to recognize what's coming from where.</p>`,
      },
    ],
  },

  {
    id: 'processing',
    eyebrow: 'after the harvest',
    title: 'Processing methods',
    summary: 'Washed, natural, honey, and the experimental ones. How a coffee cherry becomes a green bean, and why it changes the cup.',
    sections: [
      {
        heading: 'What processing is',
        body: `<p>Coffee grows on a tree as a small red fruit called a cherry. Inside the cherry is the bean (technically two beans, side by side, called a pair). Before the bean can be roasted, it has to be separated from the fruit pulp and dried.</p>
<p>How that separation happens is called processing. There are three main methods: washed, natural, and honey. Each produces a different flavor in the final cup, even from the same coffee tree.</p>
<p>Processing is one of the biggest reasons two coffees from the same farm can taste totally different. It's also one of the cheapest variables for a roaster to play with. A specialty cafe might offer the same Ethiopian origin in both washed and natural so you can taste the difference side by side.</p>`,
      },
      {
        heading: 'Washed',
        body: `<p>Washed processing (also called "wet processed") is the most common method for specialty coffee. The cherries are pulped to remove the fruit, then the beans are fermented in water tanks for 24 to 48 hours to dissolve the remaining mucilage, then washed clean and dried.</p>
<p>The result is a clean cup that lets the bean's natural character through. Washed coffees taste more "coffee-like": bright, balanced, with the origin character on full display.</p>
<p>Almost all African and Latin American single origins you'll see are washed. If a bag doesn't say what processing it used, it's almost certainly washed.</p>
<p><strong>Pros:</strong> clean flavor, predictable, shows off origin. <strong>Cons:</strong> needs a lot of water, generates wastewater that requires treatment.</p>`,
      },
      {
        heading: 'Natural',
        body: `<p>Natural processing (also called "dry processed") is the older method. The cherries are dried whole on raised beds in the sun, with the fruit still on the bean. The bean ferments inside the fruit as it dries, picking up sugars and fruity flavors from the pulp.</p>
<p>Naturals taste fruity, sometimes wildly so. Blueberry, strawberry, mango, fermented wine notes. Some naturals are clean and elegant. Others are funky in ways that can taste closer to fruit liqueur than coffee.</p>
<p>Ethiopia is the historical home of natural processing, and Ethiopian naturals are still some of the best. Brazil also produces a lot of natural coffees because the climate allows for sun-drying.</p>
<p><strong>Pros:</strong> fruity character, less water needed, no wastewater. <strong>Cons:</strong> harder to do consistently, can develop off-flavors if drying isn't carefully managed.</p>`,
      },
      {
        heading: 'Honey',
        body: `<p>Honey processing is a middle path. The skin is removed (like washed), but the sticky mucilage is left on the bean during drying (like natural). The bean dries in its own sugary coating, which produces flavors between washed and natural.</p>
<p>The amount of mucilage left on the bean determines the "color" of the honey:</p>
<ul>
  <li><strong>White honey.</strong> Most mucilage removed. Clean, slightly sweeter than washed.</li>
  <li><strong>Yellow honey.</strong> Some mucilage. Sweet, balanced.</li>
  <li><strong>Red honey.</strong> Most mucilage left. Rich, fruity, syrupy.</li>
  <li><strong>Black honey.</strong> All mucilage left, longest drying. Most fruit-forward, almost natural-like.</li>
</ul>
<p>Honey processing is most associated with Costa Rica. The cup tends to be sweeter and rounder than washed, without the wild fruit of natural.</p>`,
      },
      {
        heading: 'Experimental processes',
        body: `<p>In the last decade, processing has become an experimental field. Producers are trying methods inspired by winemaking and brewing.</p>
<p><strong>Anaerobic fermentation</strong> ferments the cherries in sealed tanks without oxygen, often for 48 to 100 hours. The result is intense, fruity, sometimes funky. Tropical fruit, cinnamon, and tea-like notes are common.</p>
<p><strong>Carbonic maceration</strong> (borrowed from Beaujolais wine) ferments whole cherries in CO2-saturated tanks. Sweeter, more aromatic.</p>
<p><strong>Co-fermentation</strong> adds something to the fermentation tank: yeast strains, fruit, even spices. The flavor that comes out is whatever was added.</p>
<p>Experimental processes can be incredible. They can also taste artificial or off. Approach them with curiosity. Some specialty roasters specialize in them. Others stay away. Try one when you see it on a menu and you'll quickly know if you like the style.</p>`,
      },
    ],
  },

  {
    id: 'roast',
    eyebrow: 'heat and time',
    title: 'Roast levels',
    summary: 'Light, medium, dark: what changes in the bean, what changes in the cup, and how to pick the right one for your brewer.',
    sections: [
      {
        heading: 'What roasting does',
        body: `<p>Green coffee beans are hard, grassy, and not much fun to drink. Roasting transforms them into the brown, aromatic beans you know. The process takes 8 to 14 minutes, depending on the roaster.</p>
<p>During roasting, the bean goes through chemical changes called the Maillard reaction (the same reaction that browns bread crust and grilled meat). Sugars caramelize. Acids develop. Volatile aromatics form. CO2 builds up inside the bean.</p>
<p>The bean cracks twice during roasting:</p>
<ul>
  <li><strong>First crack</strong> at around 400°F. Sounds like popcorn. The bean expands, releases moisture, and turns light brown.</li>
  <li><strong>Second crack</strong> at around 440°F. Sounds quieter, like crinkly cellophane. The bean's cell walls are breaking down. Oils start surfacing. The bean turns dark brown.</li>
</ul>
<p>Where the roaster stops the roast determines the final roast level.</p>`,
      },
      {
        heading: 'Light roast',
        body: `<p>Light roasts are stopped right at first crack, or shortly after. The bean is light brown, surface dry, no oil visible.</p>
<p>Light roasts have the highest acidity of any level, the brightest fruit notes, and the most origin character. You can taste the country the bean came from. Ethiopian light roasts taste like Ethiopian coffee. Colombian light roasts taste like Colombian coffee.</p>
<p>Light roasts are most popular with specialty cafes and pour-over methods. They're harder to dial in for espresso because they extract more slowly.</p>
<p>If a roaster brags about being "the best beans" or "single farm" or "competition coffee," they're almost certainly light roasted.</p>`,
      },
      {
        heading: 'Medium roast',
        body: `<p>Medium roasts are stopped between first and second crack. Color is milk chocolate. Surface is mostly dry, with maybe a trace of oil at the longest end.</p>
<p>Medium roasts are the American default. They balance origin character with the warm, sweet, roasty flavors that emerge during longer roasting. Lower acidity than light roasts. More body. Approachable.</p>
<p>Most "everyday" coffees, drip blends, and middle-of-the-menu cafe options are medium roasted. They work for any brewing method without much fuss.</p>`,
      },
      {
        heading: 'Dark roast',
        body: `<p>Dark roasts are taken past second crack. The beans are very dark brown to nearly black, with a visibly oily surface.</p>
<p>Dark roasts have very low acidity, heavy body, and a smoky bittersweet flavor. They taste primarily of "dark roast": carbon, char, dark chocolate. The origin character has mostly been roasted out. A dark Ethiopian and a dark Colombian taste much more like each other than they do like their lighter versions.</p>
<p>Italian espresso traditions favor dark roasts because the oily surface makes a thicker crema and the bittersweet flavor stands up to milk. American "French roast" and "Italian roast" are dark roast styles.</p>
<p>If you want consistent espresso every morning without dialing in carefully, dark roast is forgiving. If you want to taste origin nuance, dark roasts will mask it.</p>`,
      },
      {
        heading: 'The caffeine myth',
        body: `<p>The biggest myth about roast levels is that dark roast has more caffeine. It actually has slightly less, because some caffeine is destroyed during longer roasting. The difference is small (under 10%) and not noticeable in practice.</p>
<p>Pick a roast level based on the cup you want. Bright and fruity? Light. Balanced and approachable? Medium. Bold and bittersweet? Dark.</p>
<p>If you mostly drink espresso, medium-dark is a good default. If you mostly do pour-over or drip, medium-light. If you grew up on diner coffee and find specialty light roasts "thin," medium is your friend.</p>`,
      },
    ],
  },

  {
    id: 'freshness',
    eyebrow: 'time matters',
    title: 'Freshness',
    summary: 'Coffee is perishable. The roast date matters more than the price, the bag, or anything else on the label.',
    sections: [
      {
        heading: 'Why coffee is perishable',
        body: `<p>Roasted coffee is full of volatile aromatic compounds and CO2 trapped inside the bean. Both start escaping the moment the beans leave the roaster.</p>
<p>The aromatics are most of what gives coffee its flavor. As they leave, the cup gets flatter and less interesting. The CO2 is what makes a fresh shot of espresso bloom and produce crema. As it leaves, shots pull faster and produce thinner crema.</p>
<p>This is a slow degradation, not a sudden spoilage. Stale coffee won't make you sick. It'll just taste flat. Most people who say "I tried specialty coffee and it tasted no better than my normal stuff" are tasting stale specialty coffee, often weeks past its best window.</p>`,
      },
      {
        heading: 'The peak window',
        body: `<p>The general timeline for whole-bean coffee:</p>
<ul>
  <li><strong>Days 0 to 7 post-roast.</strong> Beans are still releasing CO2 rapidly. Hard to dial in espresso (shots blow up, taste sour). Pour-over works fine.</li>
  <li><strong>Days 7 to 14.</strong> Peak window. Aromatics are at their fullest. Espresso pulls predictably.</li>
  <li><strong>Days 14 to 30.</strong> Still good. Slight decline in fruit and brightness. The cup tastes "rounder."</li>
  <li><strong>Days 30+.</strong> Noticeable decline. Flat, papery notes start emerging. The bag still has weeks of life if stored well, but you're past peak.</li>
  <li><strong>Day 60+.</strong> Stale by specialty standards. Drinkable, especially with milk and sugar, but the nuance is gone.</li>
</ul>
<p>If you can get beans within a week of roast (some specialty cafes ship same-day), you're in great shape. If they're 30 days old when you open them, you've still got 2 to 3 weeks of solid drinking left.</p>`,
      },
      {
        heading: 'What stale tastes like',
        body: `<p>Stale coffee is hard to describe to someone who hasn't tasted fresh coffee. The most useful comparison is paper. Stale coffee tastes papery, dusty, hollow. Like the brewer is doing its best but the cup is missing something underneath.</p>
<p>Other stale notes: cardboard, mustiness, woodiness, a flat empty middle of the cup with all the brightness drained out.</p>
<p>If you've been drinking grocery-store coffee your whole life, this paragraph might describe what you assumed coffee always tasted like. Try a coffee within 14 days of its roast date and you'll suddenly understand what's been missing.</p>`,
      },
      {
        heading: 'Roast date vs best by',
        body: `<p>Specialty roasters print a <strong>roast date</strong> on every bag. It's the day the beans came out of the roaster. This is the only date that tells you anything useful.</p>
<p>Mass-market coffee prints a <strong>best by</strong> or <strong>expires on</strong> date instead, often 12 to 18 months in the future. This date is meaningless for coffee. It's a food safety marker, not a freshness marker. By the time the "expires" date arrives, the coffee has been stale for many months.</p>
<p>If a bag has no roast date, it's probably old enough that the seller doesn't want you knowing. Buy from someone who prints the date proudly.</p>`,
      },
      {
        heading: 'Whole beans vs pre-ground',
        body: `<p>Buy whole beans. Grind them right before brewing.</p>
<p>Once coffee is ground, the surface area exposed to air explodes. The aromatic compounds escape much faster. Fresh-ground coffee at day 14 still tastes great. Pre-ground coffee at day 14 tastes like cardboard.</p>
<p>The difference is dramatic. A whole bean has hours of useful drinking time after grinding. After about 30 minutes, the loss of aromatics is already noticeable to a trained palate. After a few hours, the cup is meaningfully worse. After a day, the cup is dead.</p>
<p>This is why grocery store pre-ground coffee tastes the way it does. It's not the bean's fault. It was probably ground months before you bought it.</p>`,
      },
    ],
  },

  {
    id: 'picking',
    eyebrow: 'reading the label',
    title: 'Picking a bag',
    summary: 'How to decode a specialty coffee label and match a bag to your brewing method.',
    sections: [
      {
        heading: 'What is on a specialty label',
        body: `<p>A good specialty bag tells you five things, usually right on the front. Once you know what to look for, the label becomes a quick read.</p>
<ul>
  <li><strong>Origin.</strong> Country, region, sometimes the specific farm or "lot."</li>
  <li><strong>Process.</strong> Washed, natural, honey, or experimental.</li>
  <li><strong>Variety.</strong> Heirloom, typica, bourbon, geisha. Mostly for the curious; you can ignore it and still buy well.</li>
  <li><strong>Roast date.</strong> Always present on real specialty bags. Always check.</li>
  <li><strong>Tasting notes.</strong> A few words from the roaster about what they taste. Take them as suggestions, not promises.</li>
</ul>
<p>If a bag is missing any of these (especially origin and roast date), it's probably not specialty grade.</p>`,
      },
      {
        heading: 'Origin and process',
        body: `<p>The origin tells you where the beans grew. The process tells you what was done to them after picking. Together they account for most of the flavor character.</p>
<p>A bag labeled "Ethiopia Yirgacheffe Washed" tells you: bright, floral, lemony, clean. A bag labeled "Ethiopia Yirgacheffe Natural" tells you: same origin, but fruity, jammy, sometimes wild.</p>
<p>The more specific the origin, the more specific the flavor. A "Colombia" bag could be from any of dozens of regions. A "Colombia Huila Pitalito Las Brumas" bag is from one specific farm in one valley with one microclimate, and tastes like itself every year.</p>
<p>Most home drinkers don't need to chase named farms. Country plus region is plenty.</p>`,
      },
      {
        heading: 'Variety and tasting notes',
        body: `<p>The <strong>variety</strong> (also called varietal or cultivar) is the type of coffee plant. Most coffee is arabica, but within arabica there are dozens of varieties. Bourbon, typica, caturra, sl28, geisha, heirloom, etc.</p>
<p>Some varieties have characteristic flavors. Geisha is the most famous: floral, jasmine, tea-like, often selling for hundreds of dollars per pound. Most varieties are subtle enough that you don't need to memorize them.</p>
<p>The <strong>tasting notes</strong> on the bag are the roaster's hints about what they taste in the cup. They're not flavor labels (no one added blueberry to your coffee). They're guides for what to look for.</p>
<p>Don't take them too literally. If the bag says "blueberry, dark chocolate, jasmine," and you taste "fruit, cocoa, flowers," you're tasting the same thing in your own words.</p>`,
      },
      {
        heading: 'Roast date',
        body: `<p>Always check the roast date. We covered why in the freshness section, but it bears repeating.</p>
<p>Aim for beans within 30 days of roast. Within 14 days is even better. If you can find a local roaster, you might get same-week beans regularly, which is hard to beat.</p>
<p>If a bag has no roast date or only a "best by" date, put it back. Either it was roasted long ago and the seller is hiding it, or it's not specialty grade.</p>`,
      },
      {
        heading: 'Matching beans to your brewer',
        body: `<p>Different beans suit different brewing methods. Rough match-ups:</p>
<p><strong>Pour-over and drip.</strong> Light to medium roast. African and Latin American single origins shine here. Bright, fruity, clean.</p>
<p><strong>Espresso.</strong> Medium to medium-dark. Latin American single origins or espresso blends. Light roasts work but require careful dialing in.</p>
<p><strong>French press or cold brew.</strong> Medium-dark or dark. Indonesian, Brazilian, or anything chocolatey. The full body matches the brewing style.</p>
<p>If you're not sure, pick a medium-roast Latin American single origin or blend. It will work in any brewer and please most palates. Once you know what you like, branch out.</p>`,
      },
    ],
  },

  {
    id: 'storage',
    eyebrow: 'keeping it good',
    title: 'Storage',
    summary: 'The four enemies of coffee, why the fridge is the wrong answer, and a simple rule that covers most cases.',
    sections: [
      {
        heading: 'The four enemies',
        body: `<p>Coffee has four enemies: <strong>oxygen, light, heat, and moisture.</strong> Defend against those four and you have storage figured out.</p>
<p><strong>Oxygen</strong> oxidizes the volatile aromatic compounds in coffee, making it taste flat and stale. The longer beans are exposed to air, the worse the cup.</p>
<p><strong>Light</strong> (especially UV) breaks down the same aromatic compounds. Clear glass jars on a sunny shelf are a slow death for coffee.</p>
<p><strong>Heat</strong> accelerates every chemical degradation process. Beans on top of the espresso machine, in direct sun, or near the stove will go stale faster.</p>
<p><strong>Moisture</strong> ruins coffee outright. Roasted beans absorb moisture from the air, which mutes flavor and can cause off-flavors.</p>`,
      },
      {
        heading: 'The container question',
        body: `<p>The simple answer: an airtight container, kept somewhere cool and dark.</p>
<p>The bag your beans came in is usually fine. Specialty bags have a one-way valve that lets CO2 escape without letting oxygen in. Roll the top down tightly and clip it shut after each use, and you're 80% of the way there.</p>
<p>For an upgrade, look for a sealed jar with a one-way valve (Airscape, Fellow Atmos, etc.). These let you press the air out of the container after each use, which extends freshness by a week or two.</p>
<p>Standard mason jars are okay but not great. They're airtight when sealed but don't account for the CO2 that fresh beans release. Pressure can build and force the lid open, or the trapped air can oxidize the beans faster than a valve bag would.</p>`,
      },
      {
        heading: 'The fridge myth',
        body: `<p>Don't refrigerate your daily-drinker coffee. Two reasons:</p>
<p><strong>Humidity.</strong> Fridges are humid. Roasted beans absorb moisture, which kills flavor. Even a sealed bag inside a fridge is exposed to humidity every time you open it.</p>
<p><strong>Condensation.</strong> Every time you take the beans out, they go from cold to room temperature. Condensation forms on the surface. Repeat this process daily and you've effectively been splashing water on your coffee.</p>
<p>Room temperature, in a sealed container, in a dark cabinet, beats the fridge every time.</p>`,
      },
      {
        heading: 'Freezing for long-term',
        body: `<p>The freezer is fine for long-term storage, with one rule: don't take beans in and out repeatedly.</p>
<p>The right move: when you buy beans you won't drink within 3 weeks, vacuum-seal them in single-use portions (one week's worth per bag). Freeze the portions. Pull one out as needed, let it warm to room temperature for an hour before opening, then store it normally.</p>
<p>Freezing slows the chemical degradation almost to a stop. Beans can stay fresh-ish for 3 to 6 months in the freezer if vacuum-sealed properly. Without vacuum sealing, the freezer is more or less useless because of the same humidity and condensation problems as the fridge.</p>`,
      },
      {
        heading: 'A practical rule',
        body: `<p>For most home drinkers, here's the rule of thumb:</p>
<p>Buy what you'll drink in 2 to 3 weeks. Store it in the bag it came in, with the top rolled down and clipped tightly. Keep the bag in a kitchen cabinet, away from the stove and direct sunlight. Don't put it in the fridge. Don't freeze it unless you're storing it long-term.</p>
<p>That's it. Buying smaller bags more often is more useful than fancy storage. A $30 jar with a vacuum valve is nice, but it doesn't beat the simpler strategy of just drinking your coffee while it's still fresh.</p>`,
      },
    ],
  },

];
