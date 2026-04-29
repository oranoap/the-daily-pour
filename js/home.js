/* ============================================================
   home.js — homepage orchestration
   - Five scroll scenes (SVG paths + IntersectionObserver)
   - Savings-strip count-up
   - Featured recipe cards
   Phase 2 stops short of the new hero (Phase 3) and the
   Recipe of the Day (Phase 7). Hero stays as a placeholder.
   ============================================================ */

(function () {
  'use strict';

  // -----------------------------------------------------------
  // Tiny SVG-string helpers that mirror the bundle's <DrawPath>.
  // dp() = a path that animates stroke-dashoffset on reveal.
  // The bundle's React props (d, strokeWidth, delay, duration,
  // opacity, stroke) become identical-meaning data attributes.
  // -----------------------------------------------------------
  function dp(d, w, delay, dur, opts) {
    opts = opts || {};
    const op = opts.opacity != null ? ` data-opacity="${opts.opacity}"` : '';
    const stroke = opts.stroke ? ` stroke="${opts.stroke}"` : '';
    return `<path data-draw data-draw-delay="${delay}" data-draw-dur="${dur}"${op}${stroke} d="${d}" stroke-width="${w}"/>`;
  }

  // -----------------------------------------------------------
  // SCENE 1 — Espresso machine
  // Path data verbatim from scroll-scenes.jsx EspressoMachineScene.
  // -----------------------------------------------------------
  const sceneEspresso = () => `
<svg viewBox="0 0 560 380" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="em-glow" cx="50%" cy="60%" r="55%">
      <stop offset="0%" stop-color="var(--caramel)" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="var(--caramel)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="560" height="380" fill="url(#em-glow)"/>

  ${dp('M20 320 L540 320', 1.8, 0, 700)}
  ${dp('M30 326 L530 326', 0.8, 200, 500, { opacity: 0.4 })}

  ${dp('M120 320 L120 130 Q120 115 135 115 L425 115 Q440 115 440 130 L440 320', 2.2, 300, 1200)}
  ${dp('M150 115 L150 90 L410 90 L410 115', 2, 900, 700)}
  ${dp('M160 90 L160 72 L400 72 L400 90', 1.6, 1100, 600)}
  ${dp('M250 72 L250 58 L310 58 L310 72', 1.4, 1300, 500)}

  ${dp('M200 90 Q210 85 220 90 L218 78 Q210 75 202 78 Z', 1.2, 1400, 400, { opacity: 0.85 })}
  ${dp('M340 90 Q350 85 360 90 L358 78 Q350 75 342 78 Z', 1.2, 1450, 400, { opacity: 0.85 })}

  ${dp('M180 170 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0', 1.8, 1500, 800)}
  ${dp('M180 170 L195 157', 1.6, 2000, 300, { stroke: 'var(--caramel)' })}
  ${dp('M180 170 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0', 0.8, 1700, 600, { opacity: 0.4 })}

  ${dp('M380 170 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0', 1.8, 1600, 800)}
  ${dp('M380 170 L395 160', 1.6, 2100, 300, { stroke: 'var(--caramel)' })}
  ${dp('M380 170 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0', 0.8, 1800, 600, { opacity: 0.4 })}

  ${dp('M245 155 L315 155 L315 180 L245 180 Z', 1.4, 1800, 600)}
  <text data-reveal data-reveal-delay="2400" data-target-opacity="0.85"
        x="280" y="173" text-anchor="middle"
        font-family="Fraunces, serif" font-size="13" letter-spacing="0.15em"
        fill="var(--espresso)">LA CASA</text>

  ${dp('M180 220 L180 260 L225 260 L225 220', 1.8, 2000, 600)}
  ${dp('M335 220 L335 260 L380 260 L380 220', 1.8, 2050, 600)}
  ${dp('M357 260 L357 290 Q357 300 367 300 L430 300 Q440 300 440 294 L440 284 Q440 278 432 278 L370 278', 1.8, 2400, 900)}
  ${dp('M350 268 L382 268', 1.2, 2600, 300, { opacity: 0.5 })}

  ${dp('M195 260 L195 275 L210 275 L210 260', 1.4, 2300, 400, { opacity: 0.7 })}
  <g data-reveal data-reveal-delay="3000" data-target-opacity="1">
    <line x1="202" y1="275" x2="202" y2="315" stroke="var(--caramel)" stroke-width="1.5" stroke-linecap="round" opacity="0.8">
      <animate attributeName="stroke-dasharray" values="0 40; 40 0; 0 40" dur="1.2s" repeatCount="indefinite"/>
    </line>
    <line x1="200" y1="278" x2="200" y2="315" stroke="var(--caramel)" stroke-width="0.9" stroke-linecap="round" opacity="0.5">
      <animate attributeName="stroke-dasharray" values="0 30; 30 0; 0 30" dur="1.5s" begin="0.3s" repeatCount="indefinite"/>
    </line>
  </g>

  ${dp('M184 315 L186 340 Q187 348 194 348 L212 348 Q219 348 220 340 L222 315', 1.6, 2500, 500)}
  ${dp('M220 322 Q230 322 230 332 Q230 340 220 340', 1.3, 2800, 400)}
  ${dp('M178 315 L228 315', 1.6, 2400, 300)}

  ${dp('M448 155 L470 155 L478 175 L478 240 L474 250', 1.6, 2200, 700)}
  ${dp('M460 155 L460 135 L475 135', 1.4, 2400, 400)}
  ${dp('M475 135 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', 1.3, 2600, 400)}

  <g data-reveal data-reveal-delay="3100" data-target-opacity="1">
    <path d="M476 250 Q470 232 478 216 Q486 200 478 184" fill="none" stroke="var(--espresso)" stroke-width="1.4" stroke-linecap="round" opacity="0.55">
      <animate attributeName="opacity" values="0.1; 0.6; 0.1" dur="2.5s" repeatCount="indefinite"/>
      <animateTransform attributeName="transform" type="translate" values="0 0; -3 -14; 0 0" dur="2.5s" repeatCount="indefinite"/>
    </path>
    <path d="M484 248 Q482 230 490 214 Q498 198 490 182" fill="none" stroke="var(--espresso)" stroke-width="1.2" stroke-linecap="round" opacity="0.5">
      <animate attributeName="opacity" values="0.1; 0.5; 0.1" dur="2.8s" begin="0.6s" repeatCount="indefinite"/>
      <animateTransform attributeName="transform" type="translate" values="0 0; 2 -16; 0 0" dur="2.8s" begin="0.6s" repeatCount="indefinite"/>
    </path>
  </g>

  ${dp('M245 220 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', 1.3, 2100, 350)}
  ${dp('M270 220 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', 1.3, 2150, 350)}
  ${dp('M295 220 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', 1.3, 2200, 350)}
  ${dp('M320 220 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', 1.3, 2250, 350)}

  ${dp('M120 300 L440 300', 1.3, 2300, 500, { opacity: 0.5 })}
  ${dp('M150 305 L410 305', 0.7, 2500, 400, { opacity: 0.3 })}

  ${dp('M60 332 Q68 328 74 334 Q68 340 60 332 M67 330 Q67 334 67 338', 1.1, 3000, 400)}
  ${dp('M500 330 Q508 326 514 332 Q508 338 500 330 M507 328 Q507 332 507 336', 1.1, 3100, 400)}
</svg>`;

  // -----------------------------------------------------------
  // SCENE 2 — Pour
  // -----------------------------------------------------------
  const scenePour = () => `
<svg viewBox="0 0 560 380" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
  ${dp('M20 330 L540 330', 1.8, 0, 700)}
  ${dp('M40 338 L520 338', 0.7, 200, 500, { opacity: 0.35 })}

  <g transform="translate(110, 90) rotate(-8)">
    ${dp('M0 80 Q-5 20 80 15 Q165 20 160 80 Q155 130 80 135 Q5 130 0 80 Z', 2, 200, 1400)}
    ${dp('M50 15 L110 15 L105 0 L55 0 Z', 1.6, 1300, 500)}
    ${dp('M80 0 L80 -10 M74 -6 L86 -6', 1.4, 1600, 300)}
    ${dp('M160 30 Q220 30 220 75 Q220 115 160 120', 1.8, 1400, 700)}
    ${dp('M170 45 Q205 50 205 75 Q205 100 170 105', 0.9, 1700, 500, { opacity: 0.4 })}
    ${dp('M5 60 Q-35 50 -55 70 Q-70 90 -85 130 Q-95 160 -90 180', 2, 1500, 1100)}
    ${dp('M5 75 Q-30 70 -48 85 Q-60 105 -75 140 Q-82 165 -78 180', 1.6, 1800, 900)}
  </g>

  <g data-reveal data-reveal-delay="2400" data-target-opacity="1">
    <path d="M25 268 Q28 290 35 320" fill="none" stroke="var(--espresso)" stroke-width="1.7" stroke-linecap="round" opacity="0.8">
      <animate attributeName="stroke-dasharray" values="0 60; 60 0; 0 60" dur="1.1s" repeatCount="indefinite"/>
    </path>
    <path d="M28 268 Q32 292 40 320" fill="none" stroke="var(--espresso)" stroke-width="1.0" stroke-linecap="round" opacity="0.45">
      <animate attributeName="stroke-dasharray" values="0 50; 50 0; 0 50" dur="1.3s" begin="0.2s" repeatCount="indefinite"/>
    </path>
  </g>

  ${dp('M-20 340 Q60 356 140 340', 1.8, 600, 700)}
  ${dp('M-10 320 L0 330 Q3 332 8 332 L112 332 Q117 332 120 330 L130 320', 2, 900, 800)}
  ${dp('M-10 320 L130 320', 2, 1400, 500)}

  <g data-reveal data-reveal-delay="2800" data-target-opacity="1">
    <path d="M0 325 Q30 322 60 325 Q90 328 120 325" fill="none" stroke="var(--caramel)" stroke-width="1.5" stroke-linecap="round" opacity="0.7">
      <animate attributeName="d"
        values="M0 325 Q30 322 60 325 Q90 328 120 325;
                M0 325 Q30 328 60 325 Q90 322 120 325;
                M0 325 Q30 322 60 325 Q90 328 120 325"
        dur="3s" repeatCount="indefinite"/>
    </path>
  </g>
  <g data-reveal data-reveal-delay="3000" data-target-opacity="0.5">
    <circle cx="35" cy="326" r="4" fill="none" stroke="var(--caramel)" stroke-width="0.8">
      <animate attributeName="r" values="0; 14; 0" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.7; 0; 0.7" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="35" cy="326" r="4" fill="none" stroke="var(--caramel)" stroke-width="0.8">
      <animate attributeName="r" values="0; 14; 0" dur="2.2s" begin="1.1s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.7; 0; 0.7" dur="2.2s" begin="1.1s" repeatCount="indefinite"/>
    </circle>
  </g>

  <g transform="translate(340, 0)">
    ${dp('M-20 340 Q60 356 140 340', 1.6, 2200, 600, { opacity: 0.8 })}
    ${dp('M-10 320 L0 330 Q3 332 8 332 L112 332 Q117 332 120 330 L130 320', 1.8, 2400, 700, { opacity: 0.9 })}
    ${dp('M-10 320 L130 320', 1.8, 2800, 400, { opacity: 0.9 })}
    ${dp('M130 324 Q150 324 150 332 Q150 340 130 340', 1.6, 2900, 400)}
    <g data-reveal data-reveal-delay="3400" data-target-opacity="1">
      <path d="M45 310 Q40 295 45 280 Q50 265 45 250" fill="none" stroke="var(--espresso)" stroke-width="1.3" stroke-linecap="round" opacity="0.5">
        <animate attributeName="opacity" values="0.1; 0.55; 0.1" dur="3s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; -2 -12; 0 0" dur="3s" repeatCount="indefinite"/>
      </path>
      <path d="M70 310 Q66 295 70 280 Q74 265 70 250" fill="none" stroke="var(--espresso)" stroke-width="1.3" stroke-linecap="round" opacity="0.5">
        <animate attributeName="opacity" values="0.1; 0.5; 0.1" dur="3.4s" begin="0.9s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; 1 -14; 0 0" dur="3.4s" begin="0.9s" repeatCount="indefinite"/>
      </path>
    </g>
  </g>

  ${dp('M210 350 Q218 346 224 352 Q218 358 210 350 M217 348 Q217 352 217 356', 1.1, 3000, 400)}
  ${dp('M270 355 Q278 351 284 357 Q278 363 270 355 M277 353 Q277 357 277 361', 1.1, 3100, 400)}
  ${dp('M500 348 Q508 344 514 350 Q508 356 500 348 M507 346 Q507 350 507 354', 1.1, 3200, 400)}
</svg>`;

  // -----------------------------------------------------------
  // SCENE 3 — Book + stirring spoon
  // -----------------------------------------------------------
  const sceneBook = () => `
<svg viewBox="0 0 560 380" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
  ${dp('M0 340 L560 340', 1.6, 0, 700)}
  ${dp('M0 355 L560 355', 0.6, 200, 500, { opacity: 0.25 })}
  ${dp('M80 348 L200 348 M260 350 L390 350 M440 347 L540 347', 0.5, 300, 600, { opacity: 0.3 })}

  ${dp('M60 330 Q50 220 70 140 L240 140 Q245 220 240 330 Z', 1.8, 300, 1200)}
  ${dp('M240 140 L410 140 Q430 220 420 330 L240 330 Q245 220 240 140 Z', 1.8, 400, 1200)}
  ${dp('M240 330 L240 140', 1.2, 1300, 500, { opacity: 0.5 })}
  ${dp('M62 330 Q52 220 72 145', 0.7, 1400, 400, { opacity: 0.4 })}
  ${dp('M418 330 Q428 220 408 145', 0.7, 1400, 400, { opacity: 0.4 })}

  <g data-reveal data-reveal-delay="1500" data-target-opacity="1">
    ${dp('M85 168 Q100 165 140 168 Q170 170 195 167', 1.3, 1600, 500)}
    ${dp('M85 185 Q110 182 150 185', 0.9, 1800, 400, { opacity: 0.6 })}
    ${dp('M85 200 Q130 197 210 200', 0.9, 1900, 500, { opacity: 0.6 })}
    ${dp('M85 215 Q120 212 180 215', 0.9, 2000, 400, { opacity: 0.6 })}
    ${dp('M85 232 Q110 229 150 232', 0.9, 2100, 400, { opacity: 0.6 })}
    ${dp('M100 270 L108 290 Q109 294 114 294 L150 294 Q155 294 156 290 L164 270 Z', 1.2, 2200, 500)}
    ${dp('M100 270 L164 270', 1.2, 2400, 300)}
    ${dp('M164 276 Q178 276 178 285 Q178 293 164 293', 1.1, 2500, 400)}
    ${dp('M100 312 Q125 309 160 312', 0.9, 2600, 400, { opacity: 0.55 })}
  </g>

  <g data-reveal data-reveal-delay="1700" data-target-opacity="1">
    ${dp('M260 168 Q280 165 340 168 Q370 170 390 167', 1.3, 1900, 500)}
    ${dp('M260 185 Q290 182 360 185', 0.9, 2100, 400, { opacity: 0.6 })}
    ${dp('M260 200 Q300 197 395 200', 0.9, 2200, 500, { opacity: 0.6 })}
    ${dp('M260 215 Q290 212 370 215', 0.9, 2300, 400, { opacity: 0.6 })}
    ${dp('M260 232 Q285 229 330 232', 0.9, 2400, 400, { opacity: 0.6 })}
    ${dp('M260 249 Q300 246 390 249', 0.9, 2500, 500, { opacity: 0.6 })}
    ${dp('M260 266 Q285 263 340 266', 0.9, 2600, 400, { opacity: 0.6 })}
    ${dp('M262 288 L292 288', 1, 2700, 300, { stroke: 'var(--caramel)' })}
    ${dp('M285 284 L295 288 L285 292', 1, 2900, 250, { stroke: 'var(--caramel)' })}
    ${dp('M305 285 Q340 282 385 286', 0.9, 3000, 500, { opacity: 0.55 })}
    ${dp('M262 308 Q300 305 380 308', 0.9, 3100, 400, { opacity: 0.5 })}
  </g>

  <g transform="translate(430, 200)">
    ${dp('M-20 125 Q50 140 120 125', 1.7, 500, 700)}
    ${dp('M0 60 L5 115 Q6 122 14 122 L86 122 Q94 122 95 115 L100 60', 2, 800, 900)}
    ${dp('M0 60 Q50 50 100 60 Q50 72 0 60 Z', 1.8, 1300, 800)}
    ${dp('M8 62 Q50 54 92 62', 0.9, 1800, 400, { opacity: 0.4 })}
    ${dp('M100 72 Q126 72 126 92 Q126 110 100 110', 1.7, 1500, 700)}

    <ellipse data-reveal data-reveal-delay="2000" data-target-opacity="0.45"
             cx="50" cy="63" rx="44" ry="8" fill="var(--caramel)"/>

    <g class="spoon-stir" data-reveal data-reveal-delay="2400" data-target-opacity="1"
       style="transform-origin: 50px 63px;">
      ${dp('M50 63 L50 30 L46 20 L54 20 L50 30', 1.6, 2400, 500)}
      ${dp('M50 63 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', 1.4, 2700, 400)}
    </g>

    <g data-reveal data-reveal-delay="2800" data-target-opacity="0.55">
      <circle cx="50" cy="63" r="8" fill="none" stroke="var(--espresso)" stroke-width="0.8">
        <animate attributeName="r" values="4; 18; 4" dur="3.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7; 0; 0.7" dur="3.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="50" cy="63" r="8" fill="none" stroke="var(--espresso)" stroke-width="0.8">
        <animate attributeName="r" values="4; 18; 4" dur="3.5s" begin="1.7s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7; 0; 0.7" dur="3.5s" begin="1.7s" repeatCount="indefinite"/>
      </circle>
    </g>

    <g data-reveal data-reveal-delay="3000" data-target-opacity="1">
      <path d="M30 50 Q25 35 30 20 Q35 5 30 -10" fill="none" stroke="var(--espresso)" stroke-width="1.3" stroke-linecap="round" opacity="0.55">
        <animate attributeName="opacity" values="0.1; 0.55; 0.1" dur="3s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; -2 -14; 0 0" dur="3s" repeatCount="indefinite"/>
      </path>
      <path d="M50 50 Q46 35 50 20 Q54 5 50 -10" fill="none" stroke="var(--espresso)" stroke-width="1.3" stroke-linecap="round" opacity="0.55">
        <animate attributeName="opacity" values="0.1; 0.5; 0.1" dur="3.4s" begin="0.7s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; 1 -16; 0 0" dur="3.4s" begin="0.7s" repeatCount="indefinite"/>
      </path>
      <path d="M70 50 Q66 35 70 20 Q74 5 70 -10" fill="none" stroke="var(--espresso)" stroke-width="1.3" stroke-linecap="round" opacity="0.55">
        <animate attributeName="opacity" values="0.1; 0.55; 0.1" dur="3.2s" begin="1.3s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; 3 -15; 0 0" dur="3.2s" begin="1.3s" repeatCount="indefinite"/>
      </path>
    </g>
  </g>
</svg>`;

  // -----------------------------------------------------------
  // SCENE 4 — Pastry case
  // -----------------------------------------------------------
  const scenePastry = () => `
<svg viewBox="0 0 560 320" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
  ${dp('M10 280 L550 280', 1.8, 0, 800)}
  ${dp('M20 286 L540 286', 0.7, 200, 500, { opacity: 0.3 })}
  ${dp('M10 300 L550 300', 0.6, 300, 500, { opacity: 0.25 })}

  ${dp('M50 280 L50 150 Q50 80 130 80 L230 80 Q290 80 290 150 L290 280', 2, 400, 1400)}
  ${dp('M40 280 L300 280', 1.4, 1500, 400)}
  ${dp('M80 110 Q100 130 110 170', 0.8, 1700, 500, { opacity: 0.35 })}

  <g transform="translate(80, 230)">
    ${dp('M0 10 Q10 -6 30 -8 Q55 -10 70 0 Q65 15 45 18 Q20 20 0 10 Z', 1.5, 1900, 700)}
    ${dp('M10 8 Q25 0 40 2', 0.8, 2200, 400, { opacity: 0.5 })}
    ${dp('M30 10 Q40 4 55 8', 0.8, 2300, 400, { opacity: 0.5 })}
  </g>
  <g transform="translate(170, 220)">
    ${dp('M0 30 L8 10 Q20 -5 40 -5 Q60 -5 72 10 L80 30 Z', 1.5, 2000, 700)}
    ${dp('M0 30 L80 30', 1.2, 2400, 300)}
    ${dp('M5 30 L13 38 L67 38 L75 30', 1.2, 2500, 400)}
    ${dp('M20 10 Q25 5 30 8 M45 5 Q50 0 55 5', 0.8, 2700, 300, { opacity: 0.5 })}
  </g>
  <g transform="translate(245, 230)">
    ${dp('M0 10 L12 -8 L28 -8 L40 10 Z', 1.5, 2100, 600)}
    ${dp('M6 2 L34 2', 0.8, 2500, 300, { opacity: 0.5 })}
  </g>

  ${dp('M90 255 L120 255 L120 270 L90 270 Z', 1, 2400, 400, { opacity: 0.7 })}
  ${dp('M180 255 L210 255 L210 270 L180 270 Z', 1, 2500, 400, { opacity: 0.7 })}
  ${dp('M245 255 L275 255 L275 270 L245 270 Z', 1, 2600, 400, { opacity: 0.7 })}

  <g transform="translate(340, 230)">
    ${dp('M0 50 L5 45 L55 45 L60 50 Z', 1.4, 1800, 500)}
    ${dp('M3 45 L7 35 L53 35 L57 45', 1.4, 1900, 500)}
    ${dp('M5 35 L9 25 L51 25 L55 35', 1.4, 2000, 500)}
    ${dp('M7 25 L11 15 L49 15 L53 25', 1.4, 2100, 500)}
    ${dp('M9 15 L13 5 L47 5 L51 15', 1.4, 2200, 500)}
  </g>

  <g transform="translate(430, 210)">
    ${dp('M10 70 Q5 40 15 30 Q25 20 20 0 L30 0 Q25 20 35 30 Q45 40 40 70 Z', 1.5, 2300, 800)}
    ${dp('M25 0 Q25 -20 35 -40', 1.2, 2700, 500)}
    ${dp('M30 -15 Q38 -18 40 -25 Q38 -28 30 -22 Z', 1, 3000, 400)}
    ${dp('M33 -30 Q40 -33 43 -38 Q40 -42 33 -36 Z', 1, 3100, 400)}
    ${dp('M25 0 Q20 -15 15 -25', 1.1, 3200, 500)}
    ${dp('M20 -15 Q14 -18 11 -22 Q14 -25 20 -20 Z', 0.9, 3400, 400)}
  </g>

  <g transform="translate(500, 235)">
    ${dp('M0 45 Q0 15 20 15 Q40 15 40 45 L36 45 Q36 22 20 22 Q4 22 4 45 Z', 1.4, 2600, 700)}
    ${dp('M8 30 Q20 24 32 30', 1, 3000, 400, { opacity: 0.6 })}
    ${dp('M12 38 Q20 34 28 38', 0.9, 3100, 300, { opacity: 0.5 })}
    <text data-reveal data-reveal-delay="3400" data-target-opacity="1"
          x="20" y="12" text-anchor="middle"
          font-family="Caveat, cursive" font-size="14" fill="var(--caramel)">tips</text>
  </g>
</svg>`;

  // -----------------------------------------------------------
  // SCENE 5 — Chalkboard menu
  // -----------------------------------------------------------
  const sceneChalkboard = () => `
<svg viewBox="0 0 560 340" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
  ${dp('M200 0 L200 35', 1, 100, 300, { opacity: 0.5 })}
  ${dp('M360 0 L360 35', 1, 100, 300, { opacity: 0.5 })}

  ${dp('M80 40 L480 40 L480 290 L80 290 Z', 2.2, 200, 1200)}
  ${dp('M100 58 L460 58 L460 272 L100 272 Z', 1.3, 1200, 800)}
  <rect data-reveal data-reveal-delay="1400" data-target-opacity="0.92"
        x="100" y="58" width="360" height="214" fill="var(--espresso)"/>

  <text data-reveal data-reveal-delay="2000" data-target-opacity="1"
        x="280" y="95" text-anchor="middle"
        font-family="Fraunces, serif" font-size="24" letter-spacing="6" fill="var(--chalk-dust)">TODAY'S MENU</text>

  ${dp('M200 108 Q280 104 360 108', 1.2, 2200, 600, { stroke: 'var(--caramel-soft)', opacity: 0.85 })}

  ${[
    { name: 'Latte',      price: '$0.92', y: 140 },
    { name: 'Cappuccino', price: '$0.88', y: 170 },
    { name: 'Cold Brew',  price: '$0.65', y: 200 },
    { name: 'Flat White', price: '$0.95', y: 230 },
  ].map((r, i) => `
    <g data-reveal data-reveal-delay="${2400 + i * 200}" data-target-opacity="1">
      <text x="120" y="${r.y}" font-family="Caveat, cursive" font-size="24" fill="var(--chalk-dust)">${r.name}</text>
      <text x="440" y="${r.y}" text-anchor="end" font-family="Caveat, cursive" font-size="24" fill="var(--caramel-soft)">${r.price}</text>
    </g>`).join('')}

  <text data-reveal data-reveal-delay="3400" data-target-opacity="1"
        x="280" y="258" text-anchor="middle"
        font-family="Caveat, cursive" font-size="16" fill="var(--caramel-soft)">— pull up a chair —</text>

  <g transform="translate(30, 20)">
    ${dp('M10 0 L10 35', 0.8, 200, 300, { opacity: 0.5 })}
    ${dp('M-15 35 L35 35 L30 60 L-10 60 Z', 1.6, 500, 600)}
    ${dp('M-5 55 Q-15 80 -10 100 Q-5 120 -15 140', 1.3, 1100, 800)}
    ${dp('M-8 85 Q-18 88 -22 95 Q-15 98 -8 90', 1, 1600, 400, { opacity: 0.7 })}
    ${dp('M-11 115 Q-20 118 -24 125 Q-17 128 -11 120', 1, 1700, 400, { opacity: 0.7 })}
    ${dp('M25 55 Q35 80 30 100 Q25 120 35 140', 1.3, 1200, 800)}
    ${dp('M28 85 Q38 88 42 95 Q35 98 28 90', 1, 1800, 400, { opacity: 0.7 })}
    ${dp('M31 115 Q40 118 44 125 Q37 128 31 120', 1, 1900, 400, { opacity: 0.7 })}
    ${dp('M10 55 L10 85', 1.2, 1300, 400, { opacity: 0.8 })}
    ${dp('M0 70 Q-8 72 -10 78 Q-4 80 2 74', 1, 2000, 300, { opacity: 0.7 })}
  </g>

  <g transform="translate(495, 200)">
    ${dp('M-20 70 Q15 78 50 70', 1.4, 3600, 500)}
    ${dp('M-10 20 L-5 60 Q-3 66 3 66 L27 66 Q33 66 35 60 L40 20', 1.5, 3700, 600)}
    ${dp('M-10 20 L40 20', 1.5, 4000, 300)}
    ${dp('M40 28 Q55 28 55 40 Q55 52 40 52', 1.3, 4100, 400)}
    <g data-reveal data-reveal-delay="4300" data-target-opacity="1">
      <path d="M5 10 Q0 -5 5 -20 Q10 -35 5 -50" fill="none" stroke="var(--espresso)" stroke-width="1.2" stroke-linecap="round" opacity="0.5">
        <animate attributeName="opacity" values="0.1; 0.5; 0.1" dur="3s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; -2 -12; 0 0" dur="3s" repeatCount="indefinite"/>
      </path>
      <path d="M20 10 Q16 -5 20 -20 Q24 -35 20 -50" fill="none" stroke="var(--espresso)" stroke-width="1.2" stroke-linecap="round" opacity="0.5">
        <animate attributeName="opacity" values="0.1; 0.5; 0.1" dur="3.4s" begin="0.7s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="0 0; 1 -14; 0 0" dur="3.4s" begin="0.7s" repeatCount="indefinite"/>
      </path>
    </g>
  </g>
</svg>`;

  const SCENES = {
    'espresso-machine': sceneEspresso,
    'pour':             scenePour,
    'book':             sceneBook,
    'pastry':           scenePastry,
    'chalkboard':       sceneChalkboard,
  };

  // -----------------------------------------------------------
  // playScene — runs once per scene, when it scrolls into view.
  // For each [data-draw] path: measure length, prime dasharray,
  // then animate to dashoffset 0 with the bundle's per-path
  // delay/duration. For each [data-reveal] element: fade opacity
  // to its target (which gates the SMIL loops below it).
  // -----------------------------------------------------------
  function playScene(sceneEl) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    sceneEl.querySelectorAll('[data-draw]').forEach((path) => {
      const targetOp = path.dataset.opacity != null ? parseFloat(path.dataset.opacity) : 1;
      const delay = parseFloat(path.dataset.drawDelay) || 0;
      const dur = parseFloat(path.dataset.drawDur) || 1000;

      if (reduce) {
        path.style.opacity = targetOp;
        return;
      }

      let len = 500;
      try { len = path.getTotalLength() || 500; } catch (_) {}
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      // Force layout flush so the upcoming transition starts from the primed state.
      path.getBoundingClientRect();
      path.style.transition =
        `stroke-dashoffset ${dur}ms cubic-bezier(.55,.1,.35,1) ${delay}ms,` +
        ` opacity 300ms ease ${delay}ms`;
      path.style.strokeDashoffset = 0;
      path.style.opacity = targetOp;
    });

    sceneEl.querySelectorAll('[data-reveal]').forEach((el) => {
      const targetOp = el.dataset.targetOpacity != null ? parseFloat(el.dataset.targetOpacity) : 1;
      const delay = parseFloat(el.dataset.revealDelay) || 0;
      if (reduce) {
        el.style.opacity = targetOp;
        return;
      }
      el.style.transition = `opacity 500ms ease ${delay}ms`;
      el.style.opacity = targetOp;
    });
  }

  // -----------------------------------------------------------
  // mountScenes — fill scene slots, set up an IO per scene that
  // fires playScene the first time the scene crosses 25%.
  // -----------------------------------------------------------
  function mountScenes() {
    const slots = document.querySelectorAll('[data-scene]');
    slots.forEach((slot) => {
      const key = slot.dataset.scene;
      const factory = SCENES[key];
      if (!factory) return;
      slot.innerHTML = factory();
    });

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      slots.forEach(playScene);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            playScene(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-10% 0px -10% 0px' }
    );
    slots.forEach((slot) => io.observe(slot));
  }

  // -----------------------------------------------------------
  // Count-up: same easing/duration as the bundle's CountUp.
  // -----------------------------------------------------------
  function setupCountUps() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('[data-countup]');
    if (!els.length) return;

    const formatVal = (val, decimals) => val.toFixed(decimals);

    if (reduce) {
      els.forEach((el) => {
        const to = parseFloat(el.dataset.countup);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        el.textContent = formatVal(to, decimals);
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          io.unobserve(el);
          const to = parseFloat(el.dataset.countup);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = formatVal(to * eased, decimals);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );
    els.forEach((el) => {
      el.textContent = parseFloat(el.dataset.countup).toFixed(parseInt(el.dataset.decimals || '0', 10)).replace(/\d/g, '0');
      io.observe(el);
    });
  }

  // -----------------------------------------------------------
  // Featured recipes — six random picks per page load. We exclude
  // whatever recipe is currently Today's Pour so the homepage
  // doesn't show the same drink twice.
  // -----------------------------------------------------------
  const FEATURED_COUNT = 6;

  function getFeatured() {
    const all = window.RECIPES || [];
    if (!all.length) return [];
    const today = getDailyRecipe(all);
    const pool = today ? all.filter((r) => r.id !== today.id) : all.slice();
    // Fisher-Yates partial shuffle: O(n) and only walks the prefix
    // we actually need. Picks change on every page load.
    const n = Math.min(FEATURED_COUNT, pool.length);
    for (let i = 0; i < n; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, n);
  }

  function recipeCardHTML(r, i) {
    // Wrapper owns the fade-in stagger; the card itself owns its
    // hover transform. Keeping them on separate elements keeps
    // the two transition contexts from fighting.
    const card = (window.TDP && window.TDP.recipeCardHTML) ? window.TDP.recipeCardHTML(r) : '';
    return `<div class="fade-in" style="transition-delay: ${i * 80}ms;">${card}</div>`;
  }

  function renderFeatured() {
    const grid = document.querySelector('[data-featured-grid]');
    if (!grid) return;
    const featured = getFeatured();
    if (!featured.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = featured.map(recipeCardHTML).join('');
    // The card wrappers are .fade-in elements created after main.js's
    // initial pass — wire them up now.
    if (window.TDP && window.TDP.observeFadeIns) {
      window.TDP.observeFadeIns(grid);
    }
  }

  // -----------------------------------------------------------
  // Hero — four-beat dissolve animation (Phase 3)
  // Drives a single GSAP timeline:
  //   beat 1  — shop strokes draw in (~2s, stagger 25ms)
  //   beat 2  — shop fades out (~1s)
  //   beat 3  — pour scene draws in (~2s, stagger 25ms),
  //             stream + liquid surface reveal mid-beat
  //   beat 4  — tools fade out, steam fades in (~1s)
  //   coda    — headline fades in
  // -----------------------------------------------------------
  function setupHero() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headline = document.querySelector('[data-hero-headline]');
    const shop     = document.getElementById('hero-shop');
    const pour     = document.getElementById('hero-pour');
    const tools    = document.getElementById('hero-pour-tools');
    const stream   = document.getElementById('hero-pour-stream');
    const steam    = document.getElementById('hero-pour-steam');
    const liquid   = document.getElementById('hero-pour-liquid');
    const tipText  = document.querySelector('[data-hero-tip]');

    if (!shop || !pour || !headline) return;

    // Reduced-motion: skip the animation; CSS already shows the
    // final state. We only need to make sure the headline is visible.
    if (reduce) {
      headline.style.opacity = 1;
      return;
    }

    // GSAP failed to load? Show the cup + headline so the page
    // still has content; skip the choreography.
    if (!window.gsap) {
      pour.style.opacity = 1;
      pour.querySelectorAll('[data-draw]').forEach((p) => {
        const op = p.dataset.opacity != null ? parseFloat(p.dataset.opacity) : 1;
        p.style.opacity = op;
      });
      if (tools) tools.style.opacity = 0;
      if (steam) steam.style.opacity = 1;
      if (liquid) liquid.style.opacity = 0.5;
      headline.style.opacity = 1;
      return;
    }

    const gsap = window.gsap;
    const shopPaths = shop.querySelectorAll('[data-draw]');
    const pourPaths = pour.querySelectorAll('[data-draw]');

    // Prime each path: dasharray = dashoffset = total length, so the
    // stroke is fully "hidden" but ready to be revealed by reducing
    // dashoffset to 0. Opacity goes to its target so the CSS rule
    // `[data-draw] { opacity: 0 }` no longer hides it.
    function prime(paths) {
      paths.forEach((p) => {
        let len = 500;
        try { len = p.getTotalLength() || 500; } catch (_) {}
        const op = p.dataset.opacity != null ? parseFloat(p.dataset.opacity) : 1;
        gsap.set(p, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: op,
        });
      });
    }
    prime(shopPaths);
    prime(pourPaths);

    const tl = gsap.timeline({ delay: 0.25 });

    // Beat 1 — shop draws in (~2s)
    tl.to(shopPaths, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.out',
      stagger: { each: 0.025, from: 'start' },
    }, 'beat1');

    if (tipText) {
      tl.to(tipText, { opacity: 0.85, duration: 0.4 }, 'beat1+=1.4');
    }

    // Beat 2 — shop fades out (~1s)
    tl.to(shop, {
      opacity: 0,
      duration: 0.85,
      ease: 'power1.inOut',
    }, '+=0.15');

    // Beat 3 — pour container appears, then strokes draw in (~2s)
    tl.set(pour, { opacity: 1 }, '<+=0.4');
    tl.to(pourPaths, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.out',
      stagger: { each: 0.025, from: 'start' },
    }, '<');

    // Mid-beat-3: liquid surface fills, then pour stream appears
    if (liquid) {
      tl.to(liquid, { opacity: 0.5, duration: 0.5 }, '<+=0.9');
    }
    if (stream) {
      tl.to(stream, { opacity: 1, duration: 0.4 }, '<+=0.2');
    }

    // Beat 4 — tools (sleeve + carafe + stream) fade out, steam fades in (~1s)
    tl.to(tools, {
      opacity: 0,
      duration: 0.7,
      ease: 'power1.in',
    }, '+=0.4');
    if (steam) {
      tl.to(steam, { opacity: 1, duration: 0.5, ease: 'power1.out' }, '<+=0.15');
    }

    // Coda — headline fades in to the left of the cup
    tl.fromTo(headline,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' },
      '+=0.05'
    );
  }

  // -----------------------------------------------------------
  // Today's Pour — daily-rotating recipe card. Same recipe for
  // everyone visiting on the same calendar day; rotates at local
  // midnight. Formula verbatim from spec §7.
  // -----------------------------------------------------------
  function getDailyRecipe(recipes) {
    if (!recipes || !recipes.length) return null;
    const now = new Date();
    const dayOfYear = Math.floor(
      (now - new Date(now.getFullYear(), 0, 0)) / 86400000
    );
    const seed = (now.getFullYear() * 366 + dayOfYear) % recipes.length;
    return recipes[seed];
  }

  function renderTodaysPour() {
    const slot = document.querySelector('[data-todays-pour]');
    if (!slot) return;

    const recipe = getDailyRecipe(window.RECIPES);
    if (!recipe) {
      // No recipes loaded → hide the section so the page doesn't
      // show a hollow eyebrow with nothing under it.
      slot.hidden = true;
      return;
    }
    slot.hidden = false;

    const escapeHtml = (window.TDP && window.TDP.escapeHtml)
      ? window.TDP.escapeHtml
      : (s) => String(s);
    const formatIngredient = (window.TDP && window.TDP.formatIngredient)
      ? window.TDP.formatIngredient
      : (s) => escapeHtml(s);

    const ingredients = (recipe.ingredients || [])
      .map((line) => `<li>${formatIngredient(line)}</li>`)
      .join('');
    const steps = (recipe.steps || [])
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('');

    slot.innerHTML = `
      <p class="eyebrow">— today's pour —</p>
      <article class="pour-card">
        <header class="pour-card__head">
          <h2 class="pour-card__name">
            <a href="recipe.html?id=${escapeHtml(recipe.id)}">${escapeHtml(recipe.name)}</a>
          </h2>
          <p class="pour-card__desc">${escapeHtml(recipe.description || recipe.note || '')}</p>
        </header>

        <div class="pour-card__body">
          <section class="pour-card__col">
            <h3 class="pour-card__sub">Ingredients</h3>
            <ul>${ingredients}</ul>
          </section>
          <section class="pour-card__col">
            <h3 class="pour-card__sub">Steps</h3>
            <ol>${steps}</ol>
          </section>
        </div>

        <footer class="pour-card__foot">
          <a class="pour-card__cta" href="recipe.html?id=${escapeHtml(recipe.id)}">see the full recipe →</a>
          <p class="pour-card__sign">back tomorrow with something new.</p>
        </footer>
      </article>
    `;
  }

  // -----------------------------------------------------------
  // Init
  // -----------------------------------------------------------
  function init() {
    setupHero();
    mountScenes();
    setupCountUps();
    renderTodaysPour();
    renderFeatured();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
