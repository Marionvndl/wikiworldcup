/* Globe cursor: a small gold wireframe globe that turns slowly on its own and
   spins faster as the mouse moves, and puffs when you click something clickable.
   Over an email link (the coaches' photos) it turns into a letter.
   Only for a mouse or trackpad; nothing changes on touch screens or when the
   visitor's system asks for reduced motion. */
(() => {
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches || calm.matches) return;

  const R = 13; // globe radius in px; the click point is the centre
  const CLICKABLE = 'a,button,[role="button"],label,select,summary,input[type="checkbox"],input[type="radio"],.chip,.tm-node,[onclick],[style*="cursor:pointer"],[style*="cursor: pointer"]';
  const TYPING = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),textarea,[contenteditable="true"]';

  const css = document.createElement('style');
  css.textContent = `
html.globecur, html.globecur * { cursor: none !important; }
html.globecur :is(${TYPING}) { cursor: text !important; }
#globecur { position: fixed; left: 0; top: 0; width: ${2 * R}px; height: ${2 * R}px; margin: ${-R}px 0 0 ${-R}px;
  pointer-events: none; z-index: 2147483647; will-change: transform; transition: opacity .15s; }
#globecur svg { width: 100%; height: 100%; overflow: visible; transition: scale .15s; filter: drop-shadow(0 1px 2px #0009); }
#globecur.hot svg { scale: 1.3; }
#globecur .env { position: absolute; inset: 0; display: none; }
#globecur.mail .globe { display: none; }
#globecur.mail .env { display: block; scale: 1.35; }
#globecur.kick svg { animation: globekick .32s ease-out; }
@keyframes globekick { 0% { scale: 1.3 } 35% { scale: .8 } 100% { scale: 1.3 } }
.globepuff { position: fixed; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #ffdc83;
  pointer-events: none; z-index: 2147483646; animation: globepuff .5s ease-out forwards; }
@keyframes globepuff { to { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0; } }`;
  document.head.appendChild(css);

  // the globe: a dark disc, gold latitude lines, and three meridians whose width follows the rotation
  const C = 13, r = 11.5, gold = '#ffdc83';
  const el = document.createElement('div');
  el.id = 'globecur';
  el.innerHTML = `<svg class="globe" viewBox="0 0 26 26" aria-hidden="true">
    <circle cx="${C}" cy="${C}" r="${r}" fill="#0b3a2e" fill-opacity=".92"/>
    <g fill="none" stroke="${gold}" stroke-width="1" stroke-linecap="round">
      <line x1="${C - r}" y1="${C}" x2="${C + r}" y2="${C}"/>
      <ellipse cx="${C}" cy="${C - r * .5}" rx="${r * .866}" ry="${r * .16}" stroke-opacity=".8"/>
      <ellipse cx="${C}" cy="${C + r * .5}" rx="${r * .866}" ry="${r * .16}" stroke-opacity=".8"/>
      <ellipse class="m" cx="${C}" cy="${C}" ry="${r}"/>
      <ellipse class="m" cx="${C}" cy="${C}" ry="${r}"/>
      <ellipse class="m" cx="${C}" cy="${C}" ry="${r}"/>
    </g>
    <circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="#fff4ca" stroke-width="1.4"/>
    <circle cx="${C}" cy="${C}" r="1.4" fill="#fff4ca"/>
  </svg>
  <svg class="env" viewBox="0 0 26 26" aria-hidden="true">
    <rect x="2.5" y="6.5" width="21" height="14" rx="2" fill="#fff4ca" stroke="#072f26" stroke-width="1.2"/>
    <path d="M3.2 7.4 13 14.6 22.8 7.4" fill="none" stroke="#072f26" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M3.2 19.8 10.4 12.8M22.8 19.8 15.6 12.8" fill="none" stroke="#072f26" stroke-width=".9" stroke-opacity=".55"/>
    <circle cx="20.5" cy="7.5" r="3.2" fill="#df523e" stroke="#072f26" stroke-width=".8"/>
  </svg>`;
  const meridians = [...el.querySelectorAll('.m')];

  let x = -100, y = -100, px = null, py = null, phase = 0, push = 0, last = performance.now(), on = false;
  const frame = now => {
    const dt = Math.min(50, now - last); last = now;
    // idle turn of about one revolution every 6 s, plus whatever the mouse added, which fades away
    phase += dt * (2 * Math.PI / 6000) + push;
    push *= Math.pow(.9, dt / 16);
    meridians.forEach((m, k) => {
      const lon = phase + k * Math.PI / 3;
      m.setAttribute('rx', (r * Math.abs(Math.cos(lon))).toFixed(2));
      m.setAttribute('stroke-opacity', (.45 + .55 * Math.abs(Math.sin(lon))).toFixed(2));
    });
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
    requestAnimationFrame(frame);
  };
  const start = () => {
    if (on) return; on = true;
    document.documentElement.classList.add('globecur');
    document.body.appendChild(el);
    requestAnimationFrame(t => { last = t; frame(t); });
  };

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    start();
    x = e.clientX; y = e.clientY;
    if (px !== null) {
      // moving right spins it one way, moving left the other, like rolling the globe under your hand
      const dx = x - px;
      push = Math.max(-.6, Math.min(.6, push + dx / R * .25));
    }
    px = x; py = y;
    const t = e.target instanceof Element ? e.target : null;
    const typing = t && t.closest(TYPING);
    el.style.opacity = typing ? 0 : 1;
    el.classList.toggle('hot', !!(t && !typing && t.closest(CLICKABLE)));
    // over a coach: a letter, since clicking writes them an email
    el.classList.toggle('mail', !!(t && t.closest('a[href^="mailto:"]')));
  }, { passive: true });

  document.addEventListener('pointerleave', () => { el.style.opacity = 0; });
  document.addEventListener('pointerenter', () => { el.style.opacity = 1; });

  addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || !on) return;
    const t = e.target instanceof Element ? e.target : null;
    if (!t || !t.closest(CLICKABLE)) return;
    el.classList.remove('kick'); void el.offsetWidth; el.classList.add('kick');
    push += .5;
    for (let i = 0; i < 7; i++) {
      const p = document.createElement('i'), a = Math.random() * 2 * Math.PI, d = 14 + Math.random() * 16;
      p.className = 'globepuff';
      p.style.left = x + 'px'; p.style.top = y + 'px';
      p.style.setProperty('--dx', (d * Math.cos(a)).toFixed(1) + 'px');
      p.style.setProperty('--dy', (d * Math.sin(a)).toFixed(1) + 'px');
      document.body.appendChild(p); p.addEventListener('animationend', () => p.remove());
    }
  }, { passive: true });
})();
