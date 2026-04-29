/* ============================================================
   music.js — ambient cafe music toggle
   - Off by default. Browsers block autoplay anyway.
   - 2-second fade in/out via rAF (avoids depending on GSAP,
     which isn't loaded on every page).
   - Volume 0.3, no slider in v1.
   - On/off state persisted in sessionStorage so navigating
     between pages doesn't lose the user's preference.
   - The button is injected into <body>; pages don't need to
     mark it up. Drop js/music.js into the page and it works.

   Audio files: drop 1–3 royalty-free MP3s into audio/ matching
   the filenames in TRACKS below. (Pixabay Music is the spec's
   suggested source.) If a track is missing, sound is silent
   but the toggle UI still works.
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'tdp:music';
  const TRACK_KEY   = 'tdp:music:track';
  const VOLUME     = 0.3;
  const FADE_MS    = 2000;
  const TRACKS = [
    'audio/cafe-ambient.mp3',
    'audio/coffee-shop.mp3',
    'audio/cozy-cafe.mp3',
  ];

  let audio = null;
  let isOn  = false;
  let fadeRaf = 0;

  function pickTrack() {
    let saved = null;
    try { saved = sessionStorage.getItem(TRACK_KEY); } catch (_) {}
    if (saved && TRACKS.indexOf(saved) !== -1) return saved;
    const chosen = TRACKS[Math.floor(Math.random() * TRACKS.length)];
    try { sessionStorage.setItem(TRACK_KEY, chosen); } catch (_) {}
    return chosen;
  }

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(pickTrack());
    audio.loop = true;
    audio.volume = 0;
    return audio;
  }

  // Linear volume fade. Cancels any in-flight fade so rapid
  // double-clicks don't leave a tween mid-flight.
  function fadeVolume(target, ms, onDone) {
    if (!audio) return;
    if (fadeRaf) cancelAnimationFrame(fadeRaf);

    const start = performance.now();
    const from  = audio.volume;

    function tick(now) {
      const t = Math.min(1, (now - start) / ms);
      audio.volume = from + (target - from) * t;
      if (t < 1) {
        fadeRaf = requestAnimationFrame(tick);
      } else {
        fadeRaf = 0;
        if (onDone) onDone();
      }
    }
    fadeRaf = requestAnimationFrame(tick);
  }

  function startPlayback() {
    const a = ensureAudio();
    const p = a.play();
    // play() returns a promise on modern browsers. If autoplay is
    // blocked it rejects — swallow it. State stays "on"; user can
    // click again to retry now that there's a user gesture on this page.
    if (p && typeof p.then === 'function') {
      p.then(() => { fadeVolume(VOLUME, FADE_MS); })
       .catch(() => { /* autoplay blocked or file missing — silent */ });
    } else {
      fadeVolume(VOLUME, FADE_MS);
    }
  }

  function stopPlayback() {
    if (!audio) return;
    fadeVolume(0, FADE_MS, () => { audio.pause(); });
  }

  function saveState() {
    try { sessionStorage.setItem(STORAGE_KEY, isOn ? '1' : '0'); } catch (_) {}
  }
  function loadState() {
    try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (_) { return false; }
  }

  function updateButton() {
    const btn = document.getElementById('music-toggle');
    if (!btn) return;
    btn.classList.toggle('music-toggle--on', isOn);
    btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
  }

  function toggle() {
    isOn = !isOn;
    saveState();
    updateButton();
    if (isOn) startPlayback();
    else      stopPlayback();
  }

  function makeButton() {
    if (document.getElementById('music-toggle')) return;
    const btn = document.createElement('button');
    btn.id = 'music-toggle';
    btn.className = 'music-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Toggle ambient cafe music');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = `
      <svg class="music-toggle__icon music-toggle__icon--on" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 5 L6 9 H3 V15 H6 L11 19 Z" />
        <path d="M15.5 8.5 a4 4 0 0 1 0 7" opacity="0.7" />
        <path d="M18 5.5 a8 8 0 0 1 0 13" opacity="0.4" />
      </svg>
      <svg class="music-toggle__icon music-toggle__icon--off" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 5 L6 9 H3 V15 H6 L11 19 Z" />
        <path d="M16 9 L21 14 M21 9 L16 14" />
      </svg>
    `;
    btn.addEventListener('click', toggle);
    document.body.appendChild(btn);
  }

  function init() {
    makeButton();
    isOn = loadState();
    updateButton();
    if (isOn) startPlayback();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
