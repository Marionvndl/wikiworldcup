/* Donut of section b) "What happens after a miss?"
   A runner goes around the circle once and paints each result as it passes. */
(() => {
  const box = document.getElementById('missDonut');
  if (!box) return;

  // v = % of the games, c = color, on = color of the number written on it
  const RESULTS = [
    {v: 49, name: '1 click later',   c: '#135029', on: '#fff'},
    {v: 14, name: '2 clicks later',  c: '#2f7f63', on: '#fff'},
    {v: 6,  name: '3 clicks later',  c: '#6bb09b', on: '#1b1a1f'},
    {v: 8,  name: '4+ clicks later', c: '#b4d8c8', on: '#1b1a1f'},
    {v: 23, name: 'gave up',         c: '#e27845', on: '#1b1a1f'}
  ];
  const REACHED = 77;            // 49 + 14 + 6 + 8
  const DURATION = 2600;         // of the animation, in ms
  const C = 200, R_IN = 94, R_OUT = 186, R_MID = (R_IN + R_OUT) / 2;

  let sum = 0;
  RESULTS.forEach(r => { r.start = sum / 100; sum += r.v; r.end = sum / 100; });

  // share of the circle (0 = top, clockwise) -> point at distance r from the center
  const point = (share, r) => [C + r * Math.sin(2 * Math.PI * share), C - r * Math.cos(2 * Math.PI * share)];
  function slice(a, b) {
    if (b <= a) return '';
    const big = b - a > .5 ? 1 : 0, p = (s, r) => point(s, r).map(n => n.toFixed(2)).join(' ');
    return `M${p(a, R_OUT)}A${R_OUT} ${R_OUT} 0 ${big} 1 ${p(b, R_OUT)}L${p(b, R_IN)}A${R_IN} ${R_IN} 0 ${big} 0 ${p(a, R_IN)}Z`;
  }

  box.innerHTML = `<svg viewBox="0 0 400 400" role="img" aria-label="${RESULTS.map(r => `${r.name}: ${r.v}%`).join(', ')}">
    <circle class="track" cx="${C}" cy="${C}" r="${R_MID}" fill="none" stroke="#f0eef1" stroke-width="${R_OUT - R_IN}"/>
    ${RESULTS.map((r, i) => `<path data-i="${i}" fill="${r.c}"/>`).join('')}
    ${RESULTS.map((r, i) => { const [x, y] = point((r.start + r.end) / 2, R_MID);
      return `<text class="pct" data-i="${i}" x="${x}" y="${y + 9}" style="fill:${r.on}">${r.v}%</text>`; }).join('')}
    <circle class="runner" r="15" fill="#fff" stroke="#1b1a1f" stroke-width="4"/>
    <text class="big" x="${C}" y="${C + 8}"></text><text class="small" x="${C}" y="${C + 34}"></text></svg>`;

  const $1 = s => box.querySelector(s);
  const paths = [...box.querySelectorAll('path')], labels = [...box.querySelectorAll('.pct')];
  const runner = $1('.runner'), track = $1('.track');
  const center = (a, b) => { $1('.big').textContent = a; $1('.small').textContent = b; };
  let finished = false;

  // pos = how far the runner is (0 to 1)
  function draw(pos) {
    RESULTS.forEach((r, i) => {
      // each color goes a hair under the next one, so no line shows between them
      const under = i < RESULTS.length - 1 ? .002 : 0;
      paths[i].setAttribute('d', pos > r.start ? slice(r.start, Math.min(r.end + under, pos)) : '');
      labels[i].style.opacity = pos >= r.end - .002 ? 1 : 0;
    });
    const [x, y] = point(pos, R_MID);
    runner.setAttribute('cx', x); runner.setAttribute('cy', y);
    center(Math.min(REACHED, Math.round(pos * 100)) + '%', 'reached the target');
    finished = pos >= 1;
    runner.style.display = track.style.display = finished ? 'none' : '';
  }

  function play() {
    const t0 = performance.now();
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / DURATION));
      draw((1 - Math.cos(Math.PI * t)) / 2);      // soft start and soft end, one single movement
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // pointing at a color shows its result in the center
  function highlight(i) {
    if (!finished) return;
    box.classList.toggle('hover', i !== null);
    [...paths, ...labels].forEach(e => e.classList.toggle('hot', e.dataset.i === i));
    if (i === null) center(REACHED + '%', 'reached the target');
    else center(RESULTS[i].v + '%', RESULTS[i].name);
  }
  box.addEventListener('pointerover', e => { const m = e.target.closest('[data-i]'); highlight(m ? m.dataset.i : null); });
  box.addEventListener('pointerleave', () => highlight(null));

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { draw(1); return; }
  draw(0);
  new IntersectionObserver((entries, o) => {
    if (entries.some(e => e.isIntersecting)) { o.disconnect(); play(); }
  }, {threshold: .6}).observe(box);
})();
