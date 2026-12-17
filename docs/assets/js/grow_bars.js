/* Bars of section b) that grow color by color:
   a color starts and ends at the same time everywhere in the diagram. */

/* The animation, also used by article_bars.js. times = ms given to each color.
   draw(grown) is called at each image, grown = how far each color is (0 to 1). */
function growColors(box, times, draw) {
  // each color starts a bit before the previous one is finished, so the movement never stops
  const starts = [];
  let next = 0;
  times.forEach(time => { starts.push(next); next += .6 * time; });
  const total = Math.max(...times.map((time, j) => starts[j] + time));

  const drawAt = ms => draw(times.map((time, j) => {
    const t = Math.min(1, Math.max(0, (ms - starts[j]) / time));
    return (1 - Math.cos(Math.PI * t)) / 2;                                // soft start and soft end
  }));
  function play() {
    const t0 = performance.now();
    const step = now => {
      const ms = Math.min(total, Math.max(0, now - t0));
      drawAt(ms);
      if (ms < total) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { drawAt(total); return; }
  drawAt(0);
  new IntersectionObserver((entries, o) => {
    if (entries.some(e => e.isIntersecting)) { o.disconnect(); play(); }
  }, {threshold: .6}).observe(box);
}

/* "Now let's check if missing the target link costs more in more difficult games" */
(() => {
  const box = document.getElementById('levelBars');
  if (!box) return;

  const NAMES  = ['1 click later', '2 clicks later', '3 clicks later', '4+ clicks later', 'gave up'];
  const COLORS = ['#135029', '#2f7f63', '#6bb09b', '#b4d8c8', '#e27845'];
  const INK    = ['#fff', '#fff', '#1b1a1f', '#1b1a1f', '#1b1a1f'];       // numbers written on the colors
  const TIMES  = [1100, 800, 700, 700, 1100];
  // one line per level, in % (same order as NAMES)
  const LEVELS = [[52, 17, 8, 8, 15], [49, 15, 6, 8, 21], [50, 11, 8, 8, 26], [41, 8, 6, 6, 41], [34, 5, 1, 5, 56]];

  box.innerHTML = LEVELS.map((values, i) => `<div class="lb-row"><span class="lb-name">level ${i + 1}</span><div class="lb-bar">${
    values.map((v, j) => `<div data-t="level ${i + 1}<br>${NAMES[j]}: ${v}%" style="background:${COLORS[j]};color:${INK[j]}"><b>${v}%</b></div>`).join('')
  }</div></div>`).join('');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', LEVELS.map((values, i) => `Level ${i + 1}: ` + values.map((v, j) => `${NAMES[j]} ${v}%`).join(', ')).join('. '));
  bindTips('#levelBars');                                                  // tooltips of story.js

  const bars = [...box.querySelectorAll('.lb-bar')].map(b => [...b.children]);
  const sums = LEVELS.map(values => values.reduce((a, b) => a + b));
  let shown = 0;                                                           // number of colors completely drawn

  // a number is written only once its color is complete, and only if it fits
  function numbers() {
    bars.forEach(bar => bar.forEach((part, j) => {
      const number = part.firstChild;
      number.style.opacity = j < shown && number.offsetWidth + 4 <= part.clientWidth ? 1 : 0;
    }));
  }
  numbers();
  addEventListener('resize', numbers);

  growColors(box, TIMES, grown => {
    bars.forEach((bar, i) => bar.forEach((part, j) => { part.style.width = 100 * grown[j] * LEVELS[i][j] / sums[i] + '%'; }));
    const done = grown.filter(g => g >= 1).length;
    if (done !== shown) { shown = done; numbers(); }
  });
})();
